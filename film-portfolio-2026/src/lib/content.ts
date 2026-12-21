import { getSupabase } from "@/lib/supabase";
import { getK2Works } from "@/lib/k2Works";
import {
  managedPageSeed,
  projectSeed,
  type ManagedPage,
  type MediaItem,
  type Project,
  type ProjectCategory,
  type ProjectMetric,
} from "@/data/projects";

/**
 * Content reads for the site.
 *
 * Supabase is the source of truth. Every read falls back to the local seed so a
 * missing key, a cold project, or a network blip degrades to the committed
 * content instead of an empty page.
 */

type ProjectRow = {
  slug: string;
  title: string;
  subtitle: string | null;
  category: string;
  disciplines: string[] | null;
  summary: string | null;
  description: string | null;
  role: string | null;
  client: string | null;
  year: string | null;
  status: string | null;
  href: string | null;
  cover_url: string | null;
  media: MediaItem[] | null;
  accent: string | null;
  stack: string[] | null;
  highlights: string[] | null;
  metrics: ProjectMetric[] | null;
  featured: boolean | null;
  sort_order: number | null;
};

type ManagedPageRow = {
  slug: string;
  name: string;
  platform: string;
  handle: string | null;
  url: string | null;
  focus: string | null;
  description: string | null;
  services: string[] | null;
  metrics: ProjectMetric[] | null;
  accent: string | null;
  since: string | null;
  sort_order: number | null;
};

function toProject(row: ProjectRow): Project {
  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category as ProjectCategory,
    disciplines: row.disciplines ?? [],
    summary: row.summary,
    description: row.description,
    role: row.role,
    client: row.client,
    year: row.year,
    status: (row.status as Project["status"]) ?? "Live",
    href: row.href,
    coverUrl: row.cover_url,
    media: row.media ?? [],
    accent: row.accent ?? "#d84a4a",
    stack: row.stack ?? [],
    highlights: row.highlights ?? [],
    metrics: row.metrics ?? [],
    featured: row.featured ?? false,
    sortOrder: row.sort_order ?? 100,
  };
}

function toManagedPage(row: ManagedPageRow): ManagedPage {
  return {
    slug: row.slug,
    name: row.name,
    platform: row.platform,
    handle: row.handle,
    url: row.url,
    focus: row.focus,
    description: row.description,
    services: row.services ?? [],
    metrics: row.metrics ?? [],
    accent: row.accent ?? "#d84a4a",
    since: row.since,
    sortOrder: row.sort_order ?? 100,
  };
}

const bySortOrder = <T extends { sortOrder: number }>(a: T, b: T) =>
  a.sortOrder - b.sortOrder;

/** This site's own projects plus K2 Digital Media's library, without duplicates. */
export async function getProjects(): Promise<Project[]> {
  const [own, k2] = await Promise.all([getOwnProjects(), getK2Works()]);
  const slugs = new Set(own.map((project) => project.slug));
  return [...own, ...k2.filter((project) => !slugs.has(project.slug))];
}

async function getOwnProjects(): Promise<Project[]> {
  const supabase = getSupabase();
  if (!supabase) return [...projectSeed].sort(bySortOrder);

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error || !data?.length) {
    if (error) {
      console.warn("[content] projects fell back to seed:", error.message);
    }
    return [...projectSeed].sort(bySortOrder);
  }

  return (data as ProjectRow[]).map(toProject);
}

export async function getFeaturedProjects(limit = 4): Promise<Project[]> {
  const projects = await getProjects();
  const featured = projects.filter((project) => project.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getManagedPages(): Promise<ManagedPage[]> {
  const supabase = getSupabase();
  if (!supabase) return [...managedPageSeed].sort(bySortOrder);

  const { data, error } = await supabase
    .from("managed_pages")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error || !data?.length) {
    if (error) {
      console.warn("[content] managed_pages fell back to seed:", error.message);
    }
    return [...managedPageSeed].sort(bySortOrder);
  }

  return (data as ManagedPageRow[]).map(toManagedPage);
}
