import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    // Next 16 only serves qualities declared here; 88 is used by the About
    // portrait, which is large enough on screen to show JPEG artefacts at 75.
    qualities: [75, 88],
  },
};

export default nextConfig;
