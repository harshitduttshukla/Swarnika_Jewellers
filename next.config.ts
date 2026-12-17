import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Allow Unsplash remote images alongside local /public/images assets
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
