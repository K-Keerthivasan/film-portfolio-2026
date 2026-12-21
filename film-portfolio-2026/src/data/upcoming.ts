/**
 * "Coming soon" rail on the home page: work that is in the edit, in
 * development or about to launch. Plain local data on purpose: edit this list
 * when something ships (move it into `projects.ts`) or a new piece starts.
 *
 * Posters are 9:16 crops of anything under /public; `object-fit: cover` does
 * the framing, so wide images work too.
 */

export type UpcomingItem = {
  slug: string;
  title: string;
  /** Short status pill, e.g. "In the edit". Keep it honest: no invented dates. */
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
    slug: "jkr-gta-vi-clips",
    title: "GTA VI Clip Series",
    status: "In the edit",
    meta: "JKR · Instagram Reels",
    blurb: "The next batch of vertical GTA VI breakdown clips, cut, captioned and scheduled four a day.",
    poster: "/work/jkr-reel-hook.webp",
    href: "https://www.youtube.com/@JKR-Film",
  },
  {
    slug: "reels-studio-next",
    title: "Reels Studio, next release",
    status: "In development",
    meta: "Desktop app · Reels + Shorts",
    blurb: "More templates, faster caption cards and one-click publishing to every vertical platform.",
    poster: "/work/k2-reel-tips.webp",
  },
  {
    slug: "k2-press-desktop",
    title: "Post Studio for desktop",
    status: "In development",
    meta: "K2 Press · Carousels + posts",
    blurb: "The post and carousel engine behind K2 and JKR, rebuilt as a desktop design tool.",
    poster: "/work/k2press-01_title.webp",
  },
  {
    slug: "brand-concepts-vol-2",
    title: "Brand Concepts, Vol. 2",
    status: "Designing",
    meta: "Packaging · OOH · Editorial",
    blurb: "A second round of unofficial spec campaigns for brands I admire.",
    poster: "/work/spotify-wrapped-ads.webp",
  },
  {
    slug: "k2-linker",
    title: "K2 Link Hub",
    status: "Just launched",
    meta: "K2 Digital Media · Web",
    blurb: "One link for every K2 service, social and contact route.",
    poster: "/work/k2-reel-end.webp",
    href: "https://kkvasan.ca/k2",
  },
];
