"use client";

import { useMemo, useState } from "react";
import MediaCard from "@/components/MediaCard";
import MediaLightbox from "@/components/MediaLightbox";
import { PROJECT_CATEGORIES, type Project } from "@/data/projects";

type GalleryExplorerProps = {
  projects: Project[];
  /** Category to preselect, e.g. `/gallery?focus=VFX%20%26%20Post`. */
  initialFilter?: string;
};

export default function GalleryExplorer({
  projects,
  initialFilter,
}: GalleryExplorerProps) {
  const [active, setActive] = useState<Project | null>(null);

  const filters = useMemo(() => {
    const present = new Set(projects.map((project) => project.category));
    return ["All", ...PROJECT_CATEGORIES.filter((name) => present.has(name))];
  }, [projects]);

  const [filter, setFilter] = useState(() =>
    initialFilter && filters.includes(initialFilter) ? initialFilter : "All"
  );

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [projects, filter]
  );

  return (
    <>
      <div className="filter-row">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            className={`filter-pill ${filter === name ? "active" : ""}`}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="media-grid">
        {visible.map((project) => (
          <MediaCard key={project.slug} project={project} onOpen={setActive} />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="section-note">Nothing in this category yet.</p>
      ) : null}

      {active ? (
        <MediaLightbox project={active} onClose={() => setActive(null)} />
      ) : null}
    </>
  );
}
