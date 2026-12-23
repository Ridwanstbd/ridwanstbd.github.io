import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages hanya melayani file statis: `next build` menghasilkan folder out/.
  output: "export",
  // /id/ menjadi id/index.html, bentuk yang dilayani GitHub Pages.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
