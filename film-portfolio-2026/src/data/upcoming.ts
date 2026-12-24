/**
 * "In rotation" rail on the home page: the tools and series running right now.
 * Plain local data on purpose: edit this list when a new piece starts.
 *
 * Posters are 9:16 crops of anything under /public; `object-fit: cover` does
 * the framing, so wide images work too.
 */

export type UpcomingItem = {
  slug: string;
  title: string;
  /** Short status pill, e.g. "Posting daily". Keep it honest: no invented dates. */
  status: string;
  /** Where it will land: brand, platform or format. */
  meta: string;
  blurb: string;
  poster: string;
  /** Optional link for more context (a live page, a channel). */
  href?: string;
};

export const upcoming: UpcomingItem[] = [
  {
    slug: "occult",
    title: "Occult",
    status: "In pre-alpha",
    meta: "JKR Studio · PC game",
    blurb: "A 1950s detective horror game. The town and police work are playable; the story comes next.",
    poster: "/work/occult-cover-noir.webp",
    href: "https://jkr-studio-webpage.vercel.app/occult",
  },
  {
    slug: "jkr-gta-vi-clips",
    title: "GTA VI Clip Series",
    status: "Posting daily",
    meta: "JKR · Instagram Reels",
    blurb: "Vertical GTA VI breakdown clips, cut, captioned and scheduled four a day.",
    poster: "/work/jkr-reel-hook.webp",
    href: "https://www.youtube.com/@JKR-Film",
  },
  {
    slug: "reels-studio-next",
    title: "Reels Studio",
    status: "In daily use",
    meta: "Desktop app · Reels + Shorts",
    blurb: "21 templates, local AI caption cards and scheduled publishing to Instagram and YouTube.",
    poster: "/work/k2-reel-tips.webp",
  },
  {
    slug: "k2-press-desktop",
    title: "Post Studio",
    status: "Live",
    meta: "K2 Press · Carousels + posts",
    blurb: "The post and carousel engine behind every K2 and JKR feed post.",
    poster: "/work/k2press-01_title.webp",
  },
  {
    slug: "k2-cut",
    title: "K2 Cut",
    status: "In daily use",
    meta: "Talking-head edits · 9:16",
    blurb: "Silences and filler words cut, captions burned in, finished in Resolve.",
    poster: "/work/k2-cut.webp",
  },
  {
    slug: "brand-concepts-vol-2",
    title: "Brand Concepts, Vol. 2",
    status: "Published",
    meta: "Packaging · OOH · Editorial",
    blurb: "A second round of unofficial spec campaigns for brands I admire.",
    poster: "/work/spotify-wrapped-ads.webp",
  },
  {
    slug: "k2-linker",
    title: "K2 Link Hub",
    status: "Live",
    meta: "K2 Digital Media · Web",
    blurb: "One link for every K2 service, social and contact route.",
    poster: "/work/k2-reel-end.webp",
    href: "https://www.k2digitalmedia.ca/links",
  },
];
