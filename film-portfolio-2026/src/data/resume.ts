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

export const resume: ResumeData = {
  name: "KEERTHIVASAN",
  title: "Filmmaker & VFX Artist",
  summary:
    "I create Instagram Reels, ad content, and YouTube videos with strong hooks, clean pacing, and platform-fit edits using Premiere Pro, DaVinci Resolve, and After Effects. I am looking for a role where I can keep improving my editing and help a brand grow through consistent, high-quality content.",
  contact: {
    email: "kkvasan99@gmail.com",
    phone: "226-977-6398",
    location: "London, ON",
  },
  links: {
    website: "https://k2digitalmedia.ca/",
    github: "https://k2digitalmedia.ca/",
    linkedin: "https://linkedin.com/in/kkvasan/",
    instagram: "https://instagram.com/kkvasan99",
    youtube: "https://www.youtube.com/@kkvasan",
    vimeo: "https://vimeo.com/1160570144?share=copy&fl=sv&fe=ci",
  },
  highlights: [
    "Short-form and long-form edits for Reels, Shorts, and YouTube.",
    "Platform-focused pacing with strong hooks and retention-first cuts.",
    "Experienced in social campaign planning and delivery workflows.",
    "Preferred name: Keerthi.",
    "Camera proficiency: Sony Alpha 7, Sony FX3, GoPro, iPhone 17.",
    "Equipment: iPhone 17 Pro, DJI gimbal, tripod, DJI Mic Mini, SSDs.",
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
      tags: ["YouTube Studio", "Photoshop", "SEO"],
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
    "Strong hooks and clean pacing",
    "Platform-fit edits for Reels/Shorts/YouTube",
    "Motion graphics for titles and transitions",
    "Thumbnail and social creative design",
  ],
};
