const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

// For separate app services, no basePath needed (each service has its own domain)
// basePath removed - services run on root path of their own domain
const basePath = undefined;
// Get publicPath for Module Federation - use localhost in dev, full URL in production
const publicPath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_MFE_URL || 'http://localhost:3004')
  : 'http://localhost:3004';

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
    
    // Fix for "self is not defined" in server-side rendering
    if (isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    
    // Fix for "self is not defined" - exclude problematic vendors from server bundle
    if (isServer) {
      // Make vendors external for server-side to avoid self reference
      config.externals = config.externals || [];
      if (Array.isArray(config.externals)) {
        config.externals.push({
          './vendors': 'commonjs ./vendors',
        });
      } else if (typeof config.externals === 'object') {
        config.externals['./vendors'] = 'commonjs ./vendors';
      }
    }
    
    // Fix for ChunkLoadError and self is not defined
    if (!isServer) {
      // Only configure splitChunks for client-side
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
    } else {
      // Server-side: disable chunk splitting to avoid self reference issues
      config.optimization = {
        ...config.optimization,
        splitChunks: false,
      };
    }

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
