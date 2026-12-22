import type { NextConfig } from "next";

// Static export → works on GitHub Pages with the custom domain (CNAME).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
