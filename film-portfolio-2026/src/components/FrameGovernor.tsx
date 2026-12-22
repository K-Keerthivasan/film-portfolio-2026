"use client";

import { useThree } from "@react-three/fiber";
import { useCallback, useEffect, useState } from "react";

/**
 * Quality steps, best first. The space shader runs once per pixel, so its cost
 * falls with the square of `dpr`: 0.5 draws a ninth of the pixels of 1.5.
 * `bloom` is a second full-screen pass, so slow devices drop it as well.
 */
export const QUALITY = [
  { dpr: 1.5, fps: 60, bloom: true },
  { dpr: 1, fps: 60, bloom: true },
  { dpr: 0.75, fps: 30, bloom: false },
  { dpr: 0.5, fps: 30, bloom: false },
  { dpr: 0.35, fps: 30, bloom: false },
  { dpr: 0.75, fps: 0, bloom: false }, // Still: one frame, then nothing more to draw.
] as const;
const STILL = QUALITY.length - 1;
const QUALITY_KEY = "kk:space-quality";

/** Start where this device settled earlier in the visit, else guess from its specs. */
function initialQuality() {
  try {
    const saved = Number(sessionStorage.getItem(QUALITY_KEY) ?? NaN);
    if (Number.isInteger(saved) && saved >= 0 && saved <= STILL) return saved;
  } catch {
    // Storage can be blocked; guessing is fine.
  }
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  return memory <= 4 || cores <= 4 ? 2 : 0;
}

/** Browser-only: call it from components loaded with `ssr: false`. */
export function useRenderQuality() {
  const [level, setLevel] = useState(initialQuality);
  const stepDown = useCallback(() => setLevel((current) => Math.min(STILL, current + 1)), []);

  useEffect(() => {
    // CSS drops the film grain and glass blurs too (see "Low-end devices" in system.css).
    document.documentElement.toggleAttribute("data-low-fx", level >= 2);
    try {
      sessionStorage.setItem(QUALITY_KEY, String(level));
    } catch {
      // Not saved: the next page load measures again.
    }
  }, [level]);

  return { level, stepDown, ...QUALITY[level] };
}

/**
 * Asks for frames at the chosen rate and watches how long they really take.
 * When the device can't keep up, `onSlow` drops one quality step. It only ever
 * steps down, so the picture never flickers between levels.
 */
export default function FrameGovernor({ fps, onSlow }: { fps: number; onSlow: () => void }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (fps === 0) {
      invalidate();
      return;
    }
    // Phones in battery saver cap the page at 30 fps, which is not "slow":
    // the 30 fps steps therefore allow longer gaps than the 60 fps ones.
    const slowGap = fps >= 60 ? 24 : 38;
    const minGap = 1000 / fps - 3;
    let raf = 0;
    let last = performance.now();
    let drawn = 0;
    // The first moments after a change include loading and shader compiling.
    let windowStart = last + 700;
    let frames = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // A long gap means the tab was hidden: start measuring again.
      if (now - last > 1500) {
        windowStart = now;
        frames = 0;
      }
      last = now;
      if (now - drawn >= minGap) {
        drawn = now;
        invalidate();
      }
      if (now < windowStart) return;
      frames += 1;
      const elapsed = now - windowStart;
      if (elapsed < 1200) return;
      if (elapsed / frames > slowGap) onSlow();
      windowStart = now;
      frames = 0;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fps, invalidate, onSlow]);

  return null;
}
