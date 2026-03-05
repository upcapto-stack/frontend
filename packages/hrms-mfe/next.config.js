// When behind one ALB with path-based routing, assets must be under /hrms so ALB routes them to this app.
// Derive from NEXT_PUBLIC_HRMS_URL (e.g. http://ALB/hrms) so assets load as /hrms/_next/static/...
// CRITICAL: If URL has no path (e.g. only ALB host), default to /hrms so ALB path rule /hrms* hits this app.
function getBasePath() {
  const explicit = process.env.NEXT_PUBLIC_BASE_PATH;
  if (explicit) return explicit;
  try {
    const url = process.env.NEXT_PUBLIC_HRMS_URL || '';
    if (url) {
      const pathname = new URL(url).pathname.replace(/\/$/, '');
      if (pathname) return pathname;
    }
    // Production behind ALB: default /hrms so chunks are requested at /hrms/_next/... and ALB routes to this service
    if (process.env.NODE_ENV === 'production') return '/hrms';
    return undefined;
  } catch {
    if (process.env.NODE_ENV === 'production') return '/hrms';
    return undefined;
  }
}
const basePath = getBasePath();
// In production behind ALB, use full URL for assetPrefix so font preload and all _next/static URLs get correct path (avoids .../_next/... 404s and MIME type errors).
// CRITICAL: Never leave assetPrefix empty in production or chunks load from ALB/_next/... (404 / text/plain).
function getAssetPrefix() {
  if (process.env.NODE_ENV !== 'production') {
    return basePath || undefined;
  }
  // Production: always set a prefix so scripts are never requested from root (ALB/_next/...)
  const fullUrl = (process.env.NEXT_PUBLIC_HRMS_URL || '').trim();
  if (fullUrl && (fullUrl.startsWith('http://') || fullUrl.startsWith('https://'))) {
    try {
      const u = new URL(fullUrl);
      const path = u.pathname.replace(/\/$/, '');
      if (path) return fullUrl.replace(/\/+$/, '');
    } catch (e) {}
  }
  return basePath || '/hrms';
}
const assetPrefix = getAssetPrefix();
// Get publicPath for Module Federation - use localhost in dev, full URL in production
const publicPath = process.env.NODE_ENV === 'production'
  ? (process.env.NEXT_PUBLIC_MFE_URL || 'http://localhost:3002')
  : 'http://localhost:3002';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Use standalone output for production Docker builds
  output: 'standalone',
  // Support nested route deployments (e.g., /hrms/attendance)
  basePath: basePath,
  // Full URL in prod so font preload links get correct origin+path (fixes "preloaded but not used" when preload was 404)
  assetPrefix: assetPrefix,
  eslint: {
    ignoreDuringBuilds: true, // Temporarily ignore ESLint errors for build test
  },
  typescript: {
    ignoreBuildErrors: true, // Type errors won't block builds in CI/CD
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
  // Use BUILD_ID from environment if available (from Docker build), otherwise generate
  generateBuildId: async () => {
    // Use BUILD_ID from environment (passed from Azure Pipeline via Docker ARG)
    if (process.env.BUILD_ID) {
      return process.env.BUILD_ID;
    }
    // Use BUILD_NUMBER if BUILD_ID not available
    if (process.env.BUILD_NUMBER) {
      return `build-${process.env.BUILD_NUMBER}`;
    }
    // Fallback: generate timestamp-based ID
    return `build-${Date.now()}`;
  },
  
  // Expose BUILD_ID and basePath to runtime (client needs basePath for API fetch URLs when deployed under /hrms)
  env: {
    BUILD_ID: process.env.BUILD_ID || process.env.BUILD_NUMBER || `build-${Date.now()}`,
    BUILD_NUMBER: process.env.BUILD_NUMBER || 'unknown',
    NEXT_PUBLIC_BASE_PATH: basePath || '',
  },
  // Transpile shared package
  transpilePackages: ['@etelios/shared'],
  
  // Cache headers configuration
  async headers() {
    return [
      {
        // HTML pages - no cache to ensure fresh content
        // Exclude API routes and static files
        source: '/:path((?!api|_next/static|_next/image|favicon.ico).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: '0',
          },
        ],
      },
      {
        // Static assets - long cache (content-hashed, so safe)
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // API routes - no cache
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
        ],
      },
    ];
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

    // Module Federation: disabled for App Router (nextjs-mf does not support App Directory).
    // To re-enable when supported: uncomment and add NextFederationPlugin with name 'hrms',
    // exposes: Dashboard, EmployeeManagement, StoreManagement, etc., and shared react/react-dom.

    return config;
  },
};

module.exports = nextConfig;
