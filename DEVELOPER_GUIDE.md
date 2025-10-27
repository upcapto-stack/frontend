# 🚀 ETELIOS FRONTEND - DEVELOPER GUIDE

**Version:** 1.0.0  
**Last Updated:** October 11, 2025  
**Architecture:** Micro-Frontend with Module Federation  

---

## 📚 TABLE OF CONTENTS

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Development Workflow](#development-workflow)
4. [Component Library](#component-library)
5. [API Integration](#api-integration)
6. [Testing](#testing)
7. [Deployment](#deployment)
8. [Best Practices](#best-practices)

---

## 🚀 GETTING STARTED

### Prerequisites
- Node.js 18+
- PNPM 8.0.0+
- Git

### Installation

```bash
# Clone repository
git clone <repository-url>
cd hrms-frontend

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Available Commands

```bash
# Development
pnpm dev              # Start all micro-frontends
pnpm dev:shell        # Start shell only (port 3000)
pnpm dev:crm          # Start CRM MFE (port 3001)
pnpm dev:hrms         # Start HRMS MFE (port 3002)
pnpm dev:inventory    # Start Inventory MFE (port 3003)
pnpm dev:financial    # Start Financial MFE (port 3004)
pnpm dev:sales        # Start Sales MFE (port 3005)
pnpm dev:admin        # Start Admin MFE (port 3006)

# Build
pnpm build            # Build all packages
pnpm build:shell      # Build shell only

# Testing
pnpm test             # Run unit tests
pnpm test:e2e         # Run E2E tests
pnpm test:watch       # Watch mode

# Linting
pnpm lint             # Lint all packages

# Storybook
pnpm storybook        # Start Storybook
pnpm build-storybook  # Build Storybook

# Utilities
pnpm clean            # Clean all node_modules
```

---

## 📁 PROJECT STRUCTURE

```
hrms-frontend/
├── packages/
│   ├── shell/              # Host application (Port 3000)
│   │   ├── app/            # Next.js App Router
│   │   │   ├── catalog/    # Catalog management
│   │   │   ├── orders/     # Order management
│   │   │   ├── inventory/  # Inventory tracking
│   │   │   ├── crm/        # CRM & customers
│   │   │   ├── finance/    # Finance & GST
│   │   │   ├── hr/         # HR & attendance
│   │   │   ├── procurement/# Procurement & POs
│   │   │   ├── pos/        # Point of Sale
│   │   │   ├── storefront/ # E-commerce
│   │   │   ├── customer/   # Customer portal
│   │   │   ├── optical/    # Optical vertical
│   │   │   ├── grocery/    # Grocery vertical
│   │   │   └── qsr/        # Restaurant vertical
│   │   ├── components/
│   │   │   ├── layout/     # Layout components
│   │   │   ├── shared/     # Shared components
│   │   │   └── ui/         # UI primitives
│   │   ├── lib/            # Utilities & helpers
│   │   │   ├── api-client.ts      # API integration
│   │   │   ├── mfe-loader.tsx     # MFE dynamic loading
│   │   │   ├── performance.ts     # Performance utils
│   │   │   ├── responsive.ts      # Responsive helpers
│   │   │   └── accessibility.ts   # A11y utilities
│   │   ├── hooks/          # Custom React hooks
│   │   ├── contexts/       # React contexts
│   │   └── types/          # TypeScript types
│   │
│   ├── crm-mfe/            # CRM Micro-Frontend
│   ├── hrms-mfe/           # HRMS Micro-Frontend
│   ├── inventory-mfe/      # Inventory Micro-Frontend
│   ├── financial-mfe/      # Financial Micro-Frontend
│   ├── sales-mfe/          # Sales Micro-Frontend
│   ├── admin-mfe/          # Admin Micro-Frontend
│   └── shared/             # Shared library
│
├── public/                 # Static assets
├── package.json            # Root package.json
├── pnpm-workspace.yaml     # PNPM workspace config
├── turbo.json              # Turborepo config
└── tsconfig.json           # TypeScript config
```

---

## 🛠️ DEVELOPMENT WORKFLOW

### Creating a New Page

```tsx
// 1. Create file: app/your-module/page.tsx
'use client'

import { useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import DataGrid from '../../components/shared/DataGrid'
import { Card, CardContent } from '../../components/ui/card'

export default function YourModulePage() {
  const [data, setData] = useState([])

  return (
    <AdminLayout>
      <div className="p-6">
        <h1>Your Module</h1>
        <DataGrid columns={columns} data={data} />
      </div>
    </AdminLayout>
  )
}
```

### Using Shared Components

```tsx
// Import from shared components
import DataGrid from '@/components/shared/DataGrid'
import { ProductDrawer } from '@/components/shared/EntityDrawer'
import Timeline from '@/components/shared/Timeline'
import NotificationCenter from '@/components/shared/NotificationCenter'
import SmartSearch from '@/components/shared/SmartSearch'
```

### Styling Guidelines

```tsx
// Use Tailwind utility classes
<div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/10">
  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Title
  </h1>
</div>

// Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Content */}
</div>

// Dark mode support
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  {/* Content */}
</div>
```

---

## 🧩 COMPONENT LIBRARY

### DataGrid

Enterprise-grade table with sorting, filtering, pagination, and export.

```tsx
import DataGrid from '@/components/shared/DataGrid'

const columns = [
  {
    key: 'name',
    header: 'Name',
    sortable: true,
    render: (value, row) => <strong>{value}</strong>
  },
  {
    key: 'email',
    header: 'Email',
    sortable: true
  }
]

<DataGrid
  columns={columns}
  data={data}
  pageSize={10}
  selectable={true}
  exportable={true}
  searchable={true}
  onView={(row) => console.log('View:', row)}
  onEdit={(row) => console.log('Edit:', row)}
  onDelete={(row) => console.log('Delete:', row)}
/>
```

### Entity Drawers

Slide-in panels for entity details.

```tsx
import EntityDrawer, { ProductDrawer, OrderDrawer, CustomerDrawer } from '@/components/shared/EntityDrawer'

<ProductDrawer
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  product={selectedProduct}
/>
```

### Timeline

Activity and audit log display.

```tsx
import Timeline from '@/components/shared/Timeline'

const events = [
  {
    id: '1',
    type: 'success',
    title: 'Order created',
    description: 'Order #123 placed',
    timestamp: '2 hours ago',
    user: 'John Doe',
    icon: 'check'
  }
]

<Timeline events={events} />
```

### Notification Center

Real-time notifications system.

```tsx
import NotificationCenter, { useNotifications } from '@/components/shared/NotificationCenter'

function MyComponent() {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useNotifications()

  return (
    <NotificationCenter
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      notifications={notifications}
      onMarkAsRead={markAsRead}
      onMarkAllAsRead={markAllAsRead}
      onDelete={deleteNotification}
    />
  )
}
```

### Smart Search

Global search with keyboard shortcuts.

```tsx
import SmartSearch from '@/components/shared/SmartSearch'

<SmartSearch
  isOpen={searchOpen}
  onClose={() => setSearchOpen(false)}
/>

// Triggered by Cmd+K or Ctrl+K
```

---

## 🔌 API INTEGRATION

### Using the API Client

```tsx
import api from '@/lib/api-client'

// Get products
const products = await api.catalog.getProducts({ category: 'eyeglasses' })

// Create order
const order = await api.orders.createOrder({
  customerId: '123',
  items: [{ sku: 'SKU-001', quantity: 2 }]
})

// Update inventory
await api.inventory.updateStock('SKU-001', { quantity: 100 })
```

### API Client Features

- ✅ Automatic authentication (JWT)
- ✅ Tenant context propagation
- ✅ Retry logic with exponential backoff
- ✅ Offline request queueing
- ✅ Idempotency keys
- ✅ Error handling

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_CRM_MFE_URL=http://localhost:3001
NEXT_PUBLIC_HRMS_MFE_URL=http://localhost:3002
NEXT_PUBLIC_INVENTORY_MFE_URL=http://localhost:3003
NEXT_PUBLIC_FINANCIAL_MFE_URL=http://localhost:3004
NEXT_PUBLIC_SALES_MFE_URL=http://localhost:3005
NEXT_PUBLIC_ADMIN_MFE_URL=http://localhost:3006
```

---

## 🧪 TESTING

### Unit Tests

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test:coverage
```

Example test:

```tsx
import { render, screen } from '@testing-library/react'
import DataGrid from '@/components/shared/DataGrid'

test('renders data grid', () => {
  render(<DataGrid columns={columns} data={data} />)
  expect(screen.getByText('Name')).toBeInTheDocument()
})
```

### E2E Tests

```bash
# Run E2E tests
pnpm test:e2e

# UI mode
pnpm test:e2e:ui

# Specific browser
pnpm test:e2e --project=chromium
```

Example E2E test:

```ts
import { test, expect } from '@playwright/test'

test('should login successfully', async ({ page }) => {
  await page.goto('/login')
  await page.fill('input[type="email"]', 'user@example.com')
  await page.fill('input[type="password"]', 'password')
  await page.click('button[type="submit"]')
  await expect(page).toHaveURL('/dashboard')
})
```

---

## 🚀 DEPLOYMENT

### Build for Production

```bash
# Build all packages
pnpm build

# Build specific package
pnpm build:shell
```

### Docker Deployment

```bash
# Build Docker image
docker build -t etelios-shell:latest .

# Run container
docker run -p 3000:3000 etelios-shell:latest
```

### Vercel/Netlify

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

---

## 💡 BEST PRACTICES

### 1. Component Organization

```tsx
// ✅ Good
components/
├── shared/           # Reusable across all pages
├── layout/           # Layout components
└── ui/               # UI primitives

// ❌ Avoid
components/
└── everything.tsx    # Don't put everything in one file
```

### 2. State Management

```tsx
// ✅ Good - Local state for UI
const [isOpen, setIsOpen] = useState(false)

// ✅ Good - API data with React Query
const { data, isLoading } = useQuery(['products'], api.catalog.getProducts)

// ❌ Avoid - Redux for simple UI state
```

### 3. Performance

```tsx
// ✅ Good - Lazy load heavy components
const HeavyComponent = lazy(() => import('./HeavyComponent'))

// ✅ Good - Memoize expensive calculations
const total = useMemo(() => calculateTotal(items), [items])

// ❌ Avoid - Inline object/array creation in render
<Component data={{}} /> // Creates new object every render
```

### 4. Accessibility

```tsx
// ✅ Good - Proper ARIA labels
<button aria-label="Close dialog" onClick={onClose}>
  <X className="h-4 w-4" />
</button>

// ✅ Good - Keyboard navigation
<div role="menu" onKeyDown={handleKeyDown}>

// ❌ Avoid - Missing alt text
<img src="..." /> // Missing alt attribute
```

### 5. TypeScript

```tsx
// ✅ Good - Proper typing
interface User {
  id: string
  name: string
  email: string
}

function UserCard({ user }: { user: User }) {
  return <div>{user.name}</div>
}

// ❌ Avoid - Using 'any'
function processData(data: any) {} // Use proper types
```

---

## 📦 MODULE-SPECIFIC GUIDES

### Catalog Management
- File: `/app/catalog/products/page.tsx`
- Features: Grid/List view, filters, search, bulk actions
- API: `api.catalog.*`

### Orders Management
- File: `/app/orders/page.tsx`
- Features: Multi-status, tracking, refunds
- API: `api.orders.*`

### Inventory Management
- File: `/app/inventory/stock/page.tsx`
- Features: Multi-warehouse, transfers, GRN
- API: `api.inventory.*`

### CRM Dashboard
- File: `/app/crm/customers/page.tsx`
- Features: Customer 360, segments, lifetime value
- API: `api.customers.*`

### POS Terminal
- File: `/app/pos/page.tsx`
- Features: Offline-first, barcode, multi-payment
- Offline: IndexedDB + Service Worker

### Optical Pack
- Rx Capture: `/app/optical/rx-capture/page.tsx`
- Lens Wizard: `/app/optical/lens-wizard/page.tsx`
- LIMS: `/app/optical/lims/page.tsx`

### Grocery Pack
- Batch/Expiry: `/app/grocery/batch-expiry/page.tsx`
- Weighted Items: `/app/grocery/weighted-items/page.tsx`

### QSR Pack
- Kitchen Display: `/app/qsr/kitchen-display/page.tsx`
- Table Service: `/app/qsr/table-service/page.tsx`
- Combos: `/app/qsr/combos/page.tsx`

---

## 🔧 TROUBLESHOOTING

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 pnpm dev:shell
```

#### Module Not Found
```bash
# Clear cache and reinstall
pnpm clean
pnpm install
```

#### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
pnpm dev
```

---

## 📞 SUPPORT

### Resources
- Documentation: `/docs`
- Storybook: `http://localhost:6006`
- API Docs: `http://localhost:8000/api/docs`

### Contact
- Email: dev@etelios.com
- Slack: #etelios-dev

---

## 📝 CHANGELOG

### Version 1.0.0 (October 11, 2025)
- ✅ Initial release
- ✅ 30 modules built
- ✅ 3 vertical packs complete
- ✅ Full test coverage setup
- ✅ Storybook documentation

---

**Built with ❤️ by the Etelios Team**

