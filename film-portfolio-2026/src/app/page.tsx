import Link from "next/link";
import {
  ArrowUpRight,
  Clapperboard,
  Film,
  Layers,
  MonitorPlay,
  Sparkles,
  Wand2,
} from "lucide-react";
import BadgeRow from "@/components/BadgeRow";
import ReelHeroVideoSection from "@/components/ReelHeroVideoSection";
import ScrollAnimator from "@/components/ScrollAnimator";
import { resume } from "@/data/resume";
import type { Metadata } from "next";

const capabilities = [
  {
    title: "Demo Reels That Convert",
    description:
      "Short-form edits with strong hooks, retention-first pacing, and platform-fit storytelling.",
    Icon: MonitorPlay,
  },
  {
    title: "VFX Cleanup + Compositing",
    description:
      "Tracking, roto, cleanup, and integration that keeps the illusion invisible.",
    Icon: Wand2,
  },
  {
    title: "Cinematic Story Edits",
    description:
      "Narrative cutdowns, trailers, and branded stories for YouTube and socials.",
    Icon: Film,
  },
  {
    title: "Motion + Graphic Systems",
    description:
      "Titles, transitions, and motion design that elevate the cut without stealing focus.",
    Icon: Layers,
  },
];

export const metadata: Metadata = {
  title: "Home",
  description:
    "Demo reel, featured projects, and editing + VFX capabilities by Keerthivasan.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="page home-page">
      <ScrollAnimator>
        <main className="home">
          <ReelHeroVideoSection
            videoSrc="https://player.vimeo.com/video/1160570144?autoplay=1&loop=1&muted=1&autopause=0&background=1&title=0&byline=0&portrait=0"
            videoHref={resume.links.vimeo}
            title="Demo Reel"
          />

          <section className="hero animate-in">
            <div className="hero-left">
              <p className="eyebrow">Filmmaker / VFX Artist</p>
              <h1 className="hero-title">
                {resume.name}
                <span className="hero-title-accent">Studio</span>
              </h1>
              <p className="hero-summary">{resume.summary}</p>
              <div className="button-row">
                <a
                  className="button primary play-button"
                  href={resume.links.vimeo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Clapperboard className="icon icon-sm" aria-hidden="true" />
                  Play Demo Reel
                  <span className="play-circle" aria-hidden="true">
                    <span className="play-triangle" />
                  </span>
                </a>
                <Link className="button ghost" href="/about">
                  About + Resume
                  <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
                </Link>
              </div>
              <div className="hero-strip">
                <span>{resume.contact.location}</span>
                <span>Available for freelance + studio work</span>
                <span>2026</span>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-stat-grid">
                <div className="stat-card glass-panel">
                  <Sparkles className="icon icon-sm" aria-hidden="true" />
                  <div>
                    <p className="stat-label">Focus</p>
                    <p className="stat-value">Retention-first edits</p>
                  </div>
                </div>
                <div className="stat-card glass-panel">
                  <Clapperboard className="icon icon-sm" aria-hidden="true" />
                  <div>
                    <p className="stat-label">Specialty</p>
                    <p className="stat-value">Reels + YouTube</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Capabilities</p>
                <h2 className="section-title">Built for modern platforms.</h2>
              </div>
              <p className="section-note">
                I help brands and creators turn raw footage into high-performing
                edits, then layer in VFX and motion for cinematic polish.
              </p>
            </div>
            <div className="capability-grid">
              {capabilities.map((item) => (
                <div key={item.title} className="capability-card">
                  <div className="capability-icon">
                    <item.Icon className="icon icon-md" aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <h2 className="section-title">K2 Digital Media</h2>
              </div>
              <p className="section-note">
                Check out my main company website for the latest work, services,
                and updates.
              </p>
            </div>
            <div className="cta-card">
              <div>
                <p className="cta-title">Explore the full studio portfolio.</p>
                <p className="cta-note">
                  Campaigns, reels, and production services built for brands and
                  creators.
                </p>
              </div>
              <a
                className="button primary"
                href={resume.links.website}
                target="_blank"
                rel="noreferrer"
              >
                Check out my main company website
                <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
              </a>
            </div>
          </section>

        </main>
      </ScrollAnimator>
    </div>
  );
}
