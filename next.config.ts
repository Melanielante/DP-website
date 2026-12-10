import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Old URLs from before the Figma redesign → their new homes.
  async redirects() {
    return [
      { source: "/what-we-do", destination: "/programmes", permanent: true },
      { source: "/what-we-do/:slug", destination: "/programmes/:slug", permanent: true },
      { source: "/about/strategy", destination: "/impact", permanent: true },
      { source: "/stories", destination: "/resources", permanent: true },
      { source: "/stories/:slug", destination: "/resources/:slug", permanent: true },
      { source: "/get-involved", destination: "/partnerships", permanent: true },
    ];
  },
  partialPrefetching: true,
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
