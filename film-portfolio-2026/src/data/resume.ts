export type ExperienceItem = {
  role: string;
  company: string;
  time: string;
  bullets: string[];
};

export type ProjectItem = {
  name: string;
  year: string;
  description: string;
  tags: string[];
  href: string;
};

export type ResumeData = {
  name: string;
  title: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  links: {
    website: string;
    github: string;
    linkedin: string;
    instagram: string;
    youtube: string;
    vimeo: string;
  };
  highlights: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: {
    primary: string[];
    secondary: string[];
  };
  whatIDo: string[];
};

/**
 * Work enquiries and availability go through the studio, not a personal inbox.
 * Every "Contact" / "Hire" button on the site points here.
 */
export const K2_CONTACT_URL = "https://www.k2digitalmedia.ca/contact";
export const K2_LINKS_URL = "https://www.k2digitalmedia.ca/links";

export const resume: ResumeData = {
  name: "KEERTHIVASAN",
  title: "Social Media Manager, Content Creator, Editor, VFX & Game Artist",
  summary:
    "I run social pages end to end and build everything that goes on them. Content strategy and management, short-form and long-form editing, VFX and compositing, real-time and game art in Unreal and Blender, and the automation tools that keep it all shipping on schedule. One person, the whole pipeline: plan it, shoot it, cut it, comp it, post it.",
  contact: {
    email: "kkvasan99@gmail.com",
    phone: "226-977-6398",
    location: "London, ON",
  },
  links: {
    website: "https://k2digitalmedia.ca/",
    github: "https://k2digitalmedia.ca/",
    linkedin: "https://linkedin.com/in/kkvasan/",
    instagram: "https://www.instagram.com/kkvasan_/",
    youtube: "https://www.youtube.com/@JKR-Film",
    vimeo: "https://vimeo.com/1160570144?share=copy&fl=sv&fe=ci",
  },
  highlights: [
    "Social media management: strategy, calendar, publishing, and reporting.",
    "Short-form and long-form edits for Reels, Shorts, and YouTube.",
    "VFX compositing: tracking, roto, cleanup, and CG integration.",
    "Game and real-time art in Unreal Engine and Blender.",
    "Automation tooling (n8n + AI) for content and publishing pipelines.",
    "Camera proficiency: Sony Alpha 7, Sony FX3, GoPro, iPhone 17.",
    "Equipment: iPhone 17 Pro, DJI gimbal, tripod, DJI Mic Mini, SSDs.",
    "Preferred name: Keerthi.",
  ],
  experience: [
    {
      role: "Video Editor & Social Media Manager (Instagram Ads)",
      company: "K2 DIGITAL MEDIA",
      time: "2021 - Present",
      bullets: [
        "Filmed and edited short-form promo content for Reels and ad campaigns.",
        "Managed Instagram workflows: planning, posting, scheduling, and captions.",
        "Created ad creatives for Reels, Stories, and posts for paid formats.",
        "Designed thumbnails, posters, and social assets in Photoshop and Illustrator.",
        "Coordinated client requirements, revisions, and delivery timelines.",
      ],
    },
    {
      role: "Content Creator",
      company: "YouTube - ClubJunk",
      time: "2020 - 2022",
      bullets: [
        "Developed video concepts and managed end-to-end production.",
        "Edited content for retention with strong pacing and storytelling.",
        "Used YouTube Studio analytics to optimize CTR, watch time, and retention.",
        "Designed thumbnails and channel assets to support branding.",
        "Produced sponsored content with brand-aligned delivery and deadlines.",
        "Maintained a content calendar and repurposed long-form into shorts.",
      ],
    },
    {
      role: "Student Projects",
      company: "Fanshawe College",
      time: "2024 - 2025",
      bullets: [
        "Produced and edited a VFX scene with moving and lock-off shots.",
        "Created a 3-minute film for a 48-hour film challenge.",
        "Built a lock-off VFX short focused on compositing execution.",
        "Edited a trailer with motion tracking and object replacement.",
        "Edited a commercial sample using roto and object removal techniques.",
      ],
    },
  ],
  projects: [
    {
      name: "Instagram Reels Ad System",
      year: "2021 - Present",
      description:
        "Short-form ad pipeline with consistent branding, hooks, and platform-first pacing.",
      tags: ["Premiere Pro", "DaVinci Resolve", "Meta Ads"],
      href: "https://k2digitalmedia.ca/",
    },
    {
      name: "VFX Scene Studies",
      year: "2024 - 2025",
      description:
        "VFX shots with tracking, roto, cleanup, and CG integration.",
      tags: ["After Effects", "Nuke", "Blender"],
      href: "https://k2digitalmedia.ca/",
    },
    {
      name: "YouTube Growth Kit",
      year: "2020 - 2022",
      description:
        "Retention-focused edits, branded thumbnails, and analytics-driven iteration.",
      tags: ["YouTube Studio", "Photoshop"],
      href: "https://k2digitalmedia.ca/",
    },
  ],
  skills: {
    primary: [
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "After Effects",
      "Short-Form Editing",
      "Long-Form Editing",
    ],
    secondary: [
      "Nuke",
      "Blender",
      "Unreal Engine",
      "Photoshop",
      "Illustrator",
      "Canva",
      "Adobe Audition",
      "YouTube Studio Analytics",
      "Meta Ads",
      "Google Ads",
      "n8n",
      "ChatGPT",
      "Gemini",
      "Higgs Field",
      "GPT-assisted scripting",
    ],
  },
  whatIDo: [
    "Social media management + content strategy",
    "Content calendars and publishing workflows",
    "Short-form editing for Reels, Shorts, and ads",
    "Long-form editing for YouTube and story cuts",
    "VFX compositing, tracking, roto, and cleanup",
    "Game and real-time art in Unreal Engine",
    "Motion graphics for titles and transitions",
    "Thumbnail, poster, and social creative design",
    "Automation pipelines for content and posting",
  ],
};
