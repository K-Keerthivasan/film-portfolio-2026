"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
};

export default function Section({ id, title, subtitle, children }: SectionProps) {
  const headingId = title ? `${id}-title` : undefined;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="section"
      aria-labelledby={headingId}
    >
      <div className="section-inner">
        {title ? (
          <div className="section-heading">
            <h2 id={headingId} className="section-title">
              {title}
            </h2>
            {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
