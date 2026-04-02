import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // allow images from external sources
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
