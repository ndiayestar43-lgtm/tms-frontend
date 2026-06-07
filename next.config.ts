import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'membre.tms.sn' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
