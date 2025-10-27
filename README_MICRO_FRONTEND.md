# 🏗️ Etelios ERP - Micro Frontend Architecture

A modern, scalable Enterprise Resource Planning system built with **Micro Frontend Architecture** using Next.js, Module Federation, and Turborepo.

---

## 📋 **Overview**

This project implements a **Micro Frontend Architecture** that allows independent development, testing, and deployment of different ERP modules.

### **Architecture Highlights**
- ✅ **7 Independent Applications** (1 Shell + 6 Micro Frontends)
- ✅ **Module Federation** for runtime integration
- ✅ **Turborepo** for build orchestration
- ✅ **PNPM Workspaces** for efficient dependency management
- ✅ **Shared Component Library** for consistency
- ✅ **Multi-Tenant Support** with white-label branding
- ✅ **Independent Deployment** of each module

---

## 🏗️ **Project Structure**

```
etelios-erp-frontend/
│
├── packages/
│   ├── shell/                    # Shell/Host Application (Port 3000)
│   ├── shared/                   # Shared Component Library
│   ├── crm-mfe/                  # CRM Micro Frontend (Port 3001)
│   ├── hrms-mfe/                 # HRMS Micro Frontend (Port 3002)
│   ├── inventory-mfe/            # Inventory Micro Frontend (Port 3003)
│   ├── financial-mfe/            # Financial Micro Frontend (Port 3004)
│   ├── sales-mfe/                # Sales Micro Frontend (Port 3005)
│   └── admin-mfe/                # Admin Micro Frontend (Port 3006)
│
├── package.json                  # Root workspace configuration
├── pnpm-workspace.yaml           # PNPM workspace config
├── turbo.json                    # Turborepo configuration
├── setup-micro-frontends.sh      # Automated setup script
└── docker-compose.yml            # Docker deployment config
```

---

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+ installed
- NPM or PNPM installed

### **Option 1: Automated Setup (Recommended)**

```bash
# Make the setup script executable
chmod +x setup-micro-frontends.sh

# Run the setup script
./setup-micro-frontends.sh
```

This script will:
1. Install PNPM (if not installed)
2. Create all package directories
3. Set up all micro frontends
4. Install dependencies
5. Create environment configuration

### **Option 2: Manual Setup**

#### Step 1: Install PNPM
```bash
npm install -g pnpm
```

#### Step 2: Install Dependencies
```bash
pnpm install
```

#### Step 3: Create Packages
Follow the instructions in `MIGRATION_GUIDE.md`

---

## 💻 **Development**

### **Start All Micro Frontends**
```bash
pnpm dev
```

This will start all applications in parallel:
- Shell: http://localhost:3000
- CRM: http://localhost:3001
- HRMS: http://localhost:3002
- Inventory: http://localhost:3003
- Financial: http://localhost:3004
- Sales: http://localhost:3005
- Admin: http://localhost:3006

### **Start Individual Micro Frontend**
```bash
# Shell only
pnpm dev:shell

# CRM only
pnpm dev:crm

# HRMS only
pnpm dev:hrms

# And so on...
```

### **Start Specific Modules**
```bash
# Start shell + CRM + HRMS
turbo run dev --filter=shell --filter=crm-mfe --filter=hrms-mfe --parallel
```

---

## 🏭 **Production Build**

### **Build All Packages**
```bash
pnpm build
```

### **Build Specific Package**
```bash
# Build shell only
pnpm build:shell

# Build specific micro frontend
turbo run build --filter=crm-mfe
```

### **Start Production Servers**
```bash
# Start all in parallel
pnpm start

# Start individually
cd packages/shell && pnpm start
cd packages/crm-mfe && pnpm start
```

---

## 🐳 **Docker Deployment**

### **Build Docker Images**
```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build shell
```

### **Run with Docker Compose**
```bash
# Start all services
docker-compose up

# Start specific services
docker-compose up shell crm hrms

# Start in detached mode
docker-compose up -d
```

### **Stop Services**
```bash
docker-compose down
```

---

## 📦 **Package Details**

### **Shell Application (Port 3000)**
- **Purpose**: Host/orchestrator for all micro frontends
- **Responsibilities**:
  - Authentication
  - Global navigation
  - Route management
  - Module loading
  - Shared state management

### **Shared Library**
- **Purpose**: Common components and utilities
- **Contains**:
  - UI Components (Button, Input, Card, etc.)
  - Custom Hooks (useAuth, useTenant, useAPI)
  - Services (API Service, Event Bus)
  - Type Definitions
  - Utility Functions

### **CRM Micro Frontend (Port 3001)**
- Customer Management
- Loyalty Programs
- Appointments
- Contact Management

### **HRMS Micro Frontend (Port 3002)**
- Employee Management
- Attendance Tracking
- Payroll Processing
- Leave Management
- Performance Reviews

### **Inventory Micro Frontend (Port 3003)**
- Product Management
- Stock Management
- Warehouse Management
- Stock Transfers
- Inventory Reports

### **Financial Micro Frontend (Port 3004)**
- Accounting
- Invoicing
- Expense Management
- Financial Reports
- Tax Management

