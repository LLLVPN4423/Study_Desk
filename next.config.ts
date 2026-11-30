import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Marker for Next.js security agent upgrade path (16.4.3 → 16.4.6).
    agentUpgrade: "security",
    optimizePackageImports: [
      "@tiptap/react",
      "@tiptap/starter-kit",
      "@inkbar/react",
      "docx",
      "pdf-lib",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
