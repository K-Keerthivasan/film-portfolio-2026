import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Film, reels, previz, and VFX studies by Keerthivasan.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
