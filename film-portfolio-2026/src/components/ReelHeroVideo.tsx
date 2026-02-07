"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type ReelHeroVideoProps = {
  videoSrc: string;
  videoHref: string;
  title?: string;
};

export default function ReelHeroVideo({
  videoSrc,
  videoHref,
  title = "Demo Reel",
}: ReelHeroVideoProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="reel-hero" id="home">
      <div className="reel-stage reel-stage--video">
        <iframe
          className={`reel-iframe${isLoaded ? " is-loaded" : ""}`}
          src={videoSrc}
          allow="autoplay"
          allowFullScreen
          title={title}
          onLoad={() => setIsLoaded(true)}
        />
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
