# 🚀 QUICK START GUIDE - Micro Frontend Architecture

## Get Started in 5 Minutes!

---

## ⚡ **Super Quick Start** (Automated)

### Step 1: Make Setup Script Executable
```bash
chmod +x setup-micro-frontends.sh
```

### Step 2: Run Setup Script
```bash
./setup-micro-frontends.sh
```

### Step 3: Start Development
```bash
pnpm dev
```

### Step 4: Open Browser
Open http://localhost:3000

**That's it! You're running a micro frontend architecture! 🎉**

---

## 🔧 **Manual Setup** (If you prefer)

### 1. Install PNPM
```bash
npm install -g pnpm
```

### 2: Install Dependencies
```bash
pnpm install
```

### 3. Create Packages Directory
```bash
mkdir -p packages
```

### 4. Create Shell Application
```bash
cd packages
npx create-next-app@latest shell --typescript --tailwind --app --no-src-dir --yes
cd shell

# Update package.json scripts
npm pkg set scripts.dev="next dev -p 3000"
npm pkg set scripts.start="next start -p 3000"

# Install Module Federation
pnpm add -D @module-federation/nextjs-mf webpack

cd ../..
```

### 5. Create Micro Frontends
```bash
cd packages

# CRM (Port 3001)
npx create-next-app@latest crm-mfe --typescript --tailwind --app --no-src-dir --yes
cd crm-mfe
npm pkg set scripts.dev="next dev -p 3001"
npm pkg set scripts.start="next start -p 3001"
pnpm add -D @module-federation/nextjs-mf webpack
cd ..

# HRMS (Port 3002)
npx create-next-app@latest hrms-mfe --typescript --tailwind --app --no-src-dir --yes
cd hrms-mfe
npm pkg set scripts.dev="next dev -p 3002"
npm pkg set scripts.start="next start -p 3002"
pnpm add -D @module-federation/nextjs-mf webpack
cd ..

# Inventory (Port 3003)
npx create-next-app@latest inventory-mfe --typescript --tailwind --app --no-src-dir --yes
cd inventory-mfe
npm pkg set scripts.dev="next dev -p 3003"
npm pkg set scripts.start="next start -p 3003"
pnpm add -D @module-federation/nextjs-mf webpack
cd ..

# Financial (Port 3004)
npx create-next-app@latest financial-mfe --typescript --tailwind --app --no-src-dir --yes
cd financial-mfe
npm pkg set scripts.dev="next dev -p 3004"
npm pkg set scripts.start="next start -p 3004"
pnpm add -D @module-federation/nextjs-mf webpack
cd ..

# Sales (Port 3005)
npx create-next-app@latest sales-mfe --typescript --tailwind --app --no-src-dir --yes
cd sales-mfe
npm pkg set scripts.dev="next dev -p 3005"
npm pkg set scripts.start="next start -p 3005"
pnpm add -D @module-federation/nextjs-mf webpack
cd ..

# Admin (Port 3006)
npx create-next-app@latest admin-mfe --typescript --tailwind --app --no-src-dir --yes
cd admin-mfe
npm pkg set scripts.dev="next dev -p 3006"
npm pkg set scripts.start="next start -p 3006"
pnpm add -D @module-federation/nextjs-mf webpack
cd ..

cd ../..
```

### 6. Install All Dependencies
```bash
pnpm install
```

### 7. Start Development
```bash
pnpm dev
```

---

## 📋 **Available Commands**

### **Development**
```bash
# Start all micro frontends
pnpm dev

# Start shell only
pnpm dev:shell

# Start CRM only
pnpm dev:crm

# Start HRMS only
pnpm dev:hrms

# Start specific modules
turbo run dev --filter=shell --filter=crm-mfe --parallel
```

### **Production Build**
```bash
# Build all packages
pnpm build

# Build shell only
pnpm build:shell

# Build specific package
turbo run build --filter=crm-mfe
```

### **Start Production**
```bash
# Start all in production mode
pnpm start

# Start individually
cd packages/shell && pnpm start
```

