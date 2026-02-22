import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.2ie-edu.org',
      },
      {
        protocol : 'https',
        hostname: '*.example.com',
      }
    ],

  },
};

export default nextConfig;
