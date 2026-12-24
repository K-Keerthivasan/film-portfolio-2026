/**
 * Seed content for the Supabase `projects` / `managed_pages` tables.
 *
 * `projects` is the whole body of work. It drives the Gallery (which is the
 * project section) and the featured row on the home page. Each project carries
 * a `media` array: one entry renders as a single showcase, several render as a
 * carousel in the lightbox.
 *
 * This file is what `npm run seed:projects` pushes up, and the fallback the
 * site renders from when Supabase is unreachable. Edit rows in Supabase for
 * day-to-day changes; edit here when you want it baked into the repo too.
 */

export const PROJECT_CATEGORIES = [
  "Social Media Automation",
  "Social Media Management",
  "Content & Editing",
  "VFX & Post",
  "Game & Real-Time",
  "Graphic Design & Branding",
  "Photography",
] as const;

/** The category the /design panel shows (and the gallery leaves out). */
export const DESIGN_CATEGORY: ProjectCategory = "Graphic Design & Branding";

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectMetric = {
  label: string;
  value: string;
};

export type MediaItem = {
  kind: "video" | "image";
  /** YouTube/Vimeo watch URL, or a path under /public for images. */
  url: string;
  /** Poster override. Derived automatically for YouTube and images. */
  thumb?: string | null;
  caption?: string | null;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string | null;
  category: ProjectCategory;
  disciplines: string[];
  summary: string | null;
  description: string | null;
  role: string | null;
  client: string | null;
  year: string | null;
  status: "Live" | "Ongoing" | "In Development" | "Archived";
  href: string | null;
  coverUrl: string | null;
  media: MediaItem[];
  accent: string;
  stack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  featured: boolean;
  sortOrder: number;
};

export type ManagedPage = {
  slug: string;
  name: string;
  platform: string;
  handle: string | null;
  url: string | null;
  focus: string | null;
  description: string | null;
  services: string[];
  metrics: ProjectMetric[];
  accent: string;
  since: string | null;
  sortOrder: number;
};

const video = (url: string, caption?: string): MediaItem => ({
  kind: "video",
  url,
  thumb: null,
  caption: caption ?? null,
});

const image = (url: string, caption: string): MediaItem => ({
  kind: "image",
  url,
  thumb: null,
  caption,
});

