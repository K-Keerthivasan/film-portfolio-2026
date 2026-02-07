"use client";

import type { ReactNode } from "react";
import { useState } from "react";

type ProjectorHeroProps = {
  videoSrc: string;
  videoTitle: string;
  children: ReactNode;
};

export default function ProjectorHero({
  videoSrc,
  videoTitle,
  children,
}: ProjectorHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="projector-hero" id="home">
      <div className="projector-screen">
        <iframe
          className={`projector-video${isLoaded ? " fade-in" : ""}`}
          src={videoSrc}
          allow="autoplay"
          allowFullScreen
          title={videoTitle}
          aria-hidden="true"
          tabIndex={-1}
          onLoad={() => setIsLoaded(true)}
        />
      </div>
      <div className="projector-overlay" />
      <div className="projector-flicker" />
      <div className="hero-content-layer">{children}</div>
    </section>
  );
}
