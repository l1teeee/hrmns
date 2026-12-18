import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { imageSizes: [32, 48, 64, 96, 128, 256, 384, 448, 512, 576] },
  cacheComponents: true,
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
