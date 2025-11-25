/**
 * CDN Configuration for Production
 * Use this config when deploying with CDN
 */

const nextConfig = require('./next.config.js');

// CDN Configuration
const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL || 'https://cdn.etelios.com';

module.exports = {
  ...nextConfig,
  // Asset prefix for CDN
  assetPrefix: process.env.NODE_ENV === 'production' ? CDN_URL : '',
  
  // Image optimization with CDN
  images: {
    ...nextConfig.images,
    loader: 'custom',
    loaderFile: './image-loader.js',
    domains: [
      ...nextConfig.images.domains,
      CDN_URL.replace('https://', '').replace('http://', ''),
    ],
  },
  
  // Headers for CDN caching
  async headers() {
    const baseHeaders = nextConfig.headers ? await nextConfig.headers() : [];
    
    return [
      ...baseHeaders,
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
        ],
      },
    ];
  },
};

