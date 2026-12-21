import type { Metadata } from "next";
import ScrollAnimator from "@/components/ScrollAnimator";
import GalleryExplorer from "@/components/GalleryExplorer";
import ManagedPages from "@/components/ManagedPages";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getManagedPages, getProjects } from "@/lib/content";
import { DESIGN_CATEGORY } from "@/data/projects";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Graphic design, brand systems, social and Reels templates, films, VFX, real-time art and content automation apps by Keerthivasan.",
  alternates: {
    canonical: "/gallery",
  },
};

// Content lives in Supabase; revalidate so edits show up without a redeploy.
export const revalidate = 300;

type GalleryPageProps = {
  searchParams: Promise<{ focus?: string }>;
};

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const [{ focus }, allProjects, managedPages] = await Promise.all([
    searchParams,
    getProjects(),
    getManagedPages(),
  ]);
  // Graphic design has its own panel at /design.
  const projects = allProjects.filter((project) => project.category !== DESIGN_CATEGORY);

  // LEARNING NOTE: an ItemList tells search engines this page is a collection
  // of creative works, so each project can surface as its own rich result.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Gallery",
    url: "https://film.kkvasan.ca/gallery",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary ?? project.subtitle ?? undefined,
          genre: project.category,
          image: project.coverUrl
            ? `https://film.kkvasan.ca${project.coverUrl.startsWith("/") ? project.coverUrl : `/${project.coverUrl}`}`
            : undefined,
          creator: { "@type": "Person", name: "Keerthivasan" },
        },
      })),
    },
  };

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ScrollAnimator>
        <main className="gallery">
          <section className="section-block animate-in">
            <p className="eyebrow">Gallery</p>
            <h1 className="page-title">
              Everything I <em>build and run.</em>
            </h1>
            <p className="page-summary">
              Films, VFX and compositing, real-time and game art, social
              campaigns, and the automation apps behind them. Click any card to
              play the reel or step through the shots. Click any card to play
              the reel or step through the shots.
            </p>
          </section>

          <section className="section-block animate-in">
            <GalleryExplorer projects={projects} initialFilter={focus} />
          </section>

          <section className="cta-card animate-in">
            <div>
              <p className="cta-title">Looking for the graphic design work?</p>
              <p className="cta-note">
                Brand systems, social templates and campaign concepts live in
                their own panel.
              </p>
            </div>
            <Link className="button ghost" href="/design">
              Open the design panel
              <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
            </Link>
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Social Media Management</p>
                <h2 className="section-title">
                  Pages <em>I run.</em>
                </h2>
              </div>
              <p className="section-note">
                Live accounts under active management: strategy, calendar,
                creative, and reporting.
              </p>
            </div>
            <ManagedPages pages={managedPages} />
          </section>
        </main>
      </ScrollAnimator>
    </div>
  );
}
