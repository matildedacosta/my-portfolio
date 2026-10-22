import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Enable modern image formats for better compression
    formats: ['image/webp', 'image/avif'],

    // Define device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],

    // Define image sizes for different breakpoints
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    // Optimize images on-demand (lazy loading)
    unoptimized: false,
  },

  // The new home page was built at /home-draft before replacing "/".
  async redirects() {
    return [{ source: '/home-draft', destination: '/', permanent: true }];
  },
};

export default nextConfig;
