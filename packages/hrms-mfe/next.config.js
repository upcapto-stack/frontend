// Temporarily disabled Module Federation to support App Directory
// const { NextFederationPlugin } = require('@module-federation/nextjs-mf');
  output: 'standalone',

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['via.placeholder.com', 'images.unsplash.com'],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    // Module Federation configuration - TEMPORARILY DISABLED
    // TODO: Re-enable when nextjs-mf supports App Directory or convert to Pages Directory
    /*
    config.plugins.push(
      new NextFederationPlugin({
        name: 'hrms',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './Dashboard': './app/hr/dashboard/page.tsx',
          './EmployeeManagement': './app/hr/employees/page.tsx',
          './StoreManagement': './app/hr/stores/page.tsx',
          './AttendanceManagement': './app/hr/attendance/page.tsx',
          './TransferManagement': './app/hr/transfers/page.tsx',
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
      })
    );
    */

    return config;
  },
};

module.exports = nextConfig;
