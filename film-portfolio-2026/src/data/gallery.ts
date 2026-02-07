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
        title: "VFX Scene",
        type: "One-Minute VFX Scene",
        caption: "Chroma keying + CGI created in Unreal Engine.",
        category: "My Films",
        hue: "#7a2f2f",
        url: "https://www.youtube.com/watch?v=IoN8aWVxVVQ&t",
    },
    {
        title: "The Fold VFX",
        type: "VFX Project",
        caption: "VFX project with After Effects, Nuke, and Resolve.",
        category: "My Films",
        hue: "#8b3a3a",
        url: "https://www.youtube.com/watch?v=DJ9xowlGMK0",
    },
    {
        title: "48 Hour Film Challenge",
        type: "Short Film",
        caption: "A 3-minute short film created in 48 hours from idea to final edit.",
        category: "My Films",
        hue: "#a74848",
        url: "https://www.youtube.com/watch?v=ZYs5JT-uagw&t",

    },

    {
        title: "Blender Animation Short",
        type: "Animation",
        caption: "Original animation short created in Blender.",
        category: "My Films",
        hue: "#9b3f3f",
        url: "https://www.youtube.com/watch?v=M2lGOFYM3qA&t",
    },
    {
        title: "Steel Titans | Unreal Engine Animated Short",
        type: "Animated Short",
        caption: "Animated short film produced entirely within Unreal Engine.",
        category: "My Films",
        hue: "#6d2a2a",
        url: "https://www.youtube.com/watch?v=2oJxUBg8oSM&t",
    },
    {
        title: "Interrogation",
        type: "VFX Short Film",
        caption: "Character in CGI environment using Unreal Engine, Nuke, and Resolve.",
        category: "My Films",
        hue: "#8a3434",
        url: "https://www.youtube.com/watch?v=GsivDpLPc-A&t",
    },
    {
        title: "Nizhal Thriller Shortfilm 2024",
        type: "Short Film",
        caption: "Key roles in production and editing for final visual and narrative.",
        category: "My Films",
        hue: "#a15353",
        url: "https://www.youtube.com/watch?v=Wx6iJbvV-K4&t",
    },
    {
        title: "Previz For VFX Scene",
        type: "Previsualization",
        caption: "Shot blocking and camera planning in Unreal Engine.",
        category: "Previsualization Projects",
        hue: "#7c2f2f",
        url: "https://www.youtube.com/watch?v=0UxmMgb5JFs",
    },
    {
        title: "Previz in Blender",
        type: "Previsualization",
        caption: "First previsualization project completed in Blender.",
        category: "Previsualization Projects",
        hue: "#8a3838",
        url: "https://www.youtube.com/watch?v=0YhnmqhebjY",
    },
    {
        title: "Anesthesia Trailer Project",
        type: "Trailer",
        caption: "Edited trailer with VFX paint-outs and tracking shots.",
        category: "Simple VFX and Editing Projects",
        hue: "#6b2626",
        url: "https://www.youtube.com/watch?v=0sY4CewmS3g",
    },
    {
        title: "Commercial AD Project",
        type: "Commercial",
        caption: "Cleanup of VFX shots with paint-outs for a polished final look.",
        category: "Simple VFX and Editing Projects",
        hue: "#7f3434",
        url: "https://www.youtube.com/watch?v=gX0AFe4dniE&t",
    },

    {
        title: "Death Bridge - Horror Short Stories",
        type: "Short Story",
        caption: "Passenger | பயனி | Tamil Horror Story | Devils Game E 03.",
        category: "Older Projects",
        hue: "#5e1f1f",
        url: "https://www.youtube.com/watch?v=mMN9-IlE1b4",
    },
    {
        title: "Highway - Horror Short Stories",
        type: "Short Story",
        caption: "Highway | நெடுஞ்சாலை | Tamil Horror Story | Devils Game E 02.",
        category: "Older Projects",
        hue: "#6a2323",
        url: "https://www.youtube.com/watch?v=R1Fep0fVkak&t",
    },

    {
        title: "Social Reels Highlights",
        type: "Reels",
        caption: "Short-form edits built for hooks, pacing, and retention.",
        category: "Reels",
        hue: "#8e3a3a",
        url: "https://www.youtube.com/watch?v=DJ9xowlGMK0",
    },
    {
        title: "City Portrait Series",
        type: "Photography",
        caption: "Low-light portraits and cinematic street frames.",
        category: "Photography",
        hue: "#7b2e2e",
        url: "https://www.youtube.com/watch?v=DJ9xowlGMK0",
    },
    {
        title: "Experimental Visuals",
        type: "Creative",
        caption: "Mixed-media explorations, motion tests, and stylized edits.",
        category: "Other Creative Content",
        hue: "#6f2626",
        url: "https://www.youtube.com/watch?v=DJ9xowlGMK0",
    },
];
