import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bdicksmusic.github.io",
        pathname: "/notion-to-squarespace/**",
      },
    ],
  },
};

export default nextConfig;
