const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

// When behind one ALB with path-based routing (/financial*), assets must load from /financial/_next/static/...
function getBasePath() {
  try {
    const url = process.env.NEXT_PUBLIC_FINANCIAL_URL || '';
    if (url) {
      const pathname = new URL(url).pathname.replace(/\/$/, '');
      if (pathname) return pathname;
    }
    if (process.env.NODE_ENV === 'production') return '/financial';
    return undefined;
  } catch {
    if (process.env.NODE_ENV === 'production') return '/financial';
    return undefined;
  }
}
const basePath = getBasePath();
// Get publicPath for Module Federation - use localhost in dev, full URL in production
const publicPath = process.env.NODE_ENV === 'production' 
  ? (process.env.NEXT_PUBLIC_MFE_URL || 'http://localhost:3004')
  : 'http://localhost:3004';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  basePath,
  assetPrefix: basePath,
  // Tree-shake lucide icons (default barrel import pulls huge module graph → high webpack/RSC memory at build).
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
    },
  },
  // Default 60s per static page can fail when CI is memory-bound; large MFEs also spike here.
  // CI can stall on CPU; keep above default 60s (OOM may still surface as ELIFECYCLE with no stack).
  staticPageGenerationTimeout: 480,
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
    /** One static page at a time — lowers peak RAM during `next build` (CodeBuild MEDIUM ~7GB). */
    staticGenerationMaxConcurrency: 1,
    /** Fewer parallel workers keeps peak RSS below ~7GB when heap is large (avoids opaque SSG / trace OOM). */
    cpus: 1,
    /** Next 15: lowers webpack peak RSS during compile (helps before SSG on memory-bound CI). */
    webpackMemoryOptimizations: true,
    /**
     * Smaller import graph for barrel-heavy packages (less RAM during compile + “Generating static pages”).
     * Complements `modularizeImports` for lucide.
     */
    optimizePackageImports: [
      '@etelios/shared',
      '@radix-ui/react-checkbox',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-label',
      '@radix-ui/react-select',
      '@radix-ui/react-slot',
      '@radix-ui/react-switch',
      '@radix-ui/react-tabs',
      'lucide-react',
    ],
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

    // Phase 2: optional heap snapshot after webpack finishes (compile phase — before static generation).
    if (process.env.NEXT_BUILD_INSTRUMENT === '1') {
      config.plugins.push(
        new (class {
          apply(compiler) {
            compiler.hooks.done.tap('FinancialMfeMemLog', () => {
              if (globalThis.__financialMfeWebpackDoneLogged) return
              globalThis.__financialMfeWebpackDoneLogged = true
              const m = process.memoryUsage()
              console.log(
                '[financial-mfe webpack:done] ' +
                  JSON.stringify({
                    rssMB: Math.round(m.rss / 1048576),
                    heapUsedMB: Math.round(m.heapUsed / 1048576),
                    heapTotalMB: Math.round(m.heapTotal / 1048576),
                  })
              )
            })
          }
        })()
      )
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
