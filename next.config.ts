import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Lokale Bilder ohne externen Optimierungsserver ausliefern
    unoptimized: true,
  },
};

export default nextConfig;
