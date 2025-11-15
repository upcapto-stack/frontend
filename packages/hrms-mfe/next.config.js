const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

// Get basePath from environment - only use in production, not in localhost
const basePath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_BASE_PATH || '/hrms')
  : '';
// Get publicPath for Module Federation - use basePath in production, localhost in dev
const publicPath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_MFE_URL || basePath || '/hrms')
  : 'http://localhost:3002';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Use standalone output for production Docker builds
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
  // Test pages are excluded via middleware.ts in production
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

    // Resolve modules from workspace root (important for pnpm/npm workspaces)
    const path = require('path');
    config.resolve.modules = [
      path.resolve(__dirname, '../../node_modules'),
      path.resolve(__dirname, 'node_modules'),
      ...(config.resolve.modules || []),
    ];
    
    // Ensure proper resolution of workspace packages
    config.resolve.symlinks = false;

    // Module Federation configuration - disabled due to App Directory limitation
    // App Directory is not supported by nextjs-mf, so we disable it completely
    if (false && !isServer && !dev) {
      try {
        config.plugins.push(
          new NextFederationPlugin({
            name: 'hrms',
            filename: 'static/chunks/remoteEntry.js',
            exposes: {
              './Dashboard': './app/hr/dashboard/page.tsx',
              './EmployeeManagement': './app/employees/page.tsx',
              './StoreManagement': './app/hr/stores/page.tsx',
              './AttendanceManagement': './app/hr/attendance/page.tsx',
              './TransferManagement': './app/transfers/page.tsx',
              './AssetManagement': './app/hr/assets/page.tsx',
              './DocumentManagement': './app/hr/documents/page.tsx',
              './ComplianceManagement': './app/hr/compliance/page.tsx',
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
