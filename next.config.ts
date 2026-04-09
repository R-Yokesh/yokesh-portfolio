import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Production optimization config */
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  
  /* Image optimization */
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  /* Header configuration for security */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ],
      }
    ]
  },

  /* Redirects */
  async redirects() {
    return [
      {
        source: '/github',
        destination: 'https://github.com/R-Yokesh',
        permanent: false,
      },
      {
        source: '/linkedin',
        destination: 'https://linkedin.com/in/yokesh-r-902a01285',
        permanent: false,
      },
      {
        source: '/email',
        destination: 'mailto:yokeshravichandran10@gmail.com',
        permanent: false,
      },
    ]
  },
};

export default nextConfig;
