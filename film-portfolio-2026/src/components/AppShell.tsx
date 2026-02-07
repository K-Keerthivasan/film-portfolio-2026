"use client";

import type { ReactNode } from "react";
import StickyNav from "@/components/StickyNav";
import { resume } from "@/data/resume";
import LenisProvider from "@/components/LenisProvider";
import PageTransition from "@/components/PageTransition";
import UltimateLavaBackground from "@/components/UltimateLavaBackground";
import SiteFooter from "@/components/SiteFooter";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <LenisProvider>
      <UltimateLavaBackground />
      <StickyNav brand={resume.name} />
      <div className="app-shell">
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
      </div>
    </LenisProvider>
  );
}
