/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Production optimizations - only use standalone in production
  ...(process.env.NODE_ENV === 'production' && { output: 'standalone' }),
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Security headers
  async headers() {
    return [
      {
        // Apply to all routes
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), microphone=(self), geolocation=(self)',
          },
        ],
      },
      {
        // CSS files - set proper MIME type (match all CSS files)
        source: '/_next/static/css/:path*',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/css; charset=utf-8',
          },
        ],
      },
      {
        // JavaScript files - set proper MIME type (match all JS files)
        source: '/_next/static/chunks/:path*.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
        ],
      },
      {
        // JavaScript files in app directory
        source: '/_next/static/chunks/app/:path*.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
        ],
      },
      {
        // JSON files
        source: '/_next/static/:path*.json',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/json; charset=utf-8',
          },
        ],
      },
    ];
  },

  // Redirects for production
  async redirects() {
    return [
      {
        source: '/login',
        destination: '/auth/login',
        permanent: true,
      },
    ];
  },

  // Environment-specific configurations
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },

  // Image optimization
  images: {
    domains: [
      'via.placeholder.com',
      'images.unsplash.com',
      'cdn.etelios.com',
      'assets.etelios.com',
    ],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },

  // Build optimizations
  eslint: {
    ignoreDuringBuilds: true, // Linting errors won't block builds in CI/CD
  },
  typescript: {
    ignoreBuildErrors: true, // Type errors won't block builds in CI/CD
  },

  // Performance optimizations
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons', 'date-fns', 'recharts'],
    // Avoid flaky PageNotFoundError / ENOINT on API routes during parallel static generation
    staticGenerationMaxConcurrency: 1,
    // Fix for clientReferenceManifest issues in Next.js 15
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  // Stable id in dev avoids unnecessary cache churn; timestamp only for production builds.
  generateBuildId: async () => {
    if (process.env.NODE_ENV !== 'production') {
      return 'development';
    }
    return `build-${Date.now()}`;
  },

  // Ensure proper transpilation for packages
  transpilePackages: [],

  // On-demand entries configuration
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },

  // Increase build timeout
  staticPageGenerationTimeout: 120,

  // Webpack configuration
  webpack: (config, { isServer, dev }) => {
    // Increase webpack timeout to prevent ETIMEDOUT errors
    config.watchOptions = {
      ...config.watchOptions,
      aggregateTimeout: 600,
      poll: 1000,
    };

    // Set up path aliases
    config.resolve.alias = config.resolve.alias || {};
    const sharedPath = require('path').resolve(__dirname, '../shared/src');
    config.resolve.alias['@shared'] = sharedPath;
    config.resolve.alias['@etelios/shared'] = sharedPath;
    
    // Also add for subpath patterns (for @shared/hooks/... imports)
    if (!config.resolve.alias['@shared/hooks']) {
      config.resolve.alias['@shared/hooks'] = require('path').resolve(__dirname, '../shared/src/hooks');
    }
    if (!config.resolve.alias['@etelios/shared/hooks']) {
      config.resolve.alias['@etelios/shared/hooks'] = require('path').resolve(__dirname, '../shared/src/hooks');
    }
    
    // Fix for "self is not defined" in Next.js internal dependencies
    if (isServer) {
      // Ignore Next.js internal OpenTelemetry browser code during SSR
      config.resolve.alias['@opentelemetry/api/build/esm/platform/browser'] = 
        '@opentelemetry/api/build/esm/platform/node';
    }

    // Client-side configuration
    if (!isServer) {
      // Resolve fallbacks
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        url: false,
        zlib: false,
        http: false,
        https: false,
        assert: false,
        os: false,
        path: false,
      };
    }

    // Production bundle optimization
    if (!dev && !isServer) {
      const existingOptimization = config.optimization || {};
      const existingSplitChunks = existingOptimization.splitChunks || {};
      const existingCacheGroups = existingSplitChunks.cacheGroups || {};
      
      config.optimization = {
        ...existingOptimization,
        moduleIds: 'deterministic',
        runtimeChunk: 'single',
        splitChunks: {
          ...existingSplitChunks,
          chunks: 'all',
          maxInitialRequests: 25,
          minSize: 20000,
          cacheGroups: {
            ...existingCacheGroups,
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              priority: -10,
              chunks: 'all',
            },
            react: {
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              name: 'react',
              priority: 20,
              chunks: 'all',
            },
            radix: {
              test: /[\\/]node_modules[\\/]@radix-ui[\\/]/,
              name: 'radix',
              priority: 15,
              chunks: 'all',
            },
            charts: {
              test: /[\\/]node_modules[\\/](recharts|chart\.js)[\\/]/,
              name: 'charts',
              priority: 12,
              chunks: 'all',
            },
          },
        },
      };
    }

    return config;
  },

  // API configuration and rewrites
  async rewrites() {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    const rewrites = [];
    
    // Add API rewrite if configured
    if (apiBaseUrl) {
      // Normalize API base URL - remove trailing slashes
      let normalizedApiUrl = apiBaseUrl.replace(/\/+$/, '');
      
      // If apiBaseUrl already ends with /api, use it as is
      // Otherwise, ensure it has /api
      if (!normalizedApiUrl.endsWith('/api')) {
        normalizedApiUrl = normalizedApiUrl.endsWith('/api/') 
          ? normalizedApiUrl.slice(0, -1) // Remove trailing slash
          : `${normalizedApiUrl}/api`;
      }
      
      rewrites.push({
        source: '/api/:path*',
        destination: `${normalizedApiUrl}/:path*`,
      });
    } else {
      // Don't warn in production builds - it's expected if using direct API calls
      if (process.env.NODE_ENV === 'development') {
        console.warn('⚠️  NEXT_PUBLIC_API_BASE_URL is not set. API rewrites will be disabled.');
      }
    }
    
    return rewrites;
  },
};

module.exports = nextConfig;
