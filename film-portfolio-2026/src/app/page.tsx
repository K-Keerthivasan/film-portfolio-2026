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
import UpcomingReels from "@/components/UpcomingReels";
import DesignWall from "@/components/DesignWall";
import { getManagedPages, getProjects } from "@/lib/content";
import { DESIGN_CATEGORY } from "@/data/projects";
import { upcoming } from "@/data/upcoming";
import { K2_CONTACT_URL, resume } from "@/data/resume";
import type { Metadata } from "next";

const roles = [
  "Social Media Manager",
  "Graphic Designer",
  "Video Editor",
  "VFX Artist",
  "Game Artist",
];

export const metadata: Metadata = {
  title: "Home",
  description:
    "Social media management, graphic design, content and editing, VFX, real-time game art, and content automation by Keerthivasan.",
  alternates: {
    canonical: "/",
  },
};

export const revalidate = 300;

export default async function Home() {
  const [projects, managedPages] = await Promise.all([
    getProjects(),
    getManagedPages(),
  ]);

  // Graphic design gets its own panel, so keep it out of the featured row.
  const designProjects = projects.filter((project) => project.category === DESIGN_CATEGORY);
  const otherProjects = projects.filter((project) => project.category !== DESIGN_CATEGORY);
  const featuredPool = otherProjects.filter((project) => project.featured);
  const featured = (featuredPool.length ? featuredPool : otherProjects).slice(0, 4);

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
              <p className="eyebrow">Content · Social · Design · VFX</p>
              <h1 className="hero-title">
                {resume.name}
                <span className="hero-title-accent">Studio, one person deep.</span>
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
                  Play demo reel
                  <span className="play-circle" aria-hidden="true">
                    <span className="play-triangle" />
                  </span>
                </a>
              </div>

              <div className="hero-strip">
                <span>{resume.contact.location}</span>
                <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
                  Available for work via K2 Digital Media
                </a>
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
                    <p className="stat-label">Automation, live</p>
                    <p className="stat-value">Reels Studio + Post Studio</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">In rotation</p>
                <h2 className="section-title">
                  Running <em>now.</em>
                </h2>
              </div>
              <p className="section-note">
                The tools and series I am shipping with right now. Swipe
                through it like a Reels feed.
              </p>
            </div>
            <UpcomingReels items={upcoming} />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">What I do</p>
                <h2 className="section-title">
                  Five disciplines, <em>one pipeline.</em>
                </h2>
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
                <p className="eyebrow">Featured</p>
                <h2 className="section-title">
                  Selected <em>work.</em>
                </h2>
              </div>
              <Link className="button ghost" href="/gallery">
                Open the gallery
                <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
              </Link>
            </div>
            <FeaturedWork projects={featured} />
          </section>

          {designProjects.length > 0 ? (
            <section className="section-block animate-in">
              <div className="section-heading split">
                <div>
                  <p className="eyebrow">Graphic design</p>
                  <h2 className="section-title">
                    Made for print, <em>feeds and screens.</em>
                  </h2>
                </div>
                <p className="section-note">
                  Brand systems, social templates and campaign concepts. The
                  full panel has every piece.
                </p>
              </div>
              <div className="design-panel compact">
                <DesignWall projects={designProjects} limit={4} />
                <div className="design-panel-foot">
                  <span>Brands, layouts and campaigns.</span>
                  <Link className="button ghost" href="/design">
                    Open the design panel
                    <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          ) : null}

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Social media management</p>
                <h2 className="section-title">
                  Pages <em>I run.</em>
                </h2>
              </div>
              <p className="section-note">
                Live accounts I manage end to end: content calendar, creative,
                publishing, and the analytics that shape the next batch.
              </p>
            </div>
            <ManagedPages pages={managedPages} />
          </section>

          {/* The other sites: the developer portfolio, the link hub and K2. */}
          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Elsewhere</p>
                <h2 className="section-title">
                  The <em>code side.</em>
                </h2>
              </div>
              <p className="section-note">
                The websites, apps and builders live on my developer portfolio.
                Every link is on my hub.
              </p>
            </div>
            <div className="xsite">
              <a href="https://dev.kkvasan.ca/" className="xsite-card is-dev">
                <span className="xsite-tc">SC 05 · dev.kkvasan.ca</span>
                <strong>Developer Portfolio</strong>
                <span>
                  Websites, UI/UX, apps and builders: Resume Forge, the WP and
                  Shopify builders, and a gallery of 19 published themes.
                </span>
                <span className="xsite-go">Open the code &#8599;</span>
              </a>
              <a href="https://kkvasan.ca/" className="xsite-card">
                <span className="xsite-tc">SC 06 · kkvasan.ca</span>
                <strong>Link Hub</strong>
                <span>Both portfolios, K2 Digital Media and every social in one place.</span>
                <span className="xsite-go">All links &#8599;</span>
              </a>
              <a href="https://www.k2digitalmedia.ca/" className="xsite-card is-k2">
                <span className="xsite-tc">SC 07 · k2digitalmedia.ca</span>
                <strong>K2 Digital Media</strong>
                <span>My studio for websites, branding and video. Projects are booked through it.</span>
                <span className="xsite-go">Visit the studio &#8599;</span>
              </a>
            </div>
          </section>

          <section className="cta-card animate-in">
            <div>
              <p className="cta-title">Work with me through K2 Digital Media.</p>
              <p className="cta-note">
                Campaigns, Reels, brand design and production for brands and
                creators. Every project is booked through my studio.
              </p>
            </div>
            <a
              className="button primary"
              href={K2_CONTACT_URL}
              target="_blank"
              rel="noreferrer"
            >
              Contact K2 Digital Media
              <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
            </a>
          </section>
        </main>
      </ScrollAnimator>
    </div>
  );
}