export const projectSeed: Project[] = [
  // --- Automation tools ------------------------------------------------
  {
    slug: "post-studio",
    title: "Post Studio",
    subtitle: "Social publishing and scheduling automation",
    category: "Social Media Automation",
    disciplines: ["Automation", "Social Strategy", "Content Systems"],
    summary:
      "A posting pipeline that takes finished cuts, writes the captions and hashtags around them, and pushes them out on a calendar that actually holds.",
    description:
      "Post Studio is the other half of the content workflow: once an edit is locked, it handles captions, hashtag sets, platform-specific crops, and the publishing calendar. It keeps a multi-page posting schedule consistent without a human babysitting every upload.",
    role: "Design, build, and workflow automation",
    client: "K2 Digital Media",
    year: "2025 - Present",
    status: "In Development",
    href: null,
    coverUrl: "/work/k2press-01_title.webp",
    media: [
      image("/work/k2press-01_title.webp", "K2 Press carousel, slide 1: the hook slide rendered straight from a topic brief"),
      image("/work/k2press-02_content.webp", "K2 Press carousel, slide 2: content slide with the brand grid and safe margins"),
      image("/work/k2press-03_content.webp", "K2 Press carousel, slide 3: second content slide from the same template"),
      image("/work/k2press-04_outro.webp", "K2 Press carousel, slide 4: follow / save outro"),
      image("/work/k2press-jkr_title.webp", "The same engine re-skinned for JKR: title card"),
      image("/work/k2press-jkr_content.webp", "JKR content slide from the shared template set"),
      image("/work/k2press-jkr_outro.webp", "JKR outro slide"),
    ],
    accent: "#e0603f",
    stack: ["n8n", "Meta Graph API", "GPT-assisted scripting", "Supabase"],
    highlights: [
      "Caption and hashtag generation tuned per page voice.",
      "Platform-fit crops and formats generated from one master export.",
      "Calendar-driven publishing across multiple managed pages.",
    ],
    metrics: [
      { label: "Pages driven", value: "Multi-account" },
      { label: "Cadence", value: "Calendar-locked" },
    ],
    featured: true,
    sortOrder: 20,
  },

  // --- Social media management ----------------------------------------
  {
    slug: "k2-digital-media",
    title: "K2 Digital Media",
    subtitle: "Studio brand - social management and ad content",
    category: "Social Media Management",
    disciplines: ["Social Strategy", "Editing", "Design", "Paid Media"],
    summary:
      "My own studio page: end-to-end social management, Reels-first ad creative, and the delivery workflow behind client campaigns.",
    description:
      "K2 Digital Media is the studio I run and the page I manage most closely. Content planning, filming, short-form edits, ad creatives for Reels and Stories, thumbnails and posters, and the client revision and delivery loop all ship through it.",
    role: "Founder, editor, and social media manager",
    client: "K2 Digital Media",
    year: "2021 - Present",
    status: "Ongoing",
    href: "https://k2digitalmedia.ca/",
    coverUrl: "/work/k2-post-title.webp",
    media: [
      image("/work/k2-variations.webp", "K2 post system: six layouts across the Navy, Teal and Light colourways"),
      image("/work/k2-reels.webp", "K2 Reels kit: hook, caption, tips, quote, before/after and news-brief layouts in 9:16 with safe zones"),
      image("/work/k2-platforms.webp", "K2 on other platforms: YouTube thumbnail, LinkedIn banner, Pinterest pin, avatars and story highlights"),
      image("/work/k2-post-title.webp", "K2 title post (4:5)"),
      image("/work/k2-post-offer.webp", "K2 offer post in the Teal colourway"),
      image("/work/k2-reel-hook.webp", "K2 Reel hook card"),
      image("/work/k2-yt-thumb.webp", "K2 YouTube thumbnail template"),
      image("/work/ui-k2-home-desktop.webp", "k2digitalmedia.ca: the studio website I designed and built (desktop)"),
    ],
    accent: "#c83c56",
    stack: [
      "Premiere Pro",
      "DaVinci Resolve",
      "After Effects",
      "Meta Ads",
      "Photoshop",
    ],
    highlights: [
      "Full social calendar: planning, posting, scheduling, and captions.",
      "Reels, Stories, and paid-format ad creative built for hooks.",
      "Thumbnails, posters, and brand assets in Photoshop and Illustrator.",
    ],
    metrics: [
      { label: "Running since", value: "2021" },
      { label: "Scope", value: "Strategy to delivery" },
    ],
    featured: true,
    sortOrder: 30,
  },
  {
    slug: "jkr",
    title: "JKR",
    subtitle: "Film page - content management and channel growth",
    category: "Social Media Management",
    disciplines: ["Social Strategy", "Editing", "Content Systems"],
    summary:
      "A film-focused page I manage: content calendar, short-form cutdowns, and the long-form-to-Shorts repurposing loop.",
    description:
      "JKR is a film page I handle as social media manager. Planning what goes out, cutting long-form into Shorts and Reels, writing the posts around them, and reading the analytics to decide what the next batch looks like.",
    role: "Social media manager and editor",
    client: "JKR",
    year: "2023 - Present",
    status: "Ongoing",
    href: "https://www.youtube.com/@JKR-Film",
    coverUrl: "/work/jkr-post-title.webp",
    media: [
      image("/work/jkr-variations.webp", "JKR post system: six layouts across the Black, Red and White colourways"),
      image("/work/jkr-reels.webp", "JKR Reels kit: hook, gameplay caption, top 3, quote, side-by-side and end card"),
      image("/work/jkr-platforms.webp", "JKR thumbnails, banners, avatars and highlight covers"),
      image("/work/jkr-post-breaking.webp", "JKR breaking-news post in the Red colourway"),
      image("/work/jkr-reel-hook.webp", "JKR Reel hook card"),
      image("/work/jkr-yt-thumb.webp", "JKR YouTube thumbnail template"),
    ],
    accent: "#a8354f",
    stack: ["Premiere Pro", "YouTube Studio", "Photoshop", "Canva"],
    highlights: [
      "Content calendar planning and scheduled publishing.",
      "Long-form cut down into Shorts and Reels for reach.",
      "Thumbnail and title testing against CTR and watch time.",
    ],
    metrics: [
      { label: "Format", value: "Long-form + Shorts" },
      { label: "Cadence", value: "Calendar-managed" },
    ],
    featured: true,
    sortOrder: 40,
  },

  // --- Graphic design & branding ---------------------------------------
  {
    slug: "reels-studio",
    title: "Reels Studio",
    subtitle: "My Reels and Shorts app, already in daily use",
    category: "Social Media Automation",
    disciplines: ["Automation", "Editing", "Product", "Design"],
    summary:
      "My own short-form app, live and working: it turns long footage into finished Reels and Shorts with 21 brand templates, local AI caption cards and scheduled publishing to Instagram and YouTube.",
    description:
      "Reels Studio is the app the K2 and JKR vertical content actually ships through today. It started as a tool with seven reel layouts and grew into a native desktop editor on a Rust NLE core (the Shorts Factory engine), with a real timeline, colour, keyframes, scopes and export. The template library covers hooks, captions, tips, quotes, splits and end cards in each brand's colours; local AI drafts the caption cards, and finished cuts publish straight to Instagram Reels and YouTube Shorts on a schedule.",
    role: "Product design, UI, build and the template system",
    client: "K2 Digital Media / JKR",
    year: "2025 - Present",
    status: "Live",
    href: null,
    coverUrl: "/work/filmcraft-hero.webp",
    media: [
      image("/work/filmcraft-hero.webp", "Editor workspace: effect controls, program monitor, colour panel and multi-track timeline"),
      image("/work/k2-reels.webp", "The reel templates in the K2 brand"),
      image("/work/jkr-reels.webp", "The same templates re-skinned for JKR"),
      image("/work/filmcraft-timeline.webp", "Timeline with titles, B-roll, picture and audio tracks"),
      image("/work/filmcraft-color.webp", "Colour page with the grading controls"),
      image("/work/filmcraft-scopes.webp", "Scopes for exposure and colour checks"),
      image("/work/filmcraft-keyframes.webp", "Keyframe editing"),
      image("/work/filmcraft-effects.webp", "Effects browser"),
      image("/work/filmcraft-export.webp", "Export presets for Reels, Shorts and long-form"),
    ],
    accent: "#00b4c8",
    stack: ["Rust", "Electron (v1)", "Local LLM", "FFmpeg", "Meta Graph API", "YouTube Data API"],
    highlights: [
      "Working today: K2 and JKR Reels are cut, captioned and scheduled through it.",
      "21 reel templates with brand colourways and 9:16 safe zones built in.",
      "Local AI drafts hook and caption cards, so nothing leaves the machine.",
    ],
    metrics: [
      { label: "Status", value: "Live, in daily use" },
      { label: "Templates", value: "21 reel layouts" },
    ],
    featured: true,
    sortOrder: 10,
  },
  {
    slug: "k2-cut",
    title: "K2 Cut",
    subtitle: "Auto-tightens talking-head video",
    category: "Social Media Automation",
    disciplines: ["Editing", "Automation", "Captions"],
    summary:
      "My tool for talking-head edits: it cuts silences and filler words, burns in styled captions and reframes to 9:16, then hands the cut to DaVinci Resolve for finishing.",
    description:
      "K2 Cut does the first pass of a talking-head edit for me. It transcribes the footage locally with faster-whisper, finds safe silence and filler cuts (um, uh, like, you know), lets me review every cut, then renders a tight MP4 with styled captions and optional 9:16 or 1:1 reframes. An FCPXML export opens the same cut in DaVinci Resolve for grading and finishing. It also carries K2 Reels, the template-driven reel generator with JKR and K2 Digital Media branding.",
    role: "Design and build",
    client: "K2 Digital Media / JKR",
    year: "2025 - Present",
    status: "Live",
    href: null,
    coverUrl: "/work/k2-cut.webp",
    media: [image("/work/k2-cut.webp", "K2 Cut running: transcript, filler cuts and captioned 9:16 export")],
    accent: "#ff4632",
    stack: ["Python", "faster-whisper", "FFmpeg", "Docker", "DaVinci Resolve"],
    highlights: [
      "Silences and filler words removed automatically, with a review step before export.",
      "Styled captions burned in, with 9:16 and 1:1 reframes for Reels and Shorts.",
      "FCPXML hand-off so the cut finishes in DaVinci Resolve.",
    ],
    metrics: [
      { label: "Status", value: "Live, in use" },
      { label: "Output", value: "MP4 + FCPXML" },
    ],
    featured: false,
    sortOrder: 15,
  },
  {
    slug: "brand-system",
    title: "K2 x JKR Brand System",
    subtitle: "One design system, two brands, every social format",
    category: "Graphic Design & Branding",
    disciplines: ["Brand Identity", "Graphic Design", "Design Systems", "Social Templates"],
    summary:
      "I audited the colour and type drift across both brands' templates, rebuilt them as one token system, and designed post, reel and platform kits in three colourways each.",
    description:
      "Over time the K2 and JKR templates drifted: four blues, three reds and mixed fonts. I rebuilt them as one system: shared Roboto and Roboto Mono type, a locked palette per brand (K2 navy and teal, JKR black and red), and three colourways each. From that I designed six post layouts, a Reels kit with 250 px top and 300 px bottom safe zones, and thumbnails, banners, pins, avatars and highlight covers.",
    role: "Brand and graphic designer",
    client: "K2 Digital Media / JKR",
    year: "2026",
    status: "Live",
    href: null,
    coverUrl: "/work/brand-system.webp",
    media: [
      image("/work/brand-system.webp", "Brand system v2: tokens, type scale, colourways and safe zones for both brands"),
      image("/work/k2-variations.webp", "K2: six post layouts x three colourways"),
      image("/work/jkr-variations.webp", "JKR: six post layouts x three colourways"),
      image("/work/k2-reels.webp", "K2 Reels kit"),
      image("/work/jkr-reels.webp", "JKR Reels kit"),
      image("/work/k2-platforms.webp", "K2 platform kit"),
      image("/work/jkr-platforms.webp", "JKR platform kit"),
    ],
    accent: "#ed1c24",
    stack: ["Photoshop", "Illustrator", "HTML/CSS templates", "Design tokens"],
    highlights: [
      "Fixed colour and font drift with one token set per brand.",
      "Three colourways per brand, so the feed stays varied but on-brand.",
      "Every layout ships as a reusable template the automation tools render.",
    ],
    metrics: [
      { label: "Layouts", value: "18 post + 24 reel" },
      { label: "Brands", value: "2, one system" },
    ],
    featured: true,
    sortOrder: 45,
  },
  {
    slug: "brand-concepts",
    title: "Brand Concept Series",
    subtitle: "Unofficial campaigns, packaging and editorial for brands I admire",
    category: "Graphic Design & Branding",
    disciplines: ["Graphic Design", "Packaging", "Editorial", "Advertising"],
    summary:
      "Self-initiated spec work: packaging, out-of-home, social ads, editorial covers and stationery, each built around one idea for a well-known brand.",
    description:
      "A practice series where I pick a brand and a format and design a campaign piece as if it were a brief: a Penguin Classics cover, a WIRED issue, LaCroix cans, a Nike billboard, Spotify Wrapped story ads, Starbucks holiday cups, a Duolingo bus-shelter poster and a Patagonia stationery set. These are concepts only and are not affiliated with or endorsed by any of these brands.",
    role: "Concept, art direction and design",
    client: "Self-initiated (concept work)",
    year: "2026",
    status: "Live",
    href: null,
    coverUrl: "/work/nike-billboard.webp",
    media: [
      image("/work/nike-billboard.webp", "Nike concept: 'Run the city' billboard on a city building at dusk"),
      image("/work/spotify-wrapped-ads.webp", "Spotify concept: Wrapped Instagram story ads"),
      image("/work/penguin-frankenstein.webp", "Penguin Classics concept: Frankenstein cover redesign"),
      image("/work/wired-cover.webp", "WIRED concept: 'The machines are dreaming' cover"),
      image("/work/lacroix-cans.webp", "LaCroix concept: summer can range"),
      image("/work/starbucks-holiday-cups.webp", "Starbucks concept: holiday cup set"),
      image("/work/duolingo-bus-shelter.webp", "Duolingo concept: bus-shelter poster"),
      image("/work/patagonia-stationery.webp", "Patagonia concept: stationery and identity set"),
    ],
    accent: "#ff5a1f",
    stack: ["Illustrator", "Photoshop", "HTML/CSS mockups"],
    highlights: [
      "Eight brands, eight formats: packaging, OOH, social, editorial and stationery.",
      "Each piece starts from one line of strategy, not just a style.",
      "Unofficial concept work, not affiliated with the brands shown.",
    ],
    metrics: [
      { label: "Concepts", value: "8 brands" },
      { label: "Formats", value: "Print, OOH, social" },
    ],
    featured: false,
    sortOrder: 46,
  },
  {
    slug: "vfx-scene",
    title: "VFX Scene",
    subtitle: "One-minute VFX scene",
    category: "VFX & Post",
    disciplines: ["VFX", "Compositing", "Real-Time 3D"],
    summary: "Chroma keying and CGI environment built in Unreal Engine.",
    description:
      "A one-minute scene cut around a keyed performance dropped into a CG environment built in Unreal. Keying, tracking, and grade handled in post so the plate and the build read as one space.",
    role: "VFX artist and compositor",
    client: "Personal",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=IoN8aWVxVVQ")],
    accent: "#7a2f2f",
    stack: ["Unreal Engine", "After Effects", "DaVinci Resolve"],
    highlights: [
      "Chroma key pulled and cleaned for a full-frame CG background.",
      "CG environment lit to match the plate.",
    ],
    metrics: [],
    featured: true,
    sortOrder: 50,
  },
  {
    slug: "the-fold-vfx",
    title: "The Fold",
    subtitle: "VFX project",
    category: "VFX & Post",
    disciplines: ["VFX", "Compositing"],
    summary: "VFX project comped across After Effects, Nuke, and Resolve.",
    description:
      "A shot-driven VFX piece built through the full comp chain: After Effects for motion, Nuke for the heavier integration work, Resolve for the finish.",
    role: "VFX artist and compositor",
    client: "Personal",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=DJ9xowlGMK0")],
    accent: "#8b3a3a",
    stack: ["After Effects", "Nuke", "DaVinci Resolve"],
    highlights: ["Multi-app comp pipeline across AE, Nuke, and Resolve."],
    metrics: [],
    featured: false,
    sortOrder: 60,
  },
  {
    slug: "interrogation",
    title: "Interrogation",
    subtitle: "VFX short film",
    category: "VFX & Post",
    disciplines: ["VFX", "Compositing", "Real-Time 3D"],
    summary:
      "Live-action character placed into a CG environment using Unreal, Nuke, and Resolve.",
    description:
      "A short built on the hardest version of the problem: a performer on set, an environment that only exists in-engine, and a comp that has to make the two share light and space.",
    role: "VFX artist and compositor",
    client: "Personal",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=GsivDpLPc-A")],
    accent: "#8a3434",
    stack: ["Unreal Engine", "Nuke", "DaVinci Resolve"],
    highlights: ["Character integration into a fully CG set."],
    metrics: [],
    featured: false,
    sortOrder: 70,
  },
  {
    slug: "48-hour-film-challenge",
    title: "48 Hour Film Challenge",
    subtitle: "Three-minute short, idea to final edit in 48 hours",
    category: "Content & Editing",
    disciplines: ["Directing", "Editing", "Production"],
    summary:
      "A three-minute short film written, shot, and cut inside a 48-hour window.",
    description:
      "Everything from concept to delivery in two days: script, shoot, edit, sound, and grade. The constraint is the point: it forces decisions that would otherwise take a week.",
    role: "Director and editor",
    client: "Fanshawe College",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=ZYs5JT-uagw")],
    accent: "#a74848",
    stack: ["Premiere Pro", "DaVinci Resolve"],
    highlights: ["Full production cycle delivered in 48 hours."],
    metrics: [{ label: "Turnaround", value: "48 hours" }],
    featured: false,
    sortOrder: 80,
  },
  {
    slug: "nizhal",
    title: "Nizhal",
    subtitle: "Thriller short film, 2024",
    category: "Content & Editing",
    disciplines: ["Editing", "Production"],
    summary:
      "Key production and editing roles shaping the final visual and narrative.",
    description:
      "A thriller short where I worked across production and the edit, shaping pacing and structure through to the final cut.",
    role: "Production and editor",
    client: "Independent",
    year: "2024",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=Wx6iJbvV-K4")],
    accent: "#a15353",
    stack: ["Premiere Pro", "DaVinci Resolve"],
    highlights: ["Production and post roles across the full short."],
    metrics: [],
    featured: false,
    sortOrder: 90,
  },
  {
    slug: "occult",
    title: "Occult",
    subtitle: "1950s detective horror game, in development at JKR Studio",
    category: "Game & Real-Time",
    disciplines: ["Game Design", "Game Art", "Real-Time 3D", "Art Direction"],
    summary:
      "A detective horror game set in Shadowridge, a 1950s mountain town in Alberta. You play a rookie officer looking for the father who never came home.",
    description:
      "Occult is an open-town police game built in Unreal Engine. You walk or drive around Shadowridge, answer radio calls and work cases where the culprit changes each time. It's in pre-alpha: the town, patrol calls and investigations are playable, while interiors and the main story are still being made.",
    role: "Creator and game developer",
    client: "JKR Studio",
    year: "2026",
    status: "In Development",
    href: "https://jkr-studio-webpage.vercel.app/occult",
    coverUrl: "/work/occult-cover-detective.webp",
    media: [
      image("/work/occult-cover-detective.webp", "Occult key art, detective cover"),
      image("/work/occult-cover-town.webp", "Occult key art, the town of Shadowridge"),
      image("/work/occult-cover-noir.webp", "Occult key art, noir cover"),
      image("/work/occult-day-street.webp", "Shadowridge by day, from the pre-alpha"),
      image("/work/occult-day-sidewalk.webp", "On foot downtown, from the pre-alpha"),
      image("/work/occult-day-patrol.webp", "On patrol, from the pre-alpha"),
    ],
    accent: "#b5562f",
    stack: ["Unreal Engine", "Blender"],
    highlights: [
      "Thirty kinds of radio call, most with more than one version of what happened.",
      "Six kinds of case with three suspects each, and a culprit that changes.",
      "A town of about 5,000 residents with weather, night and day.",
    ],
    metrics: [],
    featured: true,
    sortOrder: 95,
  },
  {
    slug: "steel-titans",
    title: "Steel Titans",
    subtitle: "Animated short produced entirely in Unreal Engine",
    category: "Game & Real-Time",
    disciplines: ["Game Art", "Real-Time 3D", "Previz", "VFX"],
    summary:
      "A real-time animated short built end to end in Unreal Engine - layout, lighting, sequencing, and render.",
    description:
      "A game-engine film: assets staged in Unreal, cameras and blocking cut in Sequencer, lighting and materials handled in-engine, rendered real-time instead of through an offline farm.",
    role: "Real-time artist and director",
    client: "Personal",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=2oJxUBg8oSM")],
    accent: "#6d2a2a",
    stack: ["Unreal Engine", "Blender", "DaVinci Resolve"],
    highlights: [
      "Scene layout, lighting, and materials authored in-engine.",
      "Camera work and edit cut in Sequencer.",
    ],
    metrics: [],
    featured: true,
    sortOrder: 100,
  },
  {
    slug: "blender-animation-short",
    title: "Blender Animation Short",
    subtitle: "Original animated short",
    category: "Game & Real-Time",
    disciplines: ["3D", "Animation", "Game Art"],
    summary: "An original animation short modelled, rigged, and rendered in Blender.",
    description:
      "A self-contained animated short built in Blender, from modelling through to lighting and render, with the edit finished in post.",
    role: "3D artist and animator",
    client: "Personal",
    year: "2024",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=M2lGOFYM3qA")],
    accent: "#9b3f3f",
    stack: ["Blender", "DaVinci Resolve"],
    highlights: ["Full 3D pipeline in Blender from model to render."],
    metrics: [],
    featured: false,
    sortOrder: 110,
  },
  {
    slug: "previz",
    title: "Previsualization",
    subtitle: "Shot blocking and camera planning in-engine",
    category: "Game & Real-Time",
    disciplines: ["Previz", "Real-Time 3D", "Game Art"],
    summary:
      "Previz built in Unreal Engine and Blender so the shoot day already knows its shot list.",
    description:
      "Blocking, camera moves, and lens choices worked out in-engine before anyone picks up a camera. Cheap to iterate, and it turns a vague sequence into a shot list the crew and the comp artist both agree on.",
    role: "Previz artist",
    client: "Fanshawe College / personal",
    year: "2024 - 2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [
      video("https://www.youtube.com/watch?v=0UxmMgb5JFs", "Previz for VFX scene, Unreal Engine"),
      video("https://www.youtube.com/watch?v=0YhnmqhebjY", "First previz project, Blender"),
    ],
    accent: "#7c2f2f",
    stack: ["Unreal Engine", "Blender"],
    highlights: [
      "Camera and lens planning locked before the shoot.",
      "Blocking that survives into the final comp.",
    ],
    metrics: [],
    featured: false,
    sortOrder: 120,
  },

  // --- Commercial + editing --------------------------------------------
  {
    slug: "anesthesia-trailer",
    title: "Anesthesia Trailer",
    subtitle: "Trailer edit with VFX paint-outs and tracking",
    category: "VFX & Post",
    disciplines: ["Editing", "VFX", "Compositing"],
    summary: "Edited trailer with motion tracking, object replacement, and paint-outs.",
    description:
      "A trailer cut for pace, with the VFX work sitting underneath it: tracked inserts, object replacement, and cleanup passes that keep the grade clean.",
    role: "Editor and VFX artist",
    client: "Fanshawe College",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=0sY4CewmS3g")],
    accent: "#6b2626",
    stack: ["Premiere Pro", "After Effects", "Nuke"],
    highlights: ["Motion tracking and object replacement across the cut."],
    metrics: [],
    featured: false,
    sortOrder: 130,
  },
  {
    slug: "commercial-ad-project",
    title: "Commercial Ad Project",
    subtitle: "Cleanup and paint-outs for a polished final look",
    category: "VFX & Post",
    disciplines: ["VFX", "Compositing", "Editing"],
    summary: "VFX cleanup with roto and paint-outs for a commercial-grade finish.",
    description:
      "Commercial sample built around invisible work: roto, removals, and paint-outs that leave the frame looking like nothing was ever there.",
    role: "VFX artist",
    client: "Fanshawe College",
    year: "2025",
    status: "Live",
    href: null,
    coverUrl: null,
    media: [video("https://www.youtube.com/watch?v=gX0AFe4dniE")],
    accent: "#7f3434",
    stack: ["After Effects", "Nuke", "DaVinci Resolve"],
    highlights: ["Roto and object removal on a commercial plate."],
    metrics: [],
    featured: false,
    sortOrder: 140,
  },
  {
    slug: "instagram-reels-ad-system",
    title: "Instagram Reels Ad System",
    subtitle: "Repeatable short-form ad pipeline",
    category: "Content & Editing",
    disciplines: ["Editing", "Social Strategy", "Paid Media"],
    summary:
      "A short-form ad pipeline with consistent branding, tested hooks, and platform-first pacing.",
    description:
      "A system rather than a one-off: hook patterns that get reused, a branding pass identical across a campaign, and pacing tuned to how Reels are actually watched.",
    role: "Editor and creative lead",
    client: "K2 Digital Media",
    year: "2021 - Present",
    status: "Ongoing",
    href: "https://k2digitalmedia.ca/",
    coverUrl: null,
    media: [],
    accent: "#d84a4a",
    stack: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Meta Ads"],
    highlights: [
      "Hook-first structure tested across campaigns.",
      "Locked brand system so every cut reads as one family.",
    ],
    metrics: [],
    featured: false,
    sortOrder: 150,
  },

  // --- Archive ----------------------------------------------------------
  {
    slug: "devils-game-horror-stories",
    title: "Devils Game",
    subtitle: "Tamil horror short story series",
    category: "Content & Editing",
    disciplines: ["Editing", "Sound", "Content Systems"],
    summary:
      "An episodic Tamil horror story series cut for atmosphere and sound-led pacing.",
    description:
      "A narrated horror series where the edit and sound design carry the tension. Episodes written, cut, and published on a recurring schedule.",
    role: "Editor and creator",
    client: "ClubJunk",
    year: "2020 - 2022",
    status: "Archived",
    href: null,
    coverUrl: null,
    media: [
      video("https://www.youtube.com/watch?v=mMN9-IlE1b4", "E03: Death Bridge / பயனி"),
      video("https://www.youtube.com/watch?v=R1Fep0fVkak", "E02: Highway / நெடுஞ்சாலை"),
    ],
    accent: "#5e1f1f",
    stack: ["Premiere Pro", "Adobe Audition", "Photoshop"],
    highlights: [
      "Episodic series delivered on a recurring schedule.",
      "Sound-led edit built for atmosphere.",
    ],
    metrics: [{ label: "Format", value: "Episodic series" }],
    featured: false,
    sortOrder: 160,
  },
  {
    slug: "youtube-growth-kit",
    title: "YouTube Growth Kit",
    subtitle: "Retention edits, thumbnails, analytics loop",
    category: "Content & Editing",
    disciplines: ["Editing", "Social Strategy", "Design"],
    summary:
      "Retention-focused long-form edits, branded thumbnails, and an analytics loop that decides what gets made next.",
    description:
      "Built while running ClubJunk: concepts through to publish, edits paced for watch time, thumbnails designed as a set, and YouTube Studio analytics feeding the next round of decisions.",
    role: "Creator and editor",
    client: "ClubJunk",
    year: "2020 - 2022",
    status: "Archived",
    href: null,
    coverUrl: null,
    media: [],
    accent: "#9b3f3f",
    stack: ["Premiere Pro", "Photoshop", "YouTube Studio"],
    highlights: [
      "End-to-end production from concept to publish.",
      "CTR, watch time, and retention driving the next batch.",
    ],
    metrics: [],
    featured: false,
    sortOrder: 170,
  },

  // --- Photography ------------------------------------------------------
  {
    slug: "photography",
    title: "Photography",
    subtitle: "Low-light portraits and cinematic street frames",
    category: "Photography",
    disciplines: ["Photography", "Colour"],
    summary: "Portrait and street work shot on the Alpha 7 and FX3.",
    description:
      "Stills shot between projects: low-light portraiture and street frames graded with the same palette as the film work.",
    role: "Photographer",
    client: "Personal",
    year: "2023 - Present",
    status: "Ongoing",
    href: null,
    coverUrl: null,
    media: [],
    accent: "#7b2e2e",
    stack: ["Sony Alpha 7", "Sony FX3", "Photoshop", "DaVinci Resolve"],
    highlights: ["Low-light portraits.", "Cinematic street frames."],
    metrics: [],
    featured: false,
    sortOrder: 180,
  },
];

