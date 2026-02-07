"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type ReelHeroVideoSectionProps = {
  videoSrc: string;
  videoHref: string;
  title?: string;
};

export default function ReelHeroVideoSection({
  videoSrc,
  videoHref,
  title = "Demo Reel",
}: ReelHeroVideoSectionProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section className="reel-hero" id="home">
      <div className="reel-stage reel-stage--video">
        <iframe
          className={`reel-iframe${isVideoLoaded ? " is-loaded" : ""}`}
          src={videoSrc}
          allow="autoplay; fullscreen; picture-in-picture"
          title={title}
          onLoad={() => setIsVideoLoaded(true)}
        />
        <div className="reel-curtain" aria-hidden="true" />
        <div className="reel-vignette" aria-hidden="true" />
        <div className="projector-flicker" aria-hidden="true" />
        <a
          className="reel-play"
          href={videoHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Open demo reel"
        >
          <Play className="icon icon-lg" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
