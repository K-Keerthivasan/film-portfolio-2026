import type { Metadata } from "next";
import ScrollAnimator from "@/components/ScrollAnimator";
import GalleryExplorer from "@/components/GalleryExplorer";
import ManagedPages from "@/components/ManagedPages";
import { getManagedPages, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Films, VFX, real-time art, social campaigns, and automation projects by Keerthivasan.",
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
  const [{ focus }, projects, managedPages] = await Promise.all([
    searchParams,
    getProjects(),
    getManagedPages(),
  ]);

  return (
    <div className="page">
      <ScrollAnimator>
        <main className="gallery">
          <section className="section-block animate-in">
            <p className="eyebrow">Gallery</p>
            <h1 className="page-title">Everything I build and run.</h1>
            <p className="page-summary">
              Films, VFX and compositing, real-time and game art, social
              campaigns, and the automation behind them. Click any card to play
              the reel or step through the shots.
            </p>
          </section>

          <section className="section-block animate-in">
            <GalleryExplorer projects={projects} initialFilter={focus} />
          </section>

          <section className="section-block animate-in">
            <div className="section-heading split">
              <div>
                <p className="eyebrow">Social Media Management</p>
                <h2 className="section-title">Pages I run.</h2>
              </div>
              <p className="section-note">
                Live accounts under active management — strategy, calendar,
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
