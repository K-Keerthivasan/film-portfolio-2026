"use client";

import { useState } from "react";
import { Film, Images, Play } from "lucide-react";
import type { Project } from "@/data/projects";
import { getEmbedUrl, getThumbnail } from "@/lib/media";

type MediaCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

/**
 * Media-first project card: poster frame, silent looping preview on hover,
 * and a click that opens the project in the lightbox.
 */
export default function MediaCard({ project, onOpen }: MediaCardProps) {
  const [hovered, setHovered] = useState(false);

  const cover = project.media[0] ?? null;
  const poster = project.coverUrl ?? (cover ? getThumbnail(cover) : null);
  const previewSrc =
    cover && cover.kind === "video"
      ? getEmbedUrl(cover.url, { autoplay: true, muted: true, preview: true })
      : null;

  const count = project.media.length;
  const statusClass = project.status.toLowerCase().replace(/\s+/g, "-");

  return (
    <button
      type="button"
      className="media-card"
      style={{ "--card-accent": project.accent } as React.CSSProperties}
      onClick={() => onOpen(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Open ${project.title}`}
    >
      <span className="media-card-frame">
        {poster ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            className="media-card-poster"
            src={poster}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="media-card-empty" aria-hidden="true">
            <Film className="icon icon-lg" />
            <span>{project.category}</span>
          </span>
        )}

        {/* Mounted only on hover so a grid of cards isn't 15 live iframes. */}
        {hovered && previewSrc ? (
          <iframe
            className="media-card-preview"
            src={previewSrc}
            title={`${project.title} preview`}
            allow="autoplay; encrypted-media; picture-in-picture"
            aria-hidden="true"
            tabIndex={-1}
          />
        ) : null}

        <span className="media-card-shade" aria-hidden="true" />

        <span className="media-card-badges">
          <span className={`media-card-status status-${statusClass}`}>
            {project.status}
          </span>
          {count > 1 ? (
            <span className="media-card-count">
              <Images className="icon icon-sm" aria-hidden="true" />
              {count}
            </span>
          ) : null}
        </span>

        {count > 0 ? (
          <span className="media-card-play" aria-hidden="true">
            <Play className="icon icon-md" />
          </span>
        ) : null}
      </span>

      <span className="media-card-body">
        <span className="media-card-category">{project.category}</span>
        <span className="media-card-title">{project.title}</span>
        {project.subtitle ? (
          <span className="media-card-subtitle">{project.subtitle}</span>
        ) : null}
        <span className="media-card-foot">
          <span>{project.year ?? ""}</span>
          <span className="media-card-hint">
            {count === 0
              ? "Details"
              : count > 1
                ? `View ${count} items`
                : cover?.kind === "image"
                  ? "View"
                  : "Play"}
          </span>
        </span>
      </span>
    </button>
  );
}
