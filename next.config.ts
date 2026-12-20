import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow phone / LAN testing against the machine IP (not just localhost).
  // Without this, Next blocks /_next JS chunks and client interactivity dies.
  allowedDevOrigins: ["192.168.*.*"],
  async redirects() {
    return [
      {
        source: "/products",
        destination: "/products/sturmtiger",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
