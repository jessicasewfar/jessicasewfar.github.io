import path from "node:path";
import type { NextConfig } from "next";

// Static export for GitHub Pages: `next build` writes plain HTML/CSS/JS to out/.
// Cache Components and Partial Prefetching are not supported with static exports,
// so they are left off. See node_modules/next/dist/docs/app/guides/static-exports.md.
const nextConfig: NextConfig = {
  output: "export",
  // Empty on the live site. See lib/base-path.ts.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  // Matches the Eleventy site's URLs (/tips/welcome/) so links and search results keep working.
  trailingSlash: true,
  // The default image optimizer needs a server; the site serves images as uploaded.
  images: { unoptimized: true },
  turbopack: {
    // web/ is its own app; the Eleventy lockfile one level up is not part of it.
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
