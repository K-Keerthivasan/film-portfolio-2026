import Link from "next/link";
import { ArrowUpRight, Instagram, Video, Youtube } from "lucide-react";
import { K2_CONTACT_URL, K2_LINKS_URL, resume } from "@/data/resume";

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
          {/* Availability and enquiries are handled by the studio. */}
          <span className="footer-hire">
            <span className="rec-dot" aria-hidden="true" />
            Available for work through K2 Digital Media
          </span>
          <p className="footer-big">
            Got a brief? <em>Let&apos;s make it.</em>
          </p>
          <div className="button-row">
            <a className="button primary" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
              Contact K2 Digital Media
              <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
            </a>
            <a className="button ghost" href={K2_LINKS_URL} target="_blank" rel="noreferrer">
              All K2 links
            </a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <p className="footer-label">Studio</p>
            <p className="footer-text">{resume.contact.location}</p>
            <a className="footer-text" href={resume.links.website} target="_blank" rel="noreferrer">
              k2digitalmedia.ca
            </a>
          </div>
          <div className="footer-col">
            <p className="footer-label">Explore</p>
            <div className="footer-links">
              <Link href="/gallery">Work</Link>
              <Link href="/design">Graphic Design</Link>
              <Link href="/about">About</Link>
              <a href="https://dev.kkvasan.ca" target="_blank" rel="noreferrer">
                Dev portfolio
              </a>
              <a href="https://kkvasan.ca" target="_blank" rel="noreferrer">
                Link hub
              </a>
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
