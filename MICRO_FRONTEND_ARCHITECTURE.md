# 🏗️ MICRO FRONTEND ARCHITECTURE
## Etelios ERP - Micro Frontend Implementation Guide

---

## 📋 **EXECUTIVE SUMMARY**

This document outlines the complete migration from a monolithic Next.js frontend to a **Micro Frontend Architecture** using Module Federation and independent applications.

### **Key Benefits**
- ✅ **Independent Deployment**: Deploy modules separately
- ✅ **Team Autonomy**: Different teams can work on different micro frontends
- ✅ **Technology Flexibility**: Use different versions/technologies per module
- ✅ **Scalability**: Scale individual micro frontends independently
- ✅ **Faster Build Times**: Build only what changed
- ✅ **Isolated Testing**: Test micro frontends in isolation

---

## 🏗️ **ARCHITECTURE OVERVIEW**

### **Micro Frontend Structure**
```
┌─────────────────────────────────────────────────────────────┐
│                      SHELL APPLICATION                       │
│              (Host/Container - Port 3000)                   │
│  - Authentication                                           │
│  - Routing Orchestration                                    │
│  - Shared Navigation                                        │
│  - Global State Management                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓ ↓ ↓ ↓ ↓
    ┌──────────┬──────────┬──────────┬──────────┬──────────┐
    │          │          │          │          │          │
    ▼          ▼          ▼          ▼          ▼          ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  CRM   │ │  HRMS  │ │INVENTORY│ │FINANCIAL│ │ SALES  │ │ ADMIN  │
│ MFE    │ │  MFE   │ │  MFE   │ │  MFE   │ │  MFE   │ │  MFE   │
│:3001   │ │:3002   │ │:3003   │ │:3004   │ │:3005   │ │:3006   │
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘
```

### **Communication Pattern**
```
┌─────────────────────────────────────────────────────────────┐
│                    COMMUNICATION LAYER                      │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Event Bus    │  │ Shared State │  │ Custom Events│     │
│  │ (PubSub)     │  │ (Redux)      │  │ (Window)     │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 **PROJECT STRUCTURE**

```
etelios-erp-frontend/
│
├── packages/
│   │
│   ├── shell/                    # Shell/Host Application (Port 3000)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── login/page.tsx
│   │   │   ├── components/
│   │   │   │   ├── Navigation.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Header.tsx
│   │   │   ├── contexts/
│   │   │   │   ├── AuthContext.tsx
│   │   │   │   └── TenantContext.tsx
│   │   │   └── utils/
│   │   │       └── moduleLoader.ts
│   │   ├── next.config.js        # Module Federation Host Config
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── shared/                   # Shared Component Library
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── ui/
│   │   │   │   │   ├── Button.tsx
│   │   │   │   │   ├── Input.tsx
│   │   │   │   │   ├── Card.tsx
│   │   │   │   │   └── Table.tsx
│   │   │   │   └── layout/
│   │   │   │       ├── Container.tsx
│   │   │   │       └── Grid.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.ts
│   │   │   │   ├── useTenant.ts
│   │   │   │   └── useAPI.ts
│   │   │   ├── services/
│   │   │   │   └── apiService.ts
│   │   │   ├── types/
│   │   │   │   └── index.ts
│   │   │   └── utils/
│   │   │       └── helpers.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── crm-mfe/                 # CRM Micro Frontend (Port 3001)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── customers/
│   │   │   │   ├── loyalty/
│   │   │   │   └── appointments/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── next.config.js       # Module Federation Remote Config
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── hrms-mfe/                # HRMS Micro Frontend (Port 3002)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── employees/
│   │   │   │   ├── attendance/
│   │   │   │   ├── payroll/
│   │   │   │   └── leaves/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── inventory-mfe/           # Inventory Micro Frontend (Port 3003)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── products/
│   │   │   │   ├── stock/
│   │   │   │   ├── warehouse/
│   │   │   │   └── transfers/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── financial-mfe/           # Financial Micro Frontend (Port 3004)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── accounting/
│   │   │   │   ├── invoices/
│   │   │   │   ├── expenses/
│   │   │   │   └── reports/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── sales-mfe/               # Sales Micro Frontend (Port 3005)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── orders/
│   │   │   │   ├── pos/
│   │   │   │   ├── quotations/
│   │   │   │   └── analytics/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── admin-mfe/               # Admin Micro Frontend (Port 3006)
│       ├── src/
│       │   ├── app/
│       │   │   ├── settings/
│       │   │   ├── users/
│       │   │   ├── roles/
│       │   │   └── tenants/
│       │   ├── components/
│       │   ├── services/
│       │   └── types/
│       ├── next.config.js
│       ├── package.json
│       └── tsconfig.json
│
├── package.json                 # Root workspace configuration
├── pnpm-workspace.yaml          # PNPM workspace config
├── turbo.json                   # Turborepo configuration
└── tsconfig.json                # Root TypeScript config
```

---

## 🔧 **IMPLEMENTATION PLAN**

### **Phase 1: Setup Infrastructure (Week 1)**

#### 1.1 Convert to Monorepo
```bash
# Install PNPM (better for monorepos)
npm install -g pnpm

