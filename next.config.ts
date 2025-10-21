import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    qualities: [75, 85, 95, 100],
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["http://localhost:3000", "https://markos.vercel.app"],
    },
  },
};

export default nextConfig;
