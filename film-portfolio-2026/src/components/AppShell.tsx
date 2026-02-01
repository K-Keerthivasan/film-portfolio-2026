"use client";

import type { ReactNode } from "react";
import StickyNav from "@/components/StickyNav";
import { resume } from "@/data/resume";
import LenisProvider from "@/components/LenisProvider";
import PageTransition from "@/components/PageTransition";
import UltimateLavaBackground from "@/components/UltimateLavaBackground";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <LenisProvider>
      <UltimateLavaBackground />
      <StickyNav brand={resume.name} />
      <PageTransition>{children}</PageTransition>
    </LenisProvider>
  );
}
