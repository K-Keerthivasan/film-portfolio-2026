"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Instagram, Video, Youtube } from "lucide-react";
import { K2_CONTACT_URL, K2_LINKS_URL, resume } from "@/data/resume";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Work" },
  { href: "/design", label: "Graphic Design" },
  { href: "/about", label: "About" },
];

const socials = [
  { href: resume.links.instagram, label: "Instagram", Icon: Instagram },
  { href: resume.links.youtube, label: "YouTube", Icon: Youtube },
  { href: resume.links.vimeo, label: "Vimeo", Icon: Video },
];

type StickyNavProps = {
  brand: string;
};

/**
 * Site navigation. Desktop: brand, a grouped link rail and the K2 button.
 * Below 1024px the links move into a full-screen menu so the bar never wraps.
 */
export default function StickyNav({ brand }: StickyNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating (state reset during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

        <nav className="fn-links" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="fn-link"
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a className="fn-link" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
            Contact
          </a>
        </nav>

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
              <small>0{index + 1}</small>
              {link.label}
            </Link>
          ))}
          <a className="fn-menu-link" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
            <small>0{navLinks.length + 1}</small>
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
