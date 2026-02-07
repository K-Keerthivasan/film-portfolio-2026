"use client";
import { useMemo, useState } from "react";
import ScrollAnimator from "@/components/ScrollAnimator";
import { galleryItems } from "@/data/gallery";
import { resume } from "@/data/resume";
import { ArrowUpRight, Film, Layers, Sparkles, Wand2 } from "lucide-react";

export default function GalleryPage() {
  const [activeItem, setActiveItem] = useState<
    (typeof galleryItems)[number] | null
  >(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const getYouTubeId = (url?: string) => {
    if (!url) return null;
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtu.be")) {
        const id = parsed.pathname.replace("/", "");
        return id || null;
      }
      if (parsed.hostname.includes("youtube.com")) {
        if (parsed.pathname.startsWith("/embed/")) {
          return parsed.pathname.split("/embed/")[1] || null;
        }
        if (parsed.pathname.startsWith("/shorts/")) {
          return parsed.pathname.split("/shorts/")[1] || null;
        }
        return parsed.searchParams.get("v");
      }
      return null;
    } catch {
      return null;
    }
  };

  const getEmbedUrl = (url?: string, opts?: { autoplay?: boolean; muted?: boolean }) => {
    if (!url) return null;
    const id = getYouTubeId(url);
    if (!id) return null;
    const params = new URLSearchParams();
    params.set("playsinline", "1");
    params.set("rel", "0");
    params.set("modestbranding", "1");
    if (opts?.autoplay) params.set("autoplay", "1");
    if (opts?.muted) params.set("mute", "1");
    if (opts?.autoplay) {
      params.set("loop", "1");
      params.set("playlist", id);
      params.set("controls", "0");
    }
    return `https://www.youtube.com/embed/${id}?${params.toString()}`;
  };

  const getThumbnailUrl = (url?: string) => {
    const id = getYouTubeId(url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  };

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
            All entries below are YouTube videos. Links will be updated soon --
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
                          disabled={!item.url}
                        >
                          <div
                            className="gallery-preview"
                            style={{ backgroundColor: item.hue }}
                          >
                            {item.url ? (
                              <>
                                <img
                                  className="gallery-thumb"
                                  src={getThumbnailUrl(item.url) ?? undefined}
                                  alt={`${item.title} preview`}
                                  loading="lazy"
                                />
                                <iframe
                                  className="gallery-hover"
                                  src={
                                    getEmbedUrl(item.url, {
                                      autoplay: true,
                                      muted: true,
                                    }) ?? undefined
                                  }
                                  title={`${item.title} preview`}
                                  allow="autoplay; encrypted-media; picture-in-picture"
                                  aria-hidden="true"
                                  tabIndex={-1}
                                />
                              </>
                            ) : (
                              <span>{item.type}</span>
                            )}
                          </div>
                          <div className="gallery-body">
                            <div className="gallery-meta">
                              <span>{item.year ?? "YouTube"}</span>
                              <span>{item.type}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.caption}</p>
                            <span className="gallery-placeholder">
                              {item.url ? "Click to play" : "Link coming soon"}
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
                  disabled={!item.url}
                >
                  <div
                    className="gallery-preview"
                    style={{ backgroundColor: item.hue }}
                  >
                    {item.url ? (
                      <>
                        <img
                          className="gallery-thumb"
                          src={getThumbnailUrl(item.url) ?? undefined}
                          alt={`${item.title} preview`}
                          loading="lazy"
                        />
                        <iframe
                          className="gallery-hover"
                          src={
                            getEmbedUrl(item.url, {
                              autoplay: true,
                              muted: true,
                            }) ?? undefined
                          }
                          title={`${item.title} preview`}
                          allow="autoplay; encrypted-media; picture-in-picture"
                          aria-hidden="true"
                          tabIndex={-1}
                        />
                      </>
                    ) : (
                      <span>{item.type}</span>
                    )}
                  </div>
                  <div className="gallery-body">
                    <div className="gallery-meta">
                      <span>{item.year ?? "YouTube"}</span>
                      <span>{item.type}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.caption}</p>
                    <span className="gallery-placeholder">
                      {item.url ? "Click to play" : "Link coming soon"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="section-block animate-in">
          <div className="section-heading split">
            <div>
              <h2 className="section-title">K2 Digital Media</h2>
            </div>
            <p className="section-note">
              Check out my main company website for the latest work, services,
              and updates.
            </p>
          </div>
          <div className="cta-card">
            <div>
              <p className="cta-title">Explore the full studio portfolio.</p>
              <p className="cta-note">
                Campaigns, reels, and production services built for brands and
                creators.
              </p>
            </div>
            <a
              className="button primary"
              href={resume.links.website}
              target="_blank"
              rel="noreferrer"
            >
              Check out my main company website
              <ArrowUpRight className="icon icon-sm" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </ScrollAnimator>

      {activeItem ? (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveItem(null)}
        >
          <button
            type="button"
            className="gallery-modal-close"
            onClick={() => setActiveItem(null)}
            aria-label="Close video"
          >
            Close
          </button>
          <div
            className="gallery-modal-frame"
            onClick={(event) => event.stopPropagation()}
          >
            {activeItem.url && getEmbedUrl(activeItem.url) ? (
              <iframe
                src={getEmbedUrl(activeItem.url) ?? undefined}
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