export const managedPageSeed: ManagedPage[] = [
  {
    slug: "k2-digital-media-page",
    name: "K2 Digital Media",
    platform: "Instagram + Web",
    handle: "@k2digitalmedia",
    url: "https://k2digitalmedia.ca/",
    focus: "Studio brand, ad creative, client campaigns",
    description:
      "My own studio page. Full social management - calendar, Reels-first creative, paid formats, and the client delivery loop behind it.",
    services: [
      "Content calendar",
      "Reels + Stories creative",
      "Paid ad formats",
      "Thumbnails and posters",
      "Client delivery",
    ],
    metrics: [{ label: "Managing since", value: "2021" }],
    accent: "#c83c56",
    since: "2021",
    sortOrder: 10,
  },
  {
    slug: "jkr-page",
    name: "JKR",
    platform: "YouTube",
    handle: "@JKR-Film",
    url: "https://www.youtube.com/@JKR-Film",
    focus: "Film content, channel growth, Shorts repurposing",
    description:
      "A film page I manage end to end: planning, cutdowns into Shorts and Reels, posting, and reading analytics to shape the next batch.",
    services: [
      "Content planning",
      "Long-form to Shorts",
      "Thumbnail + title testing",
      "Publishing schedule",
      "Analytics reporting",
    ],
    metrics: [{ label: "Managing since", value: "2023" }],
    accent: "#a8354f",
    since: "2023",
    sortOrder: 20,
  },
];
