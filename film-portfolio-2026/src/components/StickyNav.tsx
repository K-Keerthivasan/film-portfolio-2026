"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Instagram,
  Mail,
  PlayCircle,
  UserRound,
  GalleryHorizontal,
  Video,
  Youtube,
  ChevronDown,
  Phone,
  MapPin,
} from "lucide-react";
import { resume } from "@/data/resume";

const navLinks = [
  { href: "/", label: "Home", Icon: PlayCircle },
  { href: "/about", label: "About", Icon: UserRound },
  { href: "/gallery", label: "Gallery", Icon: GalleryHorizontal },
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
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <header className="sticky-nav">
      <nav className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>{brand}</span>
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              <link.Icon className="icon icon-sm" aria-hidden="true" />
              <span>{link.label}</span>
            </Link>
          ))}
          <div className="nav-dropdown">
            <button
              type="button"
              className="nav-link"
              onClick={() => setContactOpen((open) => !open)}
              aria-expanded={contactOpen}
              aria-haspopup="true"
            >
              <Mail className="icon icon-sm" aria-hidden="true" />
              <span>Contact</span>
              <ChevronDown className="icon icon-sm" aria-hidden="true" />
            </button>
            {contactOpen ? (
              <div className="dropdown-panel">
                <a href={`mailto:${resume.contact.email}`}>
                  <Mail className="icon icon-sm" aria-hidden="true" />
                  <span>{resume.contact.email}</span>
                </a>
                <a href={`tel:${resume.contact.phone}`}>
                  <Phone className="icon icon-sm" aria-hidden="true" />
                  <span>{resume.contact.phone}</span>
                </a>
                <div className="dropdown-item">
                  <MapPin className="icon icon-sm" aria-hidden="true" />
                  <span>{resume.contact.location}</span>
                </div>
              </div>
            ) : null}
          </div>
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
        </div>
      </nav>
    </header>
  );
}
