/**
 * The five things this studio does. Used for the home page discipline grid and
 * as the filter vocabulary on /projects.
 */

export type Discipline = {
  id: string;
  label: string;
  headline: string;
  description: string;
  /** Maps onto `projects.category` so a card can deep-link into the filter. */
  category: string;
  tools: string[];
  accent: string;
};

export const disciplines: Discipline[] = [
  {
    id: "social",
    label: "Social Media Management",
    headline: "Pages that run on a system, not on vibes.",
    description:
      "Strategy, content calendars, publishing, captions, and the analytics loop that decides what gets made next. I manage pages end to end rather than handing over files and walking away.",
    category: "Social Media Management",
    tools: ["Meta Ads", "YouTube Studio", "Canva", "Photoshop"],
    accent: "#c83c56",
  },
  {
    id: "content",
    label: "Content & Editing",
    headline: "Short-form hooks and long-form story cuts.",
    description:
      "Reels, Shorts, ads, trailers, and YouTube long-form. Retention-first pacing, platform-fit framing, and a brand system that holds across a whole campaign instead of one clip.",
    category: "Content & Editing",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Audition"],
    accent: "#d84a4a",
  },
  {
    id: "vfx",
    label: "VFX & Post",
    headline: "The work you are not supposed to notice.",
    description:
      "Matchmoving, rotoscoping, paint-outs, object replacement, and CG integration that survives a second viewing. Comped in After Effects and Nuke, finished in Resolve.",
    category: "VFX & Post",
    tools: ["Nuke", "After Effects", "DaVinci Resolve", "Blender"],
    accent: "#8b3a3a",
  },
  {
    id: "game",
    label: "Game & Real-Time Art",
    headline: "Unreal and Blender, from previz to playable.",
    description:
      "Scene layout, lighting, materials, and real-time rendering in Unreal Engine. The same toolset that blocks out a level builds previz for a shoot and renders an animated short in-engine.",
    category: "Game & Real-Time",
    tools: ["Unreal Engine", "Blender", "Sequencer"],
    accent: "#6d2a2a",
  },
  {
    id: "automation",
    label: "Content Automation",
    headline: "Tools so the calendar never slips.",
    description:
      "n8n and AI-assisted pipelines that generate captions, cut platform variants, and publish on schedule across multiple pages. Built because doing it by hand does not scale past one account.",
    category: "Social Media Automation",
    tools: ["n8n", "Supabase", "GPT-assisted scripting", "Next.js"],
    accent: "#e0603f",
  },
];
