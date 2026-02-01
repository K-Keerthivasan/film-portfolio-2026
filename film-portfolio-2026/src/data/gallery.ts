export type GalleryItem = {
  title: string;
  type: string;
  year?: string;
  caption: string;
  category:
    | "My Films"
    | "Previsualization Projects"
    | "Simple VFX and Editing Projects"
    | "Older Projects"
    | "Reels"
    | "Photography"
    | "Other Creative Content";
  hue: string;
  url?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    title: "The Fold VFX",
    type: "VFX Project",
    caption: "VFX project with After Effects, Nuke, and Resolve.",
    category: "My Films",
    hue: "#8b3a3a",
  },
  {
    title: "48 Hour Film Challenge",
    type: "Short Film",
    caption: "A 3-minute short film created in 48 hours from idea to final edit.",
    category: "My Films",
    hue: "#a74848",
  },
  {
    title: "VFX Scene",
    type: "One-Minute VFX Scene",
    caption: "Chroma keying + CGI created in Unreal Engine.",
    category: "My Films",
    hue: "#7a2f2f",
  },
  {
    title: "Blender Animation Short",
    type: "Animation",
    caption: "Original animation short created in Blender.",
    category: "My Films",
    hue: "#9b3f3f",
  },
  {
    title: "Steel Titans | Unreal Engine Animated Short",
    type: "Animated Short",
    caption: "Animated short film produced entirely within Unreal Engine.",
    category: "My Films",
    hue: "#6d2a2a",
  },
  {
    title: "Interrogation",
    type: "VFX Short Film",
    caption: "Character in CGI environment using Unreal Engine, Nuke, and Resolve.",
    category: "My Films",
    hue: "#8a3434",
  },
  {
    title: "Nizhal Thriller Shortfilm 2024",
    type: "Short Film",
    caption: "Key roles in production and editing for final visual and narrative.",
    category: "My Films",
    hue: "#a15353",
  },
  {
    title: "Previz For VFX Scene",
    type: "Previsualization",
    caption: "Shot blocking and camera planning in Unreal Engine.",
    category: "Previsualization Projects",
    hue: "#7c2f2f",
  },
  {
    title: "Previz in Blender",
    type: "Previsualization",
    caption: "First previsualization project completed in Blender.",
    category: "Previsualization Projects",
    hue: "#8a3838",
  },
  {
    title: "Anesthesia Trailer Project",
    type: "Trailer",
    caption: "Edited trailer with VFX paint-outs and tracking shots.",
    category: "Simple VFX and Editing Projects",
    hue: "#6b2626",
  },
  {
    title: "Commercial AD Project",
    type: "Commercial",
    caption: "Cleanup of VFX shots with paint-outs for a polished final look.",
    category: "Simple VFX and Editing Projects",
    hue: "#7f3434",
  },
  {
    title: "Croma Key Project",
    type: "Nuke Tracking Test",
    caption: "Technical tracking shot test in Nuke.",
    category: "Simple VFX and Editing Projects",
    hue: "#912f2f",
  },
  {
    title: "3D Camera Tracking in Blender",
    type: "Camera Tracking",
    caption: "Dedicated camera tracking shot project.",
    category: "Simple VFX and Editing Projects",
    hue: "#7a2a2a",
  },
  {
    title: "Death Bridge - Horror Short Stories",
    type: "Short Story",
    caption: "Passenger | பயனி | Tamil Horror Story | Devils Game E 03.",
    category: "Older Projects",
    hue: "#5e1f1f",
  },
  {
    title: "Highway - Horror Short Stories",
    type: "Short Story",
    caption: "Highway | நெடுஞ்சாலை | Tamil Horror Story | Devils Game E 02.",
    category: "Older Projects",
    hue: "#6a2323",
  },
  {
    title: "Passenger - Horror Short Stories",
    type: "Short Story",
    caption: "Part of the horror short story collection.",
    category: "Older Projects",
    hue: "#772929",
  },
  {
    title: "Social Reels Highlights",
    type: "Reels",
    caption: "Short-form edits built for hooks, pacing, and retention.",
    category: "Reels",
    hue: "#8e3a3a",
  },
  {
    title: "City Portrait Series",
    type: "Photography",
    caption: "Low-light portraits and cinematic street frames.",
    category: "Photography",
    hue: "#7b2e2e",
  },
  {
    title: "Experimental Visuals",
    type: "Creative",
    caption: "Mixed-media explorations, motion tests, and stylized edits.",
    category: "Other Creative Content",
    hue: "#6f2626",
  },
];
