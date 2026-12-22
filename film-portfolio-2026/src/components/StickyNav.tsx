"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Instagram, Play, Rewind, RotateCcw, Video, Youtube } from "lucide-react";
import { K2_CONTACT_URL, K2_LINKS_URL, resume } from "@/data/resume";

// The four pages are the four scenes on the nav timeline. Contact is not a
// scene: it is the "Hire via K2" button, which leaves the site.
const navLinks = [
  { href: "/", label: "Home", match: ["/"] },
  { href: "/gallery", label: "Work", match: ["/gallery", "/projects", "/work", "/reels"] },
  { href: "/design", label: "Graphic Design", match: ["/design"] },
  { href: "/about", label: "About", match: ["/about"] },
];

const FPS = 24;
// Each scene "runs" one minute: scrolling the page moves the playhead through it.
const SCENE_SECONDS = 60;

/** Timecode HH:MM:SS:FF for a scene index and how far down the page we are. */
function timecode(scene: number, progress: number) {
  const total = Math.max(0, scene) * SCENE_SECONDS + progress * SCENE_SECONDS;
  const frames = Math.floor((total % 1) * FPS);
  const seconds = Math.floor(total) % 60;
  const minutes = Math.floor(total / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

const socials = [
  { href: resume.links.instagram, label: "Instagram", Icon: Instagram },
  { href: resume.links.youtube, label: "YouTube", Icon: Youtube },
  { href: resume.links.vimeo, label: "Vimeo", Icon: Video },
];

type StickyNavProps = {
  brand: string;
};

/**
 * Site navigation, drawn as an edit timeline.
 * Desktop: transport buttons (rewind = previous scene, play = next scene), a
 * timecode, and a track of four clips with a playhead. The playhead sits in the
 * current page's clip and slides through it as the page scrolls.
 * Below 1024px the track shrinks to a thin strip under the bar and the links
 * move into a full-screen menu, so the bar never wraps.
 */
export default function StickyNav({ brand }: StickyNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating (state reset during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const scene = navLinks.findIndex((link) =>
    link.match.some((m) => (m === "/" ? pathname === "/" : pathname?.startsWith(m)))
  );
  const isActive = (href: string) => scene >= 0 && navLinks[scene].href === href;
  const prev = scene > 0 ? navLinks[scene - 1] : null;
  const next = scene >= 0 && scene < navLinks.length - 1 ? navLinks[scene + 1] : null;
  // On the last scene "play" rewinds to the start, like a looping reel.
  const playTarget = next ?? navLinks[0];

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 12);
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Playhead position across the whole track, 0 to 1.
  const head = scene >= 0 ? (scene + progress) / navLinks.length : 0;
  const track = (variant: "full" | "mini") => (
    <nav
      className={`fn-tl-track is-${variant}`}
      aria-label={variant === "full" ? "Primary" : "Scenes"}
      style={{ "--head": head } as React.CSSProperties}
    >
      {variant === "full" && <span className="fn-tl-ruler" aria-hidden="true" />}
      {navLinks.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          className="fn-tl-clip"
          aria-current={isActive(link.href) ? "page" : undefined}
          aria-label={variant === "mini" ? `Scene ${index + 1}: ${link.label}` : undefined}
        >
          <small>SC 0{index + 1}</small>
          {variant === "full" && <span>{link.label}</span>}
        </Link>
      ))}
      {scene >= 0 && <span className="fn-tl-playhead" aria-hidden="true" />}
    </nav>
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`fn-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="fn-nav-bar">
        <Link href="/" className="fn-brand" aria-label={`${brand}, home`}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="fn-brand-name">{brand}</span>
        </Link>

        {/* The developer portfolio, as a terminal command in the dev site's teal. */}
        <a
          className="fn-dev-chip"
          href="https://dev.kkvasan.ca/"
          target="_blank"
          rel="noreferrer"
          aria-label="Developer portfolio, dev.kkvasan.ca"
        >
          <span className="fn-dev-sigil" aria-hidden="true">&gt;_</span>
          <span className="fn-dev-cmd" aria-hidden="true">
            cd <b>dev</b>
            <i className="fn-dev-caret" />
          </span>
        </a>

        <div className="fn-tl">
          <div className="fn-tl-transport">
            <button
              type="button"
              className="fn-tl-btn"
              disabled={!prev}
              onClick={() => prev && router.push(prev.href)}
              aria-label={prev ? `Rewind to ${prev.label}` : "Rewind (already at the first scene)"}
              title={prev ? `Rewind: ${prev.label}` : undefined}
            >
              <Rewind className="icon icon-sm" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="fn-tl-btn is-play"
              onClick={() => router.push(playTarget.href)}
              aria-label={next ? `Play next scene: ${next.label}` : `Back to the start: ${playTarget.label}`}
              title={next ? `Play: ${next.label}` : "Back to start"}
            >
              {next || scene < 0 ? (
                <Play className="icon icon-sm" aria-hidden="true" />
              ) : (
                <RotateCcw className="icon icon-sm" aria-hidden="true" />
              )}
            </button>
            <span className="fn-tl-tc" aria-hidden="true">
              <i />
              {timecode(scene, progress)}
            </span>
          </div>
          {track("full")}
        </div>

        <div className="fn-actions">
          <div className="fn-socials">
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                className="fn-social"
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.Icon className="icon icon-sm" aria-hidden="true" />
              </a>
            ))}
          </div>
          <a className="fn-cta" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
            Hire via K2
            <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="fn-toggle"
            aria-expanded={open}
            aria-controls="fn-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="fn-tl-mini">{track("mini")}</div>

      <div id="fn-menu" className="fn-menu" hidden={!open}>
        <nav aria-label="Menu">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="fn-menu-link"
              aria-current={isActive(link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <small>SC 0{index + 1} · {timecode(index, 0)}</small>
              {link.label}
            </Link>
          ))}
          <a className="fn-menu-link" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
            <small>END CARD</small>
            Contact
          </a>
        </nav>
        <div className="fn-menu-foot">
          <a className="fn-cta is-wide" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
            Available for work via K2 Digital Media
            <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
          </a>
          <div className="fn-menu-socials">
            {socials.map((social) => (
              <a key={social.href} href={social.href} target="_blank" rel="noreferrer">
                <social.Icon className="icon icon-sm" aria-hidden="true" />
                {social.label}
              </a>
            ))}
            <a href={K2_LINKS_URL} target="_blank" rel="noreferrer">
              All K2 links
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
