import type { MediaItem } from "@/data/projects";

/**
 * URL helpers for the gallery. Handles YouTube and Vimeo watch/short/embed
 * links plus plain image paths, and derives thumbnails where the platform
 * exposes a predictable one.
 */

export function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "") || null;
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
}

export function getVimeoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("vimeo.com")) return null;
    const id = parsed.pathname.split("/").filter(Boolean)[0];
    return /^\d+$/.test(id ?? "") ? id : null;
  } catch {
    return null;
  }
}

type EmbedOptions = {
  autoplay?: boolean;
  muted?: boolean;
  /** Silent looping preview used for card hover. */
  preview?: boolean;
};

export function getEmbedUrl(url: string, opts: EmbedOptions = {}): string | null {
  const youTubeId = getYouTubeId(url);
  if (youTubeId) {
    const params = new URLSearchParams({
      playsinline: "1",
      rel: "0",
      modestbranding: "1",
    });
    if (opts.autoplay) params.set("autoplay", "1");
    if (opts.muted) params.set("mute", "1");
    if (opts.preview) {
      params.set("loop", "1");
      params.set("playlist", youTubeId);
      params.set("controls", "0");
    }
    return `https://www.youtube.com/embed/${youTubeId}?${params.toString()}`;
  }

  const vimeoId = getVimeoId(url);
  if (vimeoId) {
    const params = new URLSearchParams({ title: "0", byline: "0", portrait: "0" });
    if (opts.autoplay) params.set("autoplay", "1");
    if (opts.muted) params.set("muted", "1");
    if (opts.preview) {
      params.set("background", "1");
      params.set("loop", "1");
      params.set("autopause", "0");
    }
    return `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`;
  }

  return null;
}

/** Poster frame for a media item, or null when we have nothing to show. */
export function getThumbnail(item: MediaItem): string | null {
  if (item.thumb) return item.thumb;
  if (item.kind === "image") return item.url;

  const youTubeId = getYouTubeId(item.url);
  if (youTubeId) return `https://i.ytimg.com/vi/${youTubeId}/hqdefault.jpg`;

  // Vimeo needs an API call for its poster, so rely on an explicit `thumb`.
  return null;
}

export function isPlayable(item: MediaItem): boolean {
  return item.kind === "video" && getEmbedUrl(item.url) !== null;
}
