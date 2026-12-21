import { createClient } from "@supabase/supabase-js";
import type { MediaItem, Project, ProjectCategory } from "@/data/projects";

/**
 * K2 Digital Media's project library (the `our-works` table on K2's Supabase).
 *
 * Read-only: this site never writes to K2's table. Rows are mapped onto this
 * site's Project shape and merged into the gallery, so anything added on
 * k2digitalmedia.ca shows up here on the next revalidation.
 *
 * Env: K2_SUPABASE_URL and K2_SUPABASE_ANON_KEY (server-only). Without them
 * this returns an empty list and the site renders as before.
 */

const K2_SITE = "https://www.k2digitalmedia.ca";

type OurWorksRow = {
  id: number;
  title: string | null;
  description: string | null;
  content: string | null;
  category: string | null;
  route: string | null;
  thumbnailURL: string | null;
  videoURL: string | null;
  demo_link: string | null;
};

/**
 * K2 routes this site already shows under its own slug (the films, the K2
 * Press app), plus K2's automation rows, which belong on the dev portfolio.
 */
const ALREADY_HERE = new Set([
  "interrogation-scene",
  "steel-titans",
  "the-fold",
  "nizhal",
  "anesthesia",
  "commercial-edit",
  "48-hour-film-challenge",
  "k2-press",
  "resume-studio",
  "job-scraper-collector",
  "n8n-automation-master",
]);

function categoryFor(raw: string): ProjectCategory | null {
  const value = raw.trim().toLowerCase();
  if (value === "graphic-design" || value === "graphics design") return "Graphic Design & Branding";
  if (value === "web-design" || value === "web-design-template") return "Web Design";
  if (value === "video-production") return "Content & Editing";
  return null;
}

/** K2 copy uses em dashes and HTML; this site uses neither. */
function clean(text: string | null | undefined): string {
  return (text ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s*[\u2014\u2013]\s*/g, ": ")
    .replace(/\s+/g, " ")
    .trim();
}

/** "Title – Tagline" becomes title "Title", subtitle "Tagline". */
function splitTitle(raw: string): { title: string; subtitle: string | null } {
  const [title, ...rest] = raw.split(/\s+[\u2014\u2013-]\s+/);
  return { title: title.trim(), subtitle: rest.length ? rest.join(", ").trim() : null };
}

function toProject(row: OurWorksRow, index: number): Project | null {
  const route = row.route?.trim();
  if (!route || ALREADY_HERE.has(route)) return null;
  const category = categoryFor(row.category ?? "");
  if (!category) return null;

  const { title, subtitle } = splitTitle(clean(row.title?.replace(/\s+[\u2014\u2013]\s+/, " - ")) || "Untitled");
  const description = clean(row.content);
  const thumb = row.thumbnailURL?.trim() || null;
  const isTemplate = row.category?.trim() === "web-design-template";

  const media: MediaItem[] = [];
  if (row.videoURL?.trim()) media.push({ kind: "video", url: row.videoURL.trim(), thumb, caption: title });
  if (thumb) media.push({ kind: "image", url: thumb, caption: `${title}${subtitle ? `: ${subtitle}` : ""}` });
  // K2 write-ups embed extra pages and mockups as <img> tags; show them as a carousel.
  const embedded = Array.from((row.content ?? "").matchAll(/<img[^>]+src=["']([^"']+)["']/gi), (m) => m[1]);
  embedded
    .filter((src) => src !== thumb)
    .forEach((src, i) => media.push({ kind: "image", url: src, caption: `${title}, image ${i + 2}` }));

  const live = row.demo_link?.trim() || null;
  return {
    slug: `k2-${route}`,
    title,
    subtitle: subtitle ?? (isTemplate ? "K2 website template" : "K2 Digital Media"),
    category,
    disciplines: category === "Web Design" ? ["Web Design", "Next.js"] : ["Graphic Design"],
    summary: clean(row.description) || null,
    description: description ? description.slice(0, 900) : null,
    role: "Designer and developer, K2 Digital Media",
    client: "K2 Digital Media",
    year: null,
    status: "Live",
    href: live ?? (category === "Web Design" ? `${K2_SITE}/work/${route}` : null),
    coverUrl: thumb,
    media,
    accent: "#00b4c8",
    stack: isTemplate ? ["Next.js", "Template"] : [],
    highlights: [],
    metrics: [],
    featured: false,
    // After this site's own projects, in K2's order.
    sortOrder: 500 + index,
  };
}

export async function getK2Works(): Promise<Project[]> {
  const url = process.env.K2_SUPABASE_URL;
  const key = process.env.K2_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  try {
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await client
      .from("our-works")
      .select("id,title,description,content,category,route,thumbnailURL,videoURL,demo_link")
      .order("id", { ascending: true });
    if (error || !data) {
      if (error) console.warn("[k2Works] skipped:", error.message);
      return [];
    }
    return (data as OurWorksRow[])
      .map((row, index) => toProject(row, index))
      .filter((project): project is Project => project !== null);
  } catch (error) {
    console.warn("[k2Works] skipped:", (error as Error).message);
    return [];
  }
}
