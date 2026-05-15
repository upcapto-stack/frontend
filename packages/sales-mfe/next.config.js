const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

// When behind one ALB with path-based routing (/sales*), assets must load from /sales/_next/static/...
function getBasePath() {
  try {
    const url = process.env.NEXT_PUBLIC_SALES_URL || '';
    if (url) {
      const pathname = new URL(url).pathname.replace(/\/$/, '');
      if (pathname) return pathname;
    }
    if (process.env.NODE_ENV === 'production') return '/sales';
    return undefined;
  } catch {
    if (process.env.NODE_ENV === 'production') return '/sales';
    return undefined;
  }
}
const basePath = getBasePath();
// Get publicPath for Module Federation - use localhost in dev, full URL in production
const publicPath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_MFE_URL || 'http://localhost:3005')
  : 'http://localhost:3005';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  basePath,
  assetPrefix: basePath,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true, // Type errors won't block builds in CI/CD
  },
  images: {
    domains: ['via.placeholder.com', 'images.unsplash.com'],
  },
  // Ensure proper client manifest generation
  experimental: {
    optimizePackageImports: ['lucide-react'],
    // Fix for clientReferenceManifest issues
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
  /** Old optical orders URLs → POS-embedded flow (respects `basePath` when set). */
  async redirects() {
    return [
      {
        source: '/optical/orders/:path*',
        destination: '/pos/optical/orders/:path*',
        permanent: true,
      },
      {
        source: '/optical/orders',
        destination: '/pos/optical/orders',
        permanent: true,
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
    
    // Improve build stability
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }

    // Module Federation configuration - disabled due to App Directory limitation
    // App Directory is not supported by nextjs-mf, so we disable it completely
    if (false && !isServer && !dev) {
      try {
        config.plugins.push(
          new NextFederationPlugin({
            name: 'sales',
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
};

module.exports = nextConfig;
