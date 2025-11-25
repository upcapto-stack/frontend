const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

// For separate app services, no basePath needed (each service has its own domain)
// basePath removed - services run on root path of their own domain
const basePath = undefined;
// Get publicPath for Module Federation - use localhost in dev, full URL in production
const publicPath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_MFE_URL || 'http://localhost:3006')
  : 'http://localhost:3006';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // No basePath needed for separate app services
  basePath: undefined,
  // No assetPrefix needed for separate app services
  assetPrefix: undefined,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true, // Type errors won't block builds in CI/CD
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
  // Ensure BUILD_ID is generated for production builds
  generateBuildId: async () => {
    return `build-${Date.now()}`;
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

    // Module Federation configuration - disabled due to App Directory limitation
    // App Directory is not supported by nextjs-mf, so we disable it completely
    // This will be enabled when we migrate to Pages Directory or when Module Federation supports App Directory
    if (false && !isServer && !dev) {
      try {
        config.plugins.push(
          new NextFederationPlugin({
            name: 'admin',
            filename: 'static/chunks/remoteEntry.js',
            exposes: {
              './Dashboard': './app/page.tsx',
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
};

module.exports = nextConfig;
