import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Clapperboard,
  Share2,
  Workflow,
} from "lucide-react";
import ReelHeroVideoSection from "@/components/ReelHeroVideoSection";
import ScrollAnimator from "@/components/ScrollAnimator";
import DisciplineGrid from "@/components/DisciplineGrid";
import FeaturedWork from "@/components/FeaturedWork";
import ManagedPages from "@/components/ManagedPages";
import { getFeaturedProjects, getManagedPages } from "@/lib/content";
import { resume } from "@/data/resume";
import type { Metadata } from "next";

const roles = [
  "Social Media Manager",
  "Content Creator",
  "Video Editor",
  "VFX Artist",
  "Game Artist",
];

export const metadata: Metadata = {
  title: "Home",
  description:
    "Social media management, content and editing, VFX, real-time game art, and content automation by Keerthivasan.",
  alternates: {
    canonical: "/",
  },
};

export const revalidate = 300;

export default async function Home() {
  const [featured, managedPages] = await Promise.all([
    getFeaturedProjects(4),
    getManagedPages(),
  ]);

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
              <p className="eyebrow">Content · Social · VFX · Real-Time</p>
              <h1 className="hero-title">
                {resume.name}
                <span className="hero-title-accent">Studio</span>
              </h1>

              <div className="role-strip">
                {roles.map((role) => (
                  <span key={role} className="role-chip">
                    {role}
                  </span>
                ))}
              </div>

              <p className="hero-summary">{resume.summary}</p>

              <div className="button-row">
                <Link className="button primary" href="/gallery">
                  <Workflow className="icon icon-sm" aria-hidden="true" />
                  See the work
                  <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
                </Link>
                <a
                  className="button ghost play-button"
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
                  <Share2 className="icon icon-sm" aria-hidden="true" />
                  <div>
                    <p className="stat-label">Managing</p>
                    <p className="stat-value">
                      {managedPages.length} live{" "}
                      {managedPages.length === 1 ? "page" : "pages"}
                    </p>
                  </div>
                </div>
                <div className="stat-card glass-panel">
                  <Boxes className="icon icon-sm" aria-hidden="true" />
                  <div>
                    <p className="stat-label">Pipeline</p>
                    <p className="stat-value">Plan → shoot → cut → comp → post</p>
                  </div>
                </div>
                <div className="stat-card glass-panel">
                  <Workflow className="icon icon-sm" aria-hidden="true" />
                  <div>
                    <p className="stat-label">Automation</p>
                    <p className="stat-value">Resume Studio + Post Studio</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">What I Do</p>
                <h2 className="section-title">Five disciplines, one pipeline.</h2>
              </div>
              <p className="section-note">
                Most briefs need a strategist, an editor, a compositor, and
                someone who can build the tool that ships it. I do all of it,
                which is why nothing gets lost in the handoff.
              </p>
            </div>
            <DisciplineGrid />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Social Media Management</p>
                <h2 className="section-title">Pages I run.</h2>
              </div>
              <p className="section-note">
                Live accounts I manage end to end — content calendar, creative,
                publishing, and the analytics that shape the next batch.
              </p>
            </div>
            <ManagedPages pages={managedPages} />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Featured</p>
                <h2 className="section-title">Selected work.</h2>
              </div>
              <Link className="button ghost" href="/gallery">
                Open the gallery
                <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
              </Link>
            </div>
            <FeaturedWork projects={featured} />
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
