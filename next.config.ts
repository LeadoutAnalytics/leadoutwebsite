import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];
    return [
      {
        source: "/what-is-edmonton-worth",
        destination: "http://localhost:5174/what-is-edmonton-worth/",
      },
      {
        source: "/what-is-edmonton-worth/:path*",
        destination: "http://localhost:5174/what-is-edmonton-worth/:path*",
      },
    ];
  },
};

export default nextConfig;
