/**
 * Push src/data/projects.ts into Supabase.
 *
 *   npm run seed:projects
 *   npm run seed:projects -- --only post-studio,shorts-factory
 *
 * --only is the safe mode for a live site: it backs the whole `projects` table
 * up to backups/ first, then touches just the named slugs. Rows that already
 * exist only get their `media` and `cover_url` refreshed, so copy edits made in
 * the Supabase dashboard survive; slugs that are new are inserted in full.
 *
 * Upserts on `slug`, so it is safe to re-run: existing rows are updated in
 * place and new ones are inserted. Requires SUPABASE_SERVICE_ROLE_KEY because
 * RLS blocks anonymous writes.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

const onlyIndex = process.argv.indexOf("--only");
const only =
  onlyIndex === -1
    ? null
    : new Set((process.argv[onlyIndex + 1] ?? "").split(",").filter(Boolean));

async function seedOnly(slugs) {
  // 1. Back up every row before writing anything.
  const { data: current, error } = await supabase.from("projects").select("*");
  if (error) throw new Error(`Backup read failed:
${explain(error)}`);
  mkdirSync(resolve(root, "backups"), { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = resolve(root, "backups", `projects-${stamp}.json`);
  writeFileSync(file, JSON.stringify(current, null, 2));
  console.log(`  backup: ${current.length} rows -> backups/projects-${stamp}.json`);

  // 2. Write only the named slugs.
  const existing = new Set(current.map((row) => row.slug));
  for (const row of projectRows.filter((r) => slugs.has(r.slug))) {
    const query = existing.has(row.slug)
      ? supabase
          .from("projects")
          .update({ media: row.media, cover_url: row.cover_url })
          .eq("slug", row.slug)
      : supabase.from("projects").insert(row);
    const { error: writeError, status } = await query;
    if (writeError) throw new Error(`${row.slug}: ${explain(writeError, status)}`);
    console.log(`  ${row.slug}: ${existing.has(row.slug) ? "media updated" : "inserted"}`);
  }
  const unknown = [...slugs].filter((slug) => !projectRows.some((r) => r.slug === slug));
  if (unknown.length) console.warn(`  not in seed, skipped: ${unknown.join(", ")}`);
}

console.log(`Seeding ${new URL(url).hostname}`);
if (only) {
  try {
    await seedOnly(only);
    console.log("Done.");
  } catch (error) {
    console.error(`
${error.message}`);
    process.exitCode = 1;
  }
  process.exit();
}
try {
  await seed("projects", projectRows);
  await seed("managed_pages", managedPageRows);
  console.log("Done.");
} catch (error) {
  console.error(`\n${error.message}`);
  process.exitCode = 1;
}
