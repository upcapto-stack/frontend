# 🔄 MIGRATION GUIDE: Monolithic to Micro Frontend

## Overview
This guide helps you migrate the existing monolithic Next.js application to a micro frontend architecture.

---

## 🚀 **QUICK START**

### Step 1: Install Dependencies
```bash
# Install PNPM globally (if not already installed)
npm install -g pnpm

# Install Turborepo
pnpm add -Dw turbo

# Install Module Federation plugin
pnpm add -Dw @module-federation/nextjs-mf webpack
```

### Step 2: Create Packages Directory
```bash
# Create packages directory
mkdir -p packages

# Move current src to shell package (we'll do this manually)
```

### Step 3: Initialize Packages

#### A. Create Shell Application
```bash
cd packages
npx create-next-app@latest shell --typescript --tailwind --app --no-src-dir
cd shell
pnpm install
```

#### B. Create Shared Library
```bash
cd packages
mkdir shared
cd shared
pnpm init
```

Create `packages/shared/package.json`:
```json
{
  "name": "@etelios/shared",
  "version": "1.0.0",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "dev": "tsc --watch",
    "build": "tsc"
  },
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "lucide-react": "^0.460.0"
  },
  "devDependencies": {
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "typescript": "^5"
  }
}
```

#### C. Create Micro Frontend Apps
```bash
cd packages

# CRM Micro Frontend (Port 3001)
npx create-next-app@latest crm-mfe --typescript --tailwind --app --no-src-dir

# HRMS Micro Frontend (Port 3002)
npx create-next-app@latest hrms-mfe --typescript --tailwind --app --no-src-dir

# Inventory Micro Frontend (Port 3003)
npx create-next-app@latest inventory-mfe --typescript --tailwind --app --no-src-dir

# Financial Micro Frontend (Port 3004)
npx create-next-app@latest financial-mfe --typescript --tailwind --app --no-src-dir

# Sales Micro Frontend (Port 3005)
npx create-next-app@latest sales-mfe --typescript --tailwind --app --no-src-dir

# Admin Micro Frontend (Port 3006)
npx create-next-app@latest admin-mfe --typescript --tailwind --app --no-src-dir
```

---

## 📋 **MIGRATION STEPS**

### Phase 1: Setup Infrastructure ✅

#### 1. Update Root package.json
```json
{
  "name": "etelios-erp-monorepo",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "dev:shell": "turbo run dev --filter=shell",
    "dev:crm": "turbo run dev --filter=crm-mfe",
    "dev:hrms": "turbo run dev --filter=hrms-mfe",
    "dev:inventory": "turbo run dev --filter=inventory-mfe",
    "dev:financial": "turbo run dev --filter=financial-mfe",
    "dev:sales": "turbo run dev --filter=sales-mfe",
    "dev:admin": "turbo run dev --filter=admin-mfe",
    "dev:all": "turbo run dev --parallel",
    "build": "turbo run build",
    "build:shell": "turbo run build --filter=shell",
    "lint": "turbo run lint",
    "clean": "turbo run clean && rm -rf node_modules"
  },
  "devDependencies": {
    "turbo": "latest"
  },
  "packageManager": "pnpm@8.0.0"
}
```

#### 2. Configure Ports for Each Micro Frontend

**Shell (Port 3000)** - `packages/shell/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start -p 3000"
  }
}
```

**CRM (Port 3001)** - `packages/crm-mfe/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3001",
    "build": "next build",
    "start": "next start -p 3001"
  }
}
```

**HRMS (Port 3002)** - `packages/hrms-mfe/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3002",
    "build": "next build",
    "start": "next start -p 3002"
  }
}
```

**Inventory (Port 3003)** - `packages/inventory-mfe/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3003",
    "build": "next build",
    "start": "next start -p 3003"
  }
}
```

**Financial (Port 3004)** - `packages/financial-mfe/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3004",
    "build": "next build",
    "start": "next start -p 3004"
  }
}
```

**Sales (Port 3005)** - `packages/sales-mfe/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3005",
    "build": "next build",
    "start": "next start -p 3005"
  }
}
```

**Admin (Port 3006)** - `packages/admin-mfe/package.json`:
```json
{
  "scripts": {
    "dev": "next dev -p 3006",
    "build": "next build",
    "start": "next start -p 3006"
  }
}
```

### Phase 2: Configure Module Federation

#### Shell next.config.js
```javascript
const NextFederationPlugin = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, options) {
    const { isServer } = options;
    
    config.plugins.push(
      new NextFederationPlugin({
        name: 'shell',
        remotes: {
          crm: `crm@http://localhost:3001/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          hrms: `hrms@http://localhost:3002/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          inventory: `inventory@http://localhost:3003/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          financial: `financial@http://localhost:3004/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          sales: `sales@http://localhost:3005/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          admin: `admin@http://localhost:3006/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
          'next': { singleton: true, requiredVersion: false },
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
```

#### CRM Micro Frontend next.config.js
```javascript
const NextFederationPlugin = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'crm',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './CustomersPage': './app/customers/page.tsx',
          './LoyaltyPage': './app/loyalty/page.tsx',
          './AppointmentsPage': './app/appointments/page.tsx',
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
          'next': { singleton: true, requiredVersion: false },
        },
      })
    );

    return config;
  },
};

