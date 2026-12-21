import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Read-only Supabase client for rendering site content.
 *
 * Returns null when the env vars are absent so the site still builds and runs
 * from the local seed in `src/data/projects.ts`, so the portfolio should never
 * go blank because a key is missing.
 */
export function getSupabase(): SupabaseClient | null {
  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const isSupabaseConfigured = Boolean(url && anonKey);
