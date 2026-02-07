import Link from "next/link";
import { resume } from "@/data/resume";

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
            Cinematic edits, VFX polish, and story-driven reels.
          </p>
          <div className="footer-actions">
            <a className="footer-button" href={`mailto:${resume.contact.email}`}>
              {resume.contact.email}
            </a>
            <a
              className="footer-button ghost"
              href={resume.links.vimeo}
              target="_blank"
              rel="noreferrer"
            >
              Watch Reel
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
            <div className="footer-links">
              <a href={resume.links.vimeo} target="_blank" rel="noreferrer">
                Vimeo
              </a>
              <a href={resume.links.youtube} target="_blank" rel="noreferrer">
                YouTube
              </a>
              <a href={resume.links.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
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
