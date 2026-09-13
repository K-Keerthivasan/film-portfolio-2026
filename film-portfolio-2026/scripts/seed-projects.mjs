/**
 * Push src/data/projects.ts into Supabase.
 *
 *   npm run seed:projects
 *
 * Upserts on `slug`, so it is safe to re-run: existing rows are updated in
 * place and new ones are inserted. Requires SUPABASE_SERVICE_ROLE_KEY because
 * RLS blocks anonymous writes.
 */

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

// Minimal .env loader so the script runs without extra dependencies.
for (const file of [".env.local", ".env"]) {
  try {
    const text = readFileSync(resolve(root, file), "utf8");
    for (const line of text.split("\n")) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key]) continue;
      process.env[key] = rawValue.replace(/^["']|["']$/g, "").trim();
    }
  } catch {
    // file absent — fine, fall through to real env vars
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
      "Add them to .env.local (or .env) before seeding."
  );
  process.exit(1);
}

// Read the seed straight out of the TypeScript module. Node strips the types.
const { projectSeed, managedPageSeed } = await import(
  new URL("../src/data/projects.ts", import.meta.url).href
);

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const projectRows = projectSeed.map((project) => ({
  slug: project.slug,
  title: project.title,
  subtitle: project.subtitle,
  category: project.category,
  disciplines: project.disciplines,
  summary: project.summary,
  description: project.description,
  role: project.role,
  client: project.client,
  year: project.year,
  status: project.status,
  href: project.href,
  cover_url: project.coverUrl,
  media: project.media,
  accent: project.accent,
  stack: project.stack,
  highlights: project.highlights,
  metrics: project.metrics,
  featured: project.featured,
  sort_order: project.sortOrder,
  published: true,
}));

const managedPageRows = managedPageSeed.map((page) => ({
  slug: page.slug,
  name: page.name,
  platform: page.platform,
  handle: page.handle,
  url: page.url,
  focus: page.focus,
  description: page.description,
  services: page.services,
  metrics: page.metrics,
  accent: page.accent,
  since: page.since,
  sort_order: page.sortOrder,
  published: true,
}));

const MISSING_TABLE_HINT =
  "The tables do not exist yet. Open Supabase Dashboard -> SQL Editor and run\n" +
  "supabase/migrations/0001_content_schema.sql once, then re-run this command.";

function explain(error, status) {
  // A write against a missing table comes back as a bare 404 with an empty
  // error body, so the status is the only signal we get.
  if (error?.code === "42P01" || status === 404) {
    const detail = error?.message ? `${error.message}\n\n` : "";
    return `${detail}${MISSING_TABLE_HINT}`;
  }
  return (
    error?.message ||
    error?.details ||
    error?.hint ||
    `HTTP ${status} — ${JSON.stringify(error)}`
  );
}

async function seed(table, rows) {
  const { error, status } = await supabase
    .from(table)
    .upsert(rows, { onConflict: "slug" });

  if (error) {
    throw new Error(`Failed seeding "${table}":\n${explain(error, status)}`);
  }

  console.log(`  ${table}: ${rows.length} rows upserted`);
}

console.log(`Seeding ${new URL(url).hostname}`);
try {
  await seed("projects", projectRows);
  await seed("managed_pages", managedPageRows);
  console.log("Done.");
} catch (error) {
  console.error(`\n${error.message}`);
  process.exitCode = 1;
}
