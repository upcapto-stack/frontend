/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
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
    // Turbopack configuration for monorepo
    turbo: {
      root: require('path').resolve(__dirname, '../..'),
    },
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
    
    return config;
  },
};

module.exports = nextConfig;
