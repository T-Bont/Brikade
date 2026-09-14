import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow phone / LAN testing against the machine IP (not just localhost).
  // Without this, Next blocks /_next JS chunks and client interactivity dies.
  allowedDevOrigins: ["192.168.1.80", "192.168.*.*"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