# Initialize workspace
pnpm init

# Install Turborepo for build orchestration
pnpm add -Dw turbo
```

#### 1.2 Create Workspace Structure
```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
```

#### 1.3 Setup Turborepo
```json
// turbo.json
{
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "outputs": []
    }
  }
}
```

### **Phase 2: Create Shell Application (Week 1-2)**

#### 2.1 Shell Application Setup
```bash
# Create shell app
cd packages
npx create-next-app@latest shell --typescript --tailwind
```

#### 2.2 Configure Module Federation
```javascript
// packages/shell/next.config.js
const NextFederationPlugin = require('@module-federation/nextjs-mf');

module.exports = {
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'shell',
        remotes: {
          crm: `crm@http://localhost:3001/_next/static/${options.isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          hrms: `hrms@http://localhost:3002/_next/static/${options.isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          inventory: `inventory@http://localhost:3003/_next/static/${options.isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          financial: `financial@http://localhost:3004/_next/static/${options.isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          sales: `sales@http://localhost:3005/_next/static/${options.isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
          admin: `admin@http://localhost:3006/_next/static/${options.isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
        },
      })
    );
    return config;
  },
};
```

### **Phase 3: Create Shared Library (Week 2)**

#### 3.1 Shared Components Setup
```bash
cd packages
mkdir shared
cd shared
pnpm init
```

#### 3.2 Shared Package Configuration
```json
// packages/shared/package.json
{
  "name": "@etelios/shared",
  "version": "1.0.0",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    "./components": "./src/components/index.ts",
    "./hooks": "./src/hooks/index.ts",
    "./services": "./src/services/index.ts",
    "./types": "./src/types/index.ts",
    "./utils": "./src/utils/index.ts"
  }
}
```

### **Phase 4: Create Micro Frontends (Week 3-4)**

#### 4.1 CRM Micro Frontend
```bash
cd packages
npx create-next-app@latest crm-mfe --typescript --tailwind
```

#### 4.2 CRM Module Federation Config
```javascript
// packages/crm-mfe/next.config.js
const NextFederationPlugin = require('@module-federation/nextjs-mf');

module.exports = {
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'crm',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './customers': './src/app/customers/page.tsx',
          './loyalty': './src/app/loyalty/page.tsx',
          './appointments': './src/app/appointments/page.tsx',
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
        },
      })
    );
    return config;
  },
};
```

#### 4.3 Repeat for Other Micro Frontends
- HRMS (Port 3002)
- Inventory (Port 3003)
- Financial (Port 3004)
- Sales (Port 3005)
- Admin (Port 3006)

### **Phase 5: Setup Communication (Week 5)**

#### 5.1 Event Bus Implementation
```typescript
// packages/shared/src/services/eventBus.ts
class EventBus {
  private events: Map<string, Function[]> = new Map();

  subscribe(event: string, callback: Function) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)!.push(callback);
  }

  publish(event: string, data: any) {
    if (this.events.has(event)) {
      this.events.get(event)!.forEach(callback => callback(data));
    }
  }

  unsubscribe(event: string, callback: Function) {
    if (this.events.has(event)) {
      const callbacks = this.events.get(event)!;
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }
}

export const eventBus = new EventBus();
```

#### 5.2 Shared State Management
```typescript
// packages/shared/src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';

export const createSharedStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      tenant: tenantReducer,
      theme: themeReducer,
    },
  });
};

// Share store instance across micro frontends
if (typeof window !== 'undefined') {
  (window as any).__SHARED_STORE__ = (window as any).__SHARED_STORE__ || createSharedStore();
}

export const sharedStore = typeof window !== 'undefined' ? (window as any).__SHARED_STORE__ : null;
```

### **Phase 6: Routing Configuration (Week 5)**

#### 6.1 Shell Router
```typescript
// packages/shell/src/app/layout.tsx
'use client'

import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';

const microFrontends = {
  '/crm': dynamic(() => import('crm/customers'), { ssr: false }),
  '/hrms': dynamic(() => import('hrms/employees'), { ssr: false }),
  '/inventory': dynamic(() => import('inventory/products'), { ssr: false }),
  '/financial': dynamic(() => import('financial/dashboard'), { ssr: false }),
  '/sales': dynamic(() => import('sales/orders'), { ssr: false }),
  '/admin': dynamic(() => import('admin/settings'), { ssr: false }),
};

export default function RootLayout({ children }) {
  const pathname = usePathname();
  
  // Find matching micro frontend
  const MicroFrontend = Object.entries(microFrontends).find(([path]) => 
    pathname.startsWith(path)
  )?.[1];

  return (
    <html lang="en">
      <body>
        <Navigation />
        <Sidebar />
        <main>
          {MicroFrontend ? <MicroFrontend /> : children}
        </main>
      </body>
    </html>
  );
}
```

---

## 🚀 **DEPLOYMENT STRATEGY**

### **Development Mode**
```json
// package.json (root)
{
  "scripts": {
    "dev": "turbo run dev",
    "dev:shell": "turbo run dev --filter=shell",
    "dev:crm": "turbo run dev --filter=crm-mfe",
    "dev:hrms": "turbo run dev --filter=hrms-mfe",
    "dev:all": "turbo run dev --parallel"
  }
}
```

### **Production Build**
```bash
# Build all micro frontends
turbo run build

# Deploy individually
cd packages/shell && pnpm build && pnpm start
cd packages/crm-mfe && pnpm build && pnpm start
cd packages/hrms-mfe && pnpm build && pnpm start
# ... etc
```

### **Docker Deployment**
```dockerfile
# Dockerfile for each micro frontend
FROM node:18-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3001
CMD ["node", "server.js"]
```

---

## 📊 **BENEFITS vs CHALLENGES**

### **Benefits**
✅ **Independent Deployment**: Deploy CRM without affecting HRMS
✅ **Team Autonomy**: 6 teams can work independently
✅ **Technology Flexibility**: Different Next.js versions possible
✅ **Scalability**: Scale individual modules
✅ **Faster Builds**: Build only changed modules
✅ **Isolated Testing**: Test in isolation
✅ **Better CI/CD**: Parallel builds and deployments

### **Challenges**
⚠️ **Increased Complexity**: More infrastructure to manage
⚠️ **Communication Overhead**: Need proper event bus/state management
⚠️ **Shared Dependencies**: Managing versions across modules
⚠️ **Testing**: Integration testing becomes complex
⚠️ **Monitoring**: Need to monitor multiple applications
⚠️ **Initial Setup**: Takes time to set up properly

---

## 🎯 **MIGRATION STRATEGY**

### **Step-by-Step Migration**
1. ✅ Create monorepo structure
2. ✅ Extract shared components to shared library
3. ✅ Create shell application
4. ✅ Move CRM module to crm-mfe
5. ✅ Test CRM in isolation
6. ✅ Integrate CRM with shell
7. ✅ Repeat for HRMS, Inventory, Financial, Sales, Admin
8. ✅ Set up CI/CD pipelines
9. ✅ Deploy to production

---

## 🔒 **SECURITY CONSIDERATIONS**

1. **CORS Configuration**: Configure proper CORS for module federation
2. **Authentication**: Share auth state across micro frontends
3. **API Security**: Each micro frontend uses same API tokens
4. **Content Security Policy**: Configure CSP for remote modules
5. **Dependency Security**: Regular security audits

---

## 📈 **MONITORING & OBSERVABILITY**

```typescript
// Performance monitoring for micro frontends
const monitorMicroFrontend = (name: string) => {
  performance.mark(`${name}-start`);
  
  return () => {
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);
    
    const measure = performance.getEntriesByName(name)[0];
    console.log(`${name} loaded in ${measure.duration}ms`);
  };
};
```

---

## 🎉 **CONCLUSION**

This micro frontend architecture provides a scalable, maintainable, and flexible solution for the Etelios ERP system. Each module can be developed, tested, and deployed independently while maintaining a cohesive user experience.

**Ready to start building! 🚀**

