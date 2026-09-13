/**
 * Seed content for the Supabase `projects` / `managed_pages` tables.
 *
 * `projects` is the whole body of work — it drives the Gallery (which is the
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
  "Photography",
] as const;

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

export const projectSeed: Project[] = [
  // --- Automation tools ------------------------------------------------
  {
    slug: "resume-studio",
    title: "Resume Studio",
    subtitle: "Automated resume + application content engine",
    category: "Social Media Automation",
    disciplines: ["Automation", "Content Systems", "Product"],
    summary:
      "A studio tool that turns one profile into tailored resumes, cover letters, and outreach posts, so applying stops being copy-paste work.",
    description:
      "Resume Studio takes a single structured profile and generates role-specific resumes, cover letters, and the social posts that go with a job hunt. Templates, tone, and keyword targeting are all driven from one place, so an application set that used to take an evening ships in minutes.",
    role: "Design, build, and content systems",
    client: "K2 Digital Media",
    year: "2025 - Present",
    status: "In Development",
    href: null,
    coverUrl: null,
    media: [],
    accent: "#d84a4a",
    stack: ["n8n", "GPT-assisted scripting", "Next.js", "Supabase"],
    highlights: [
      "One structured profile fans out into resumes, letters, and posts.",
      "Keyword targeting tuned per role instead of per document.",
      "Template system keeps tone and branding consistent across outputs.",
    ],
    metrics: [
      { label: "Turnaround", value: "Minutes, not evenings" },
      { label: "Outputs", value: "Resume + letter + post" },
    ],
    featured: true,
    sortOrder: 10,
  },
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
    coverUrl: null,
    media: [],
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
    coverUrl: null,
    media: [],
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
    coverUrl: null,
    media: [],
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

  // --- Films, VFX, real-time -------------------------------------------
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
      "A shot-driven VFX piece built through the full comp chain — After Effects for motion, Nuke for the heavier integration work, Resolve for the finish.",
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
      "Everything from concept to delivery in two days: script, shoot, edit, sound, and grade. The constraint is the point — it forces decisions that would otherwise take a week.",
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
      "A self-contained animated short built in Blender — modelling through to lighting and render, with the edit finished in post.",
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
      video("https://www.youtube.com/watch?v=0UxmMgb5JFs", "Previz for VFX scene — Unreal Engine"),
      video("https://www.youtube.com/watch?v=0YhnmqhebjY", "First previz project — Blender"),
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
      "A trailer cut for pace, with the VFX work sitting underneath it — tracked inserts, object replacement, and cleanup passes that keep the grade clean.",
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
      video("https://www.youtube.com/watch?v=mMN9-IlE1b4", "E03 — Death Bridge / பயனி"),
      video("https://www.youtube.com/watch?v=R1Fep0fVkak", "E02 — Highway / நெடுஞ்சாலை"),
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
      "Stills shot between projects — low-light portraiture and street frames graded with the same palette as the film work.",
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
