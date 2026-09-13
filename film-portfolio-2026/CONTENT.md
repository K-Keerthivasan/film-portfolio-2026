# Editing site content

The **Gallery is the project section**. Every project is a media showcase — one
video plays as a single reel, several become a carousel in the lightbox.

Content lives in **Supabase**, so you can change what the site says (and which
videos it shows) without touching code or redeploying. Pages revalidate every 5
minutes. `/projects` redirects to `/gallery`.

## One-time setup

1. Supabase dashboard → your project → **SQL Editor**.
2. Paste `supabase/migrations/0001_content_schema.sql` and run it. Creates the
   `projects` and `managed_pages` tables, row-level security (world reads
   published rows, only the service role writes), and `updated_at` triggers.
3. Then:

   ```bash
   npm run seed:projects
   ```

   Upserts everything from `src/data/projects.ts`. Safe to re-run — rows match
   on `slug`, so existing ones update rather than duplicate.

## Adding media to a project

The `media` column is a JSON array. Order is the carousel order.

```json
[
  { "kind": "video", "url": "https://www.youtube.com/watch?v=XXXX", "caption": "Shot 1" },
  { "kind": "video", "url": "https://vimeo.com/123456789",          "caption": "Shot 2" },
  { "kind": "image", "url": "/images/work/frame-01.jpg",            "caption": "Still" }
]
```

- `kind` — `video` or `image`.
- `url` — a YouTube or Vimeo link (watch, short, or embed form all work), or a
  path under `public/` for images.
- `thumb` — optional poster override. YouTube posters and image posters are
  derived automatically; **Vimeo needs an explicit `thumb`** because its poster
  isn't guessable from the URL.
- `caption` — shown under the title in the lightbox, per item.

**One item** → single showcase. **Several** → arrows, dots, a counter, and
left/right arrow keys, with a "N items" badge on the card.
**Empty array** → the card shows a placeholder frame and reads "Details"; the
lightbox still opens with the write-up.

The card poster is `media[0]`, or `cover_url` if you set one.

## `projects` columns

| Column | Notes |
| --- | --- |
| `slug` | Unique id. Don't change it after seeding or you'll create a duplicate. |
| `category` | Filter buttons: `Social Media Automation`, `Social Media Management`, `Content & Editing`, `VFX & Post`, `Game & Real-Time`, `Photography`. |
| `status` | `Live`, `Ongoing`, `In Development`, `Archived`. Drives the coloured pill on the card. |
| `media` | See above. |
| `featured` | `true` puts it in the "Selected work" row on the home page. |
| `sort_order` | Lower first. |
| `href` | Optional external link — becomes a "Visit" button in the lightbox. |
| `metrics` | `[{"label": "Cadence", "value": "Weekly"}]`. |
| `stack`, `highlights`, `disciplines` | Postgres text arrays. |
| `published` | `false` hides it without deleting. |

## `managed_pages`

The social accounts in the "Pages I run" sections: `slug`, `name`, `platform`,
`handle`, `url`, `focus`, `services` (text array), `since`, `sort_order`,
`published`.

## Still to fill in

- **Resume Studio**, **Post Studio**, **K2 Digital Media**, **JKR**,
  **Instagram Reels Ad System**, **YouTube Growth Kit**, **Photography** have
  empty `media`. Add screen recordings, Reels, or stills and they become real
  showcases instead of placeholder cards.
- **K2 Digital Media** `managed_pages.handle` is a placeholder
  (`@k2digitalmedia`) — set the real Instagram handle.

## Fallback behaviour

If Supabase is unreachable, the env vars are missing, or the tables are empty,
the site renders from `src/data/projects.ts`. It never shows an empty page, and
`npm run build` works without credentials.

## Environment

`.env` (gitignored):

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...   # browser-safe, read-only via RLS
SUPABASE_SERVICE_ROLE_KEY=...       # server-only, used by the seed script
```

The service role key bypasses row-level security. Keep it out of the browser and
out of git.
