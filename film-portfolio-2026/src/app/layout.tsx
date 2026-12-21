import type { Metadata } from "next";
import { Bebas_Neue, Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
// UI system v2 (tokens, frames, new sections). Must load after globals.css.
import "./system.css";
import AppShell from "@/components/AppShell";
import { resume } from "@/data/resume";

const siteUrl = "https://film.kkvasan.ca";
const siteName = "Keerthivasan";
const siteTitle = "Keerthivasan | Social Media, Video, VFX & Graphic Design Portfolio";
const siteDescription =
  "Portfolio of Keerthivasan: social media manager, graphic designer, video editor, VFX and game artist. Brand systems, social and Reels templates, content automation apps, edits, compositing and real-time art.";
const siteAlternates = ["https://film.kkvasan.com"];

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/logo.svg",
  },
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName,
    locale: "en_US",
    images: [
      {
        url: "/og/film-portfolio-og.png",
        width: 1200,
        height: 630,
        alt: "Keerthivasan portfolio: social media, graphic design, video, VFX and real-time art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og/film-portfolio-og.png"],
  },
  keywords: [
    "Social media manager",
    "Content creator",
    "Content management",
    "Social media automation",
    "Video editor",
    "VFX artist",
    "Compositing",
    "Game artist",
    "Unreal Engine artist",
    "Real-time 3D",
    "Motion graphics",
    "Demo reel",
    "YouTube editing",
    "Reels editor",
    "Graphic designer",
    "Brand identity",
    "Social media templates",
    "Instagram post design",
    "Packaging design",
    "Brand concept mockups",
  ],
  authors: [{ name: "Keerthivasan" }],
  creator: "Keerthivasan",
  publisher: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      publisher: {
        "@type": "Person",
        name: resume.name,
      },
    },
    {
      "@type": "Person",
      name: resume.name,
      jobTitle: resume.title,
      url: siteUrl,
      image: `${siteUrl}/og/film-portfolio-og.png`,
      knowsAbout: [
        "Social media management",
        "Graphic design",
        "Brand identity",
        "Video editing",
        "Visual effects",
        "Unreal Engine",
        "Content automation",
      ],
      sameAs: [
        resume.links.vimeo,
        resume.links.youtube,
        resume.links.instagram,
        resume.links.linkedin,
        resume.links.website,
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {siteAlternates.map((href) => (
          <link key={href} rel="alternate" href={href} />
        ))}
      </head>
      <body
        className={`${manrope.variable} ${bebasNeue.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
