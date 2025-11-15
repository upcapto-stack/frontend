const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

// Get basePath from environment - only use in production, not in localhost
const basePath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_BASE_PATH || '/financial')
  : '';
// Get publicPath for Module Federation - use basePath in production, localhost in dev
const publicPath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_MFE_URL || basePath || '/financial')
  : 'http://localhost:3004';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Set basePath for subpath routing
  basePath: basePath || undefined,
  // Set assetPrefix to ensure assets load from correct path
  assetPrefix: basePath || undefined,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['via.placeholder.com', 'images.unsplash.com'],
  },
  // Fix for clientReferenceManifest issues in Next.js 15
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  
  // Skip problematic pages from static generation
  generateBuildId: async () => {
    return 'build-' + Date.now()
  },
  // Rewrites to handle all routes
  async rewrites() {
    return [
      {
        source: '/:path*',
        destination: '/:path*',
      },
    ];
  },
  webpack: (config, { isServer, dev }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    
    // Fix for ChunkLoadError
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          default: {
            minChunks: 1,
            priority: -20,
            reuseExistingChunk: true,
          },
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: -10,
            chunks: 'all',
          },
        },
      },
    };

    // Module Federation configuration - disabled due to App Directory limitation
    // App Directory is not supported by nextjs-mf, so we disable it completely
    if (false && !isServer && !dev) {
      try {
        config.plugins.push(
          new NextFederationPlugin({
            name: 'financial',
            filename: 'static/chunks/remoteEntry.js',
            exposes: {
              './Dashboard': './app/dashboard/page.tsx',
            },
            shared: {
              react: {
                singleton: true,
                requiredVersion: '^19.1.0',
              },
              'react-dom': {
                singleton: true,
                requiredVersion: '^19.1.0',
              },
            },
            // Set publicPath for remoteEntry loading
            publicPath: `${publicPath}/_next/`,
          })
        );
      } catch (error) {
        console.warn('Module Federation plugin error (non-fatal):', error.message);
      }
    }
    
    return config;
  },
  // Add error handling for chunk loading
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
};

module.exports = nextConfig;
