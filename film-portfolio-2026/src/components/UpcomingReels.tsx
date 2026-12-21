"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { UpcomingItem } from "@/data/upcoming";

/**
 * "Coming soon" rail styled like a Reels feed: 9:16 tiles with story-style
 * progress bars, scroll-snapped so a swipe on a phone lands on a whole tile.
 */
export default function UpcomingReels({ items }: { items: UpcomingItem[] }) {
  const railRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="reel-rail-wrap">
      <div className="reel-rail-controls">
        <button type="button" className="rail-arrow" onClick={() => scrollBy(-1)} aria-label="Scroll back">
          <ArrowLeft className="icon icon-sm" aria-hidden="true" />
        </button>
        <button type="button" className="rail-arrow" onClick={() => scrollBy(1)} aria-label="Scroll forward">
          <ArrowRight className="icon icon-sm" aria-hidden="true" />
        </button>
      </div>

      <div className="reel-rail" ref={railRef}>
        {items.map((item, index) => {
          const body = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="reel-tile-poster" src={item.poster} alt="" loading="lazy" decoding="async" />
              <span className="reel-tile-shade" aria-hidden="true" />
              <span className="reel-tile-bars" aria-hidden="true">
                {items.map((other, barIndex) => (
                  <span key={other.slug} className={barIndex <= index ? "on" : ""} />
                ))}
              </span>
              <span className="reel-tile-status">
                <span className="rec-dot" aria-hidden="true" />
                {item.status}
              </span>
              <span className="reel-tile-body">
                <span className="reel-tile-meta">{item.meta}</span>
                <span className="reel-tile-title">{item.title}</span>
                <span className="reel-tile-blurb">{item.blurb}</span>
                {item.href ? (
                  <span className="reel-tile-link">
                    Follow along <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
                  </span>
                ) : null}
              </span>
            </>
          );

          return item.href ? (
            <a key={item.slug} className="reel-tile" href={item.href} target="_blank" rel="noreferrer">
              {body}
            </a>
          ) : (
            <article key={item.slug} className="reel-tile">
              {body}
            </article>
          );
        })}
      </div>
    </div>
  );
}
