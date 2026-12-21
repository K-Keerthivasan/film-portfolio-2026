"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  GalleryHorizontal,
  Instagram,
  Mail,
  Palette,
  PlayCircle,
  UserRound,
  Video,
  Youtube,
} from "lucide-react";
import { K2_CONTACT_URL, resume } from "@/data/resume";

const navLinks = [
  { href: "/", label: "Home", Icon: PlayCircle },
  { href: "/gallery", label: "Work", Icon: GalleryHorizontal },
  { href: "/design", label: "Graphic Design", Icon: Palette },
  { href: "/about", label: "About", Icon: UserRound },
];

const socials = [
  { href: resume.links.instagram, label: "Instagram", Icon: Instagram },
  { href: resume.links.youtube, label: "YouTube", Icon: Youtube },
  { href: resume.links.vimeo, label: "Vimeo", Icon: Video },
];

type StickyNavProps = {
  brand: string;
};

export default function StickyNav({ brand }: StickyNavProps) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  return (
    <header className="sticky-nav">
      <nav className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>{brand}</span>
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${isActive(link.href) ? "is-active" : ""}`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              <link.Icon className="icon icon-sm" aria-hidden="true" />
              <span>{link.label}</span>
            </Link>
          ))}
          {/* Enquiries go through the studio, K2 Digital Media. */}
          <a className="nav-link" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
            <Mail className="icon icon-sm" aria-hidden="true" />
            <span>Contact</span>
          </a>
        </div>
        <div className="nav-socials">
          {socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              className="nav-social"
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
            >
              <social.Icon className="icon icon-sm" aria-hidden="true" />
            </a>
          ))}
          <a
            className="nav-cta"
            href={K2_CONTACT_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Hire me through K2 Digital Media"
          >
            <span>Hire via K2</span>
            <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
