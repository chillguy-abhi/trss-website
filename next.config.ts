import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows you to access the dev server from your phone/other devices
  allowedDevOrigins: ['192.168.1.35','10.53.63.175','10.252.53.175','10.53.63.175','192.168.31.24'], 

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**', // Allows all images from Unsplash
      },
    ],
  },

  /* other config options */
  experimental: {
    // Keep this empty or with your other flags
  },
};
1
export default nextConfig;