import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const siteUrl = "https://film.kkvasan.ca";
const siteName = "Film Portfolio";
const siteDescription =
  "Filmmaker and VFX artist portfolio featuring reels, VFX studies, and editing work.";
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
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    "Filmmaker",
    "Video editor",
    "VFX artist",
    "Motion graphics",
    "Demo reel",
    "YouTube editing",
    "Reels editor",
  ],
  authors: [{ name: "Keerthivasan" }],
  creator: "Keerthivasan",
  publisher: siteName,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteName,
    description: siteDescription,
    siteName,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: siteName,
    description: siteDescription,
  },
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
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
