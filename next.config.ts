import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "api.qrserver.com",
      }
    ],
    formats: ['image/avif', 'image/webp'], // Modern formats for better compression
  },
  /* config options here */
  reactCompiler: true,
  // Performance optimizations
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'], // Tree-shake these libraries
  },
};

export default nextConfig;