### **Clean**
```bash
# Clean all build artifacts
pnpm clean

# Clean and reinstall
pnpm clean && rm -rf node_modules && pnpm install
```

---

## 🌐 **Access URLs**

Once running, access the applications at:

| Application | URL | Port |
|------------|-----|------|
| **Shell** | http://localhost:3000 | 3000 |
| **CRM** | http://localhost:3001 | 3001 |
| **HRMS** | http://localhost:3002 | 3002 |
| **Inventory** | http://localhost:3003 | 3003 |
| **Financial** | http://localhost:3004 | 3004 |
| **Sales** | http://localhost:3005 | 3005 |
| **Admin** | http://localhost:3006 | 3006 |

---

## 🐳 **Docker Quick Start**

### Build and Run All Services
```bash
# Build all images
docker-compose build

# Start all services
docker-compose up

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

---

## 🧪 **Testing the Setup**

### Test 1: Shell Application
```bash
pnpm dev:shell
# Open http://localhost:3000
# You should see the shell application
```

### Test 2: Individual Micro Frontend
```bash
pnpm dev:crm
# Open http://localhost:3001
# You should see the CRM micro frontend running independently
```

### Test 3: All Together
```bash
pnpm dev
# Open http://localhost:3000
# The shell should load and integrate all micro frontends
```

---

## 🎯 **Next Steps**

1. ✅ **Setup Complete** - Your micro frontend architecture is ready!
2. 📚 **Read Documentation**:
   - `MICRO_FRONTEND_ARCHITECTURE.md` - Architecture details
   - `MIGRATION_GUIDE.md` - Migration instructions
   - `README_MICRO_FRONTEND.md` - Full documentation
3. 🛠️ **Start Building**:
   - Move existing code to appropriate packages
   - Set up Module Federation
   - Implement shared components
4. 🚀 **Deploy**:
   - Configure CI/CD
   - Deploy to production

---

## 🐛 **Common Issues & Solutions**

### Issue: "Port already in use"
```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9

# Or change port in package.json
```

### Issue: "Module not found"
```bash
# Clean install
pnpm clean
rm -rf node_modules
pnpm install
```

### Issue: "Build failing"
```bash
# Clean Turbo cache
turbo run clean
rm -rf .turbo
pnpm build
```

### Issue: "PNPM not found"
```bash
# Install PNPM
npm install -g pnpm

# Verify installation
pnpm --version
```

---

## 📊 **Project Structure**

```
etelios-erp-frontend/
├── packages/
│   ├── shell/          ← Main shell app (Port 3000)
│   ├── shared/         ← Shared components
│   ├── crm-mfe/        ← CRM module (Port 3001)
│   ├── hrms-mfe/       ← HRMS module (Port 3002)
│   ├── inventory-mfe/  ← Inventory module (Port 3003)
│   ├── financial-mfe/  ← Financial module (Port 3004)
│   ├── sales-mfe/      ← Sales module (Port 3005)
│   └── admin-mfe/      ← Admin module (Port 3006)
├── package.json        ← Root workspace config
├── pnpm-workspace.yaml ← PNPM workspaces
├── turbo.json          ← Turborepo config
└── docker-compose.yml  ← Docker deployment
```

---

## ✅ **Checklist**

- [ ] PNPM installed
- [ ] Dependencies installed
- [ ] Packages directory created
- [ ] Shell application created
- [ ] All micro frontends created
- [ ] Development server running
- [ ] Can access http://localhost:3000
- [ ] All ports accessible (3000-3006)

---

## 🎉 **You're All Set!**

Your micro frontend architecture is ready for development!

### **Quick Commands Reminder**
```bash
# Development
pnpm dev

# Build
pnpm build

# Production
pnpm start

# Docker
docker-compose up
```

### **Need Help?**
- 📖 Check `MICRO_FRONTEND_ARCHITECTURE.md`
- 🔧 See `MIGRATION_GUIDE.md`
- 🐛 Review troubleshooting section above

**Happy Coding! 🚀**

