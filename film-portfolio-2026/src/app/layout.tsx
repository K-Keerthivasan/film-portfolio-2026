import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { resume } from "@/data/resume";

const siteUrl = "https://film.kkvasan.ca";
const siteName = "Film Portfolio";
const siteDescription =
  "Social media manager, content creator, video editor, VFX artist, and game artist. Managed pages, content automation, edits, compositing, and real-time art.";
const siteAlternates = ["https://film.kkvasan.com"];

const manrope = Manrope({
  variable: "--font-body",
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
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteName,
    description: siteDescription,
    siteName,
    locale: "en_US",
    images: [
      {
        url: "/og/film-portfolio-og.svg",
        width: 1200,
        height: 630,
        alt: "Portfolio by Keerthivasan - social, content, VFX, and real-time art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: ["/og/film-portfolio-og.svg"],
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
      <body className={`${manrope.variable} ${bebasNeue.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
