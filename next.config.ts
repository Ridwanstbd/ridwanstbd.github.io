import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages hanya melayani file statis: `next build` menghasilkan folder out/.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
