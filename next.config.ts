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

  async redirects() {
    return [
      // The new home page was built at /home-draft before replacing "/".
      { source: '/home-draft', destination: '/', permanent: true },
      // The site moved from its Vercel subdomain to digitalcasa.pt. Only the
      // old production host matches, so preview deployments still work.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'matildedacosta.vercel.app' }],
        destination: 'https://www.digitalcasa.pt/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
