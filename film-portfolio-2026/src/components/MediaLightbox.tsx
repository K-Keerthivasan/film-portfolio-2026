"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { getEmbedUrl, getThumbnail } from "@/lib/media";

type MediaLightboxProps = {
  project: Project;
  onClose: () => void;
  /** Item to open on, e.g. the tile clicked on the design wall. */
  startIndex?: number;
};

/**
 * Project lightbox. One media item plays as a single showcase; several turn
 * into a carousel with arrows, dots, and left/right keyboard navigation.
 */
export default function MediaLightbox({
  project,
  onClose,
  startIndex = 0,
}: MediaLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const count = project.media.length;

  const go = useCallback(
    (delta: number) => {
      if (count < 2) return;
      setIndex((current) => (current + delta + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };

    document.addEventListener("keydown", onKey);
    // Stop the page behind the overlay from scrolling.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [go, onClose]);

  const current = project.media[index] ?? null;
  const embedUrl =
    current && current.kind === "video"
      ? getEmbedUrl(current.url, { autoplay: true })
      : null;

  // The page wrapper is a framer-motion div, and its transform would make it
  // the containing block for `position: fixed`. Portal out to <body> so the
  // overlay is anchored to the viewport instead of the page.
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title}>
      <button
        type="button"
        className="lightbox-backdrop"
        onClick={onClose}
        aria-label="Close"
        tabIndex={-1}
      />

      <div className="lightbox-panel">
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="icon icon-md" aria-hidden="true" />
        </button>

        <div className="lightbox-stage">
          {embedUrl ? (
            <iframe
              key={embedUrl}
              className="lightbox-frame"
              src={embedUrl}
              title={current?.caption ?? project.title}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
            />
          ) : current?.kind === "image" ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              className="lightbox-image"
              src={getThumbnail(current) ?? current.url}
              alt={current.caption ?? project.title}
            />
          ) : (
            <div className="lightbox-empty">
              <p className="lightbox-empty-title">No media yet</p>
              <p className="lightbox-empty-note">
                This project is documented below. Footage goes up as it is
                finished.
              </p>
            </div>
          )}

          {count > 1 ? (
            <>
              <button
                type="button"
                className="lightbox-nav prev"
                onClick={() => go(-1)}
                aria-label="Previous item"
              >
                <ChevronLeft className="icon icon-md" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lightbox-nav next"
                onClick={() => go(1)}
                aria-label="Next item"
              >
                <ChevronRight className="icon icon-md" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        {count > 1 ? (
          <div className="lightbox-dots">
            {project.media.map((item, itemIndex) => (
              <button
                key={`${item.url}-${itemIndex}`}
                type="button"
                className={`lightbox-dot ${itemIndex === index ? "active" : ""}`}
                onClick={() => setIndex(itemIndex)}
                aria-label={`Go to item ${itemIndex + 1}`}
                aria-current={itemIndex === index}
              />
            ))}
            <span className="lightbox-counter">
              {index + 1} / {count}
            </span>
          </div>
        ) : null}

        <div className="lightbox-info">
          <div className="lightbox-info-head">
            <div>
              <p className="lightbox-category">{project.category}</p>
              <h2 className="lightbox-title">{project.title}</h2>
              {current?.caption ? (
                <p className="lightbox-caption">{current.caption}</p>
              ) : project.subtitle ? (
                <p className="lightbox-caption">{project.subtitle}</p>
              ) : null}
            </div>
            {project.href ? (
              <a
                className="button ghost"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                Visit
                <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          {project.description ? (
            <p className="lightbox-body">{project.description}</p>
          ) : null}

          <dl className="lightbox-meta">
            {project.role ? (
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            ) : null}
            {project.client ? (
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
            ) : null}
            {project.year ? (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            ) : null}
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>

          {project.highlights.length ? (
            <ul className="lightbox-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}

          {project.stack.length ? (
            <div className="lightbox-stack">
              {project.stack.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
