"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GalleryHorizontal,
  LayoutGrid,
  Play,
  Rows3,
  X,
} from "lucide-react";
import type { MediaItem, Project } from "@/data/projects";
import { getEmbedUrl, getThumbnail } from "@/lib/media";

type MediaLightboxProps = {
  project: Project;
  onClose: () => void;
  /** Item to open on, e.g. the tile clicked on the design wall. */
  startIndex?: number;
};

type View = "slides" | "scroll" | "grid";

const VIEWS: { id: View; label: string; Icon: typeof Rows3 }[] = [
  { id: "slides", label: "Slides", Icon: GalleryHorizontal },
  { id: "scroll", label: "Scroll", Icon: Rows3 },
  { id: "grid", label: "Grid", Icon: LayoutGrid },
];

/** Copies of the set rendered at first in scroll view, and the most it grows to. */
const START_LOOPS = 2;
const MAX_LOOPS = 40;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Project lightbox. One media item plays as a single showcase; several get
 * three views:
 * - Slides: a looping carousel with arrows, dots and left/right keys.
 * - Scroll: every piece stacked in wireframe frames. Near the bottom another
 *   copy of the set is appended, so the feed never runs out (infinite scroll).
 * - Grid: a wireframe contact sheet; clicking a tile opens it in Slides.
 */
export default function MediaLightbox({
  project,
  onClose,
  startIndex = 0,
}: MediaLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const [view, setView] = useState<View>("slides");
  const [loops, setLoops] = useState(START_LOOPS);
  const feedRef = useRef<HTMLDivElement>(null);
  const count = project.media.length;

  const openSlide = (itemIndex: number) => {
    setIndex(itemIndex);
    setView("slides");
  };

  const switchView = (next: View) => {
    setView(next);
    setLoops(START_LOOPS);
  };

  // Scroll view: append another copy of the set when the reader nears the end.
  const onFeedScroll = () => {
    const feed = feedRef.current;
    if (!feed || loops >= MAX_LOOPS) return;
    if (feed.scrollTop + feed.clientHeight > feed.scrollHeight - feed.clientHeight * 1.5) {
      setLoops((current) => Math.min(current + 1, MAX_LOOPS));
    }
  };

  // Scroll view: the caption below follows whichever frame is in the middle.
  useEffect(() => {
    const feed = feedRef.current;
    if (view !== "scroll" || !feed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIndex(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { root: feed, rootMargin: "-45% 0px -45% 0px" }
    );
    feed.querySelectorAll<HTMLElement>("[data-index]").forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, [view, loops]);

  // Scroll view opens on the piece that was showing.
  useEffect(() => {
    if (view !== "scroll") return;
    const frame = feedRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    frame?.scrollIntoView({ block: "start" });
    // Only when the view opens, not every time the caption index changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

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
      if (view !== "slides") return;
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
  }, [go, onClose, view]);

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

        {view === "scroll" && count > 1 ? (
          <div
            ref={feedRef}
            className="lb-feed"
            onScroll={onFeedScroll}
            // Lenis smooths the page scroll; let this panel scroll natively.
            data-lenis-prevent
          >
            {Array.from({ length: loops }, (_, loop) => (
              <div key={loop} className="lb-feed-loop">
                {loop > 0 ? (
                  <p className="lb-feed-divider">
                    <span>Loop {loop + 1}</span> Back to the first piece
                  </p>
                ) : null}
                {project.media.map((item, itemIndex) => (
                  <WireFrame
                    key={`${loop}-${itemIndex}`}
                    item={item}
                    itemIndex={itemIndex}
                    count={count}
                    title={project.title}
                    onOpen={() => openSlide(itemIndex)}
                  />
                ))}
              </div>
            ))}
            {loops >= MAX_LOOPS ? <p className="lb-feed-divider">End of the feed</p> : null}
          </div>
        ) : view === "grid" && count > 1 ? (
          <div className="lb-sheet" data-lenis-prevent>
            {project.media.map((item, itemIndex) => (
              <button
                key={`${item.url}-${itemIndex}`}
                type="button"
                className={`lb-sheet-tile ${itemIndex === index ? "active" : ""}`}
                onClick={() => openSlide(itemIndex)}
                aria-label={`Open ${item.caption ?? `item ${itemIndex + 1}`}`}
              >
                <span className="lb-wire-label">
                  {pad(itemIndex + 1)} <em>{item.kind}</em>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={getThumbnail(item) ?? item.url} alt="" loading="lazy" decoding="async" />
                {item.kind === "video" ? <Play className="lb-play" aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
        ) : (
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
        )}

        {count > 1 ? (
          <div className="lightbox-dots">
            <div className="lb-views" role="group" aria-label="View">
              {VIEWS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className="lb-view"
                  aria-pressed={view === id}
                  onClick={() => switchView(id)}
                >
                  <Icon className="icon icon-sm" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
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

/** One piece in the scroll feed, drawn as a wireframe frame with its index. */
function WireFrame({
  item,
  itemIndex,
  count,
  title,
  onOpen,
}: {
  item: MediaItem;
  itemIndex: number;
  count: number;
  title: string;
  onOpen: () => void;
}) {
  return (
    <figure className="lb-wire" data-index={itemIndex}>
      <figcaption className="lb-wire-head">
        <span className="lb-wire-label">
          {pad(itemIndex + 1)} / {pad(count)} <em>{item.kind}</em>
        </span>
        <span className="lb-wire-caption">{item.caption ?? title}</span>
      </figcaption>
      <button type="button" className="lb-wire-body" onClick={onOpen} aria-label={`Open ${item.caption ?? title} in slides`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getThumbnail(item) ?? item.url} alt={item.caption ?? title} loading="lazy" decoding="async" />
        {item.kind === "video" ? <Play className="lb-play" aria-hidden="true" /> : null}
        <i className="lb-tick tl" aria-hidden="true" />
        <i className="lb-tick tr" aria-hidden="true" />
        <i className="lb-tick bl" aria-hidden="true" />
        <i className="lb-tick br" aria-hidden="true" />
      </button>
    </figure>
  );
}
