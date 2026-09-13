import Link from "next/link";
import { Instagram, Video, Youtube } from "lucide-react";
import { resume } from "@/data/resume";

const socials = [
  { href: resume.links.vimeo, label: "Vimeo", Icon: Video },
  { href: resume.links.youtube, label: "YouTube", Icon: Youtube },
  { href: resume.links.instagram, label: "Instagram", Icon: Instagram },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-cta">
          <div className="footer-brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{resume.name}</span>
          </div>
          <p className="footer-tagline">
            Social media management, content and editing, VFX, real-time art,
            and the automation that ships it.
          </p>
          <div className="footer-links">
            <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
            <a href={resume.links.website} target="_blank" rel="noreferrer">
              {resume.links.website}
            </a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <p className="footer-label">Studio</p>
            <p className="footer-text">{resume.contact.location}</p>
            <p className="footer-text">Available for freelance + studio</p>
          </div>
          <div className="footer-col">
            <p className="footer-label">Explore</p>
            <div className="footer-links">
              <Link href="/about">About</Link>
              <Link href="/gallery">Gallery</Link>
            </div>
          </div>
          <div className="footer-col">
            <p className="footer-label">Follow</p>
            <div className="footer-links footer-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social"
                >
                  <social.Icon className="icon icon-sm" aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-copy">
          <span>
            Copyright {new Date().getFullYear()} {resume.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
