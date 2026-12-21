"use client";

import { useMemo, useState } from "react";
import MediaLightbox from "@/components/MediaLightbox";
import type { Project } from "@/data/projects";

type Tile = {
  key: string;
  project: Project;
  index: number;
  src: string;
  caption: string;
};

type DesignWallProps = {
  projects: Project[];
  /** Show only the first N tiles (home page teaser). */
  limit?: number;
};

/**
 * Graphic design panel: every image of every design project as its own titled
 * tile, in a staggered two-column wall. A tile opens its project's lightbox at
 * that exact image, so the wall doubles as an index into each case study.
 */
export default function DesignWall({ projects, limit }: DesignWallProps) {
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null);

  const tiles = useMemo(() => {
    const all: Tile[] = [];
    // Interleave projects (one image from each in turn) so the wall mixes work
    // instead of showing eight shots of the same brand in a row.
    const longest = Math.max(0, ...projects.map((project) => project.media.length));
    for (let i = 0; i < longest; i += 1) {
      for (const project of projects) {
        const item = project.media[i];
        if (!item || item.kind !== "image") continue;
        all.push({
          key: `${project.slug}-${i}`,
          project,
          index: i,
          src: item.url,
          caption: item.caption ?? project.title,
        });
      }
    }
    return typeof limit === "number" ? all.slice(0, limit) : all;
  }, [projects, limit]);

  return (
    <>
      <div className="design-wall">
        {tiles.map((tile) => (
          <button
            key={tile.key}
            type="button"
            className="design-tile"
            onClick={() => setOpen({ project: tile.project, index: tile.index })}
          >
            <span className="design-tile-title">{shortTitle(tile.caption)}</span>
            <span className="design-tile-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={tile.src} alt={tile.caption} loading="lazy" decoding="async" />
            </span>
            <span className="design-tile-meta">{tile.project.title}</span>
          </button>
        ))}
      </div>

      {open ? (
        <MediaLightbox project={open.project} startIndex={open.index} onClose={() => setOpen(null)} />
      ) : null}
    </>
  );
}

/** "Nike concept: Run the city billboard" -> "Nike concept". Captions stay as alt text. */
function shortTitle(caption: string) {
  const head = caption.split(/: |\. /)[0]?.trim() ?? caption;
  return head.length > 48 ? `${head.slice(0, 45)}...` : head;
}
