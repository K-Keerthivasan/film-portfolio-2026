"use client";

import { useMemo, useState } from "react";
import ScrollAnimator from "@/components/ScrollAnimator";
import { galleryItems } from "@/data/gallery";
import { Film, Layers, Sparkles, Wand2 } from "lucide-react";

export default function GalleryPage() {
  const [activeItem, setActiveItem] = useState<
    (typeof galleryItems)[number] | null
  >(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = [
    "All",
    "My Films",
    "Reels",
    "Previsualization Projects",
    "Simple VFX and Editing Projects",
    "Photography",
    "Other Creative Content",
    "Older Projects",
  ];

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="page">
      <ScrollAnimator>
        <main className="gallery">
        <section className="section-block animate-in">
          <p className="eyebrow">Gallery</p>
          <h1 className="page-title">Films, previz, and VFX studies.</h1>
          <p className="page-summary">
            All entries below are YouTube videos. Links will be updated soon —
            placeholders are shown for now.
          </p>
          <div className="filter-row">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${
                  activeFilter === category ? "active" : ""
                }`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="section-block animate-in">
          {activeFilter === "All" ? (
            categories
              .filter((category) => category !== "All")
              .map((category) => (
                <div key={category} className="gallery-section">
                  <div className="gallery-section-title">
                    {category === "My Films" ? (
                      <Film className="icon icon-sm" aria-hidden="true" />
                    ) : category === "Reels" ? (
                      <Sparkles className="icon icon-sm" aria-hidden="true" />
                    ) : category === "Previsualization Projects" ? (
                      <Wand2 className="icon icon-sm" aria-hidden="true" />
                    ) : category === "Simple VFX and Editing Projects" ? (
                      <Layers className="icon icon-sm" aria-hidden="true" />
                    ) : category === "Photography" ? (
                      <Sparkles className="icon icon-sm" aria-hidden="true" />
                    ) : category === "Other Creative Content" ? (
                      <Layers className="icon icon-sm" aria-hidden="true" />
                    ) : (
                      <Sparkles className="icon icon-sm" aria-hidden="true" />
                    )}
                    <span>{category}</span>
                  </div>
                  <div className="gallery-grid">
                    {galleryItems
                      .filter((item) => item.category === category)
                      .map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          className="gallery-card"
                          onClick={() => setActiveItem(item)}
                        >
                          <div
                            className="gallery-preview"
                            style={{ backgroundColor: item.hue }}
                          >
                            <span>{item.type}</span>
                          </div>
                          <div className="gallery-body">
                            <div className="gallery-meta">
                              <span>{item.year ?? "YouTube"}</span>
                              <span>{item.type}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.caption}</p>
                            <span className="gallery-placeholder">
                              Click to play (placeholder until links are added)
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              ))
          ) : (
            <div className="gallery-grid">
              {filteredItems.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  className="gallery-card"
                  onClick={() => setActiveItem(item)}
                >
                  <div
                    className="gallery-preview"
                    style={{ backgroundColor: item.hue }}
                  >
                    <span>{item.type}</span>
                  </div>
                  <div className="gallery-body">
                    <div className="gallery-meta">
                      <span>{item.year ?? "YouTube"}</span>
                      <span>{item.type}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.caption}</p>
                    <span className="gallery-placeholder">
                      Click to play (placeholder until links are added)
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </ScrollAnimator>

      {activeItem ? (
        <div className="gallery-modal" role="dialog" aria-modal="true">
          <button
            type="button"
            className="gallery-modal-close"
            onClick={() => setActiveItem(null)}
            aria-label="Close video"
          >
            Close
          </button>
          <div className="gallery-modal-frame">
            {activeItem.url ? (
              <iframe
                src={activeItem.url}
                title={activeItem.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="gallery-modal-placeholder">
                Video link coming soon.
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