module.exports = nextConfig;
```

### Phase 3: Move Code to Packages

#### Move Components
```bash
# 1. Extract shared components
mkdir -p packages/shared/src/components/ui
cp -r src/components/ui/* packages/shared/src/components/ui/

# 2. Move CRM pages
mkdir -p packages/crm-mfe/app/customers
cp -r src/app/crm/customers/* packages/crm-mfe/app/customers/

# 3. Move HRMS pages
mkdir -p packages/hrms-mfe/app/employees
cp -r src/app/employees/* packages/hrms-mfe/app/employees/
cp -r src/app/attendance/* packages/hrms-mfe/app/attendance/
cp -r src/app/payroll/* packages/hrms-mfe/app/payroll/

# 4. Move Inventory pages
mkdir -p packages/inventory-mfe/app/products
cp -r src/app/products/* packages/inventory-mfe/app/products/

# 5. Move Financial pages
mkdir -p packages/financial-mfe/app/financial
cp -r src/app/financial/* packages/financial-mfe/app/financial/

# 6. Move Sales pages
mkdir -p packages/sales-mfe/app/sales
cp -r src/app/sales/* packages/sales-mfe/app/sales/

# 7. Move Admin pages
mkdir -p packages/admin-mfe/app/admin
cp -r src/app/admin/* packages/admin-mfe/app/admin/
```

---

## 🧪 **TESTING**

### Test Individual Micro Frontend
```bash
# Test CRM in isolation
cd packages/crm-mfe
pnpm dev

# Access at http://localhost:3001
```

### Test Shell with All Micro Frontends
```bash
# From root directory
pnpm dev:all

# Shell will be at http://localhost:3000
# It will load remote micro frontends dynamically
```

---

## 🚀 **DEPLOYMENT**

### Development
```bash
# Run all micro frontends
pnpm dev:all
```

### Production Build
```bash
# Build all packages
pnpm build

# Start production servers
cd packages/shell && pnpm start &
cd packages/crm-mfe && pnpm start &
cd packages/hrms-mfe && pnpm start &
cd packages/inventory-mfe && pnpm start &
cd packages/financial-mfe && pnpm start &
cd packages/sales-mfe && pnpm start &
cd packages/admin-mfe && pnpm start &
```

### Docker Compose
```yaml
version: '3.8'

services:
  shell:
    build: ./packages/shell
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production

  crm:
    build: ./packages/crm-mfe
    ports:
      - "3001:3001"

  hrms:
    build: ./packages/hrms-mfe
    ports:
      - "3002:3002"

  inventory:
    build: ./packages/inventory-mfe
    ports:
      - "3003:3003"

  financial:
    build: ./packages/financial-mfe
    ports:
      - "3004:3004"

  sales:
    build: ./packages/sales-mfe
    ports:
      - "3005:3005"

  admin:
    build: ./packages/admin-mfe
    ports:
      - "3006:3006"
```

---

## 📊 **PROGRESS TRACKING**

- [ ] Phase 1: Infrastructure Setup
  - [ ] Install PNPM & Turborepo
  - [ ] Create workspace configuration
  - [ ] Setup package structure

- [ ] Phase 2: Shell Application
  - [ ] Create shell app
  - [ ] Configure Module Federation
  - [ ] Setup routing

- [ ] Phase 3: Shared Library
  - [ ] Extract common components
  - [ ] Create shared services
  - [ ] Setup shared state management

- [ ] Phase 4: Micro Frontends
  - [ ] CRM MFE
  - [ ] HRMS MFE
  - [ ] Inventory MFE
  - [ ] Financial MFE
  - [ ] Sales MFE
  - [ ] Admin MFE

- [ ] Phase 5: Integration
  - [ ] Connect all MFEs to shell
  - [ ] Test navigation
  - [ ] Test communication

- [ ] Phase 6: Deployment
  - [ ] Configure CI/CD
  - [ ] Setup Docker
  - [ ] Deploy to production

---

## 🎯 **NEXT STEPS**

1. **Install Dependencies**: Run `npm install -g pnpm` and `pnpm add -Dw turbo`
2. **Create Packages**: Follow Step 3 above to create all packages
3. **Configure Ports**: Update package.json for each micro frontend
4. **Setup Module Federation**: Add next.config.js to each package
5. **Move Code**: Start moving existing code to appropriate packages
6. **Test**: Test each micro frontend individually
7. **Integrate**: Connect all micro frontends to shell
8. **Deploy**: Deploy to production

**Ready to start the migration! 🚀**

