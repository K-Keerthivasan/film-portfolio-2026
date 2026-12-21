import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ScrollAnimator from "@/components/ScrollAnimator";
import DesignWall from "@/components/DesignWall";
import { getProjects } from "@/lib/content";
import { DESIGN_CATEGORY } from "@/data/projects";
import { K2_CONTACT_URL } from "@/data/resume";

export const metadata: Metadata = {
  title: "Graphic Design",
  description:
    "Graphic design by Keerthivasan: brand systems, social and Reels templates, packaging, posters, editorial covers and web UI.",
  alternates: { canonical: "/design" },
};

// Content lives in Supabase; revalidate so edits show up without a redeploy.
export const revalidate = 300;

export default async function DesignPage() {
  const projects = (await getProjects()).filter(
    (project) => project.category === DESIGN_CATEGORY
  );
  const imageCount = projects.reduce(
    (total, project) => total + project.media.filter((item) => item.kind === "image").length,
    0
  );

  return (
    <div className="page">
      <ScrollAnimator>
        <main className="design">
          <section className="design-hero animate-in">
            <p className="eyebrow">Graphic design panel</p>
            <h1 className="page-title">
              Brands, layouts <em>and everything in between.</em>
            </h1>
            <p className="page-summary">
              Brand systems and social templates for the pages I run, spec
              campaigns for brands I admire, and print and menu design for K2 clients.
              Click any piece to step through the full project.
            </p>
            <div className="design-stats">
              <span><strong>{projects.length}</strong> projects</span>
              <span><strong>{imageCount}</strong> pieces</span>
              <span><strong>2</strong> brand systems</span>
            </div>
          </section>

          <section className="design-panel animate-in" aria-label="Graphic design work">
            <DesignWall projects={projects} />
          </section>

          <section className="cta-card animate-in">
            <div>
              <p className="cta-title">Need a brand kit, templates or a campaign?</p>
              <p className="cta-note">
                Design work is booked through my studio, K2 Digital Media.
              </p>
            </div>
            <a className="button primary" href={K2_CONTACT_URL} target="_blank" rel="noreferrer">
              Start a project with K2
              <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
            </a>
          </section>
        </main>
      </ScrollAnimator>
    </div>
  );
}