### **Sales Micro Frontend (Port 3005)**
- Order Management
- POS System
- Quotations
- Sales Analytics
- Customer Orders

### **Admin Micro Frontend (Port 3006)**
- System Settings
- User Management
- Role Management
- Tenant Management
- System Configuration

---

## 🔧 **Configuration**

### **Module Federation**

Each micro frontend exposes its pages/components via Module Federation:

```javascript
// Example: CRM next.config.js
const NextFederationPlugin = require('@module-federation/nextjs-mf');

module.exports = {
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'crm',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './CustomersPage': './app/customers/page.tsx',
          './LoyaltyPage': './app/loyalty/page.tsx',
        },
        shared: {
          react: { singleton: true },
          'react-dom': { singleton: true },
        },
      })
    );
    return config;
  },
};
```

### **Environment Variables**

Create `.env.local` in the root:

```env
# Micro Frontend URLs
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NEXT_PUBLIC_CRM_URL=http://localhost:3001
NEXT_PUBLIC_HRMS_URL=http://localhost:3002
NEXT_PUBLIC_INVENTORY_URL=http://localhost:3003
NEXT_PUBLIC_FINANCIAL_URL=http://localhost:3004
NEXT_PUBLIC_SALES_URL=http://localhost:3005
NEXT_PUBLIC_ADMIN_URL=http://localhost:3006

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000

# Feature Flags
NEXT_PUBLIC_ENABLE_MODULE_FEDERATION=true
```

---

## 🧪 **Testing**

### **Test Individual Micro Frontend**
```bash
cd packages/crm-mfe
pnpm dev

# Access at http://localhost:3001
```

### **Test Integration**
```bash
# Start all micro frontends
pnpm dev

# Access shell at http://localhost:3000
# It will load all micro frontends dynamically
```

---

## 📊 **Monitoring & Performance**

### **Build Performance**
```bash
# Analyze build cache
turbo run build --summarize

# Force clean build
turbo run build --force
```

### **Bundle Analysis**
```bash
cd packages/shell
ANALYZE=true pnpm build
```

---

## 🔄 **Migration from Monolithic**

See `MIGRATION_GUIDE.md` for detailed instructions on migrating from the monolithic architecture.

### **Migration Steps Summary**:
1. ✅ Set up monorepo structure
2. ✅ Create shell application
3. ✅ Extract shared components
4. ✅ Create micro frontend packages
5. ✅ Move module code to respective packages
6. ✅ Set up Module Federation
7. ✅ Test integration
8. ✅ Deploy

---

## 🎯 **Best Practices**

### **Development**
- **Isolate Features**: Each micro frontend should be independently testable
- **Shared Dependencies**: Use shared library for common components
- **Version Control**: Keep dependency versions in sync
- **Communication**: Use event bus for cross-module communication

### **Deployment**
- **Independent Deploy**: Deploy micro frontends independently
- **Version Compatibility**: Ensure backward compatibility
- **Health Checks**: Implement health checks for each service
- **Monitoring**: Monitor each micro frontend separately

### **Performance**
- **Code Splitting**: Use dynamic imports
- **Lazy Loading**: Load micro frontends on demand
- **Caching**: Configure proper caching strategies
- **Bundle Size**: Keep bundles small and optimized

---

## 📚 **Documentation**

- **[Architecture Guide](./MICRO_FRONTEND_ARCHITECTURE.md)** - Complete architecture documentation
- **[Migration Guide](./MIGRATION_GUIDE.md)** - Step-by-step migration instructions
- **[API Documentation](./API_DOCUMENTATION.md)** - API integration guide
- **[Deployment Guide](./DEPLOYMENT_GUIDE.md)** - Production deployment instructions

---

## 🤝 **Contributing**

1. Create a feature branch
2. Make changes in the appropriate package
3. Test locally with `pnpm dev`
4. Build to ensure no errors: `pnpm build`
5. Create pull request

---

## 📈 **Roadmap**

- [x] Monorepo setup
- [x] Shell application
- [x] Shared component library
- [ ] CRM micro frontend implementation
- [ ] HRMS micro frontend implementation
- [ ] Inventory micro frontend implementation
- [ ] Financial micro frontend implementation
- [ ] Sales micro frontend implementation
- [ ] Admin micro frontend implementation
- [ ] Module Federation configuration
- [ ] CI/CD pipeline
- [ ] Production deployment

---

## 🐛 **Troubleshooting**

### **Port Already in Use**
```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9
```

### **Module Not Found**
```bash
# Clean and reinstall
pnpm clean
rm -rf node_modules
pnpm install
```

### **Build Errors**
```bash
# Clean Turbo cache
turbo run clean
rm -rf .turbo
pnpm build
```

---

## 📄 **License**

Proprietary - Etelios ERP System

---

## 👥 **Team**

- **Architecture**: Micro Frontend Architecture Team
- **Development**: Etelios Development Team
- **Maintenance**: DevOps Team

---

## 🎉 **Getting Help**

- **Documentation**: Check `MICRO_FRONTEND_ARCHITECTURE.md`
- **Migration**: See `MIGRATION_GUIDE.md`
- **Issues**: Create an issue in the repository

---

**Built with ❤️ using Next.js, Module Federation, and Turborepo**

