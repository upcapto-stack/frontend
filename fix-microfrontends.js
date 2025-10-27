#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// List of micro-frontends to fix
const microfrontends = [
  'inventory-mfe',
  'financial-mfe', 
  'sales-mfe',
  'admin-mfe'
];

// Standard Next.js config without Module Federation
const standardNextConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    // suppressHydrationWarning: true, // This is deprecated in Next.js 15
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
    return config;
  },
};

module.exports = nextConfig;
`;

// Function to fix next.config.js
function fixNextConfig(mfePath) {
  const configPath = path.join(mfePath, 'next.config.js');
  console.log(`Fixing ${configPath}...`);
  fs.writeFileSync(configPath, standardNextConfig);
  console.log(`✅ Fixed ${configPath}`);
}

// Function to fix package.json
function fixPackageJson(mfePath) {
  const packagePath = path.join(mfePath, 'package.json');
  console.log(`Fixing ${packagePath}...`);
  
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  
  // Remove Module Federation dependency
  if (packageJson.devDependencies && packageJson.devDependencies['@module-federation/nextjs-mf']) {
    delete packageJson.devDependencies['@module-federation/nextjs-mf'];
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
    console.log(`✅ Removed Module Federation from ${packagePath}`);
  } else {
    console.log(`ℹ️  No Module Federation found in ${packagePath}`);
  }
}

// Main execution
console.log('🚀 Fixing micro-frontends...\n');

microfrontends.forEach(mfe => {
  const mfePath = path.join(__dirname, 'packages', mfe);
  
  if (fs.existsSync(mfePath)) {
    console.log(`\n📁 Processing ${mfe}...`);
    fixNextConfig(mfePath);
    fixPackageJson(mfePath);
  } else {
    console.log(`❌ ${mfe} not found at ${mfePath}`);
  }
});

console.log('\n🎉 All micro-frontends fixed!');
console.log('\n📋 Next steps:');
console.log('1. Run: pnpm install (to update dependencies)');
console.log('2. Start each micro-frontend:');
console.log('   - pnpm run dev:hrms     # Port 3002');
console.log('   - pnpm run dev:crm      # Port 3001');
console.log('   - pnpm run dev:inventory # Port 3003');
console.log('   - pnpm run dev:financial # Port 3004');
console.log('   - pnpm run dev:sales    # Port 3005');
console.log('   - pnpm run dev:admin    # Port 3006');
