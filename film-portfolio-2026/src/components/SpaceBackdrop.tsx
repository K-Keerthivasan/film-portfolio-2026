"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/**
 * Loads the WebGL space scene only after the page itself is ready.
 *
 * LEARNING NOTE: three.js is the heaviest script on the site and pure
 * decoration. Keeping it out of the first bundle lets text and links appear
 * and respond first, which matters most on slow phones.
 */
const UltimateLavaBackground = dynamic(() => import("@/components/UltimateLavaBackground"), { ssr: false });

function canRunWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function SpaceBackdrop() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Without WebGL, or with the browser's data saver on, the plain backdrop stays.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || !canRunWebGL()) return;
    // Safari has no requestIdleCallback, so it gets a short timer instead.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(id);
  }, []);

  return ready ? <UltimateLavaBackground /> : <div className="lava-bg" aria-hidden="true" />;
}
