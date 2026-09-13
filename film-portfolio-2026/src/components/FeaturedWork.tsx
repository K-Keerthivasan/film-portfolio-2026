"use client";

import { useState } from "react";
import MediaCard from "@/components/MediaCard";
import MediaLightbox from "@/components/MediaLightbox";
import type { Project } from "@/data/projects";

type FeaturedWorkProps = {
  projects: Project[];
};

/** Featured row on the home page — same card + lightbox as the gallery. */
export default function FeaturedWork({ projects }: FeaturedWorkProps) {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <>
      <div className="media-grid">
        {projects.map((project) => (
          <MediaCard key={project.slug} project={project} onOpen={setActive} />
        ))}
      </div>

      {active ? (
        <MediaLightbox project={active} onClose={() => setActive(null)} />
      ) : null}
    </>
  );
}
