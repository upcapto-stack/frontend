#!/bin/bash

# 🏗️ Etelios ERP - Micro Frontend Setup Script
# This script automates the creation of all micro frontend packages

echo "🚀 Starting Micro Frontend Architecture Setup..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check if PNPM is installed
echo -e "${BLUE}Step 1: Checking PNPM installation...${NC}"
if ! command -v pnpm &> /dev/null; then
    echo -e "${YELLOW}PNPM not found. Installing PNPM...${NC}"
    npm install -g pnpm
    echo -e "${GREEN}✓ PNPM installed successfully${NC}"
else
    echo -e "${GREEN}✓ PNPM is already installed${NC}"
fi
echo ""

# Step 2: Install root dependencies
echo -e "${BLUE}Step 2: Installing root dependencies...${NC}"
pnpm install
echo -e "${GREEN}✓ Root dependencies installed${NC}"
echo ""

# Step 3: Create packages directory
echo -e "${BLUE}Step 3: Creating packages directory structure...${NC}"
mkdir -p packages
echo -e "${GREEN}✓ Packages directory created${NC}"
echo ""

# Step 4: Create Shell Application
echo -e "${BLUE}Step 4: Creating Shell Application (Port 3000)...${NC}"
cd packages
if [ ! -d "shell" ]; then
    npx create-next-app@latest shell --typescript --tailwind --app --no-src-dir --yes
    cd shell
    
    # Update package.json for shell
    cat > package.json << 'EOF'
{
  "name": "shell",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start -p 3000",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "15.5.3",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "lucide-react": "^0.460.0"
  },
  "devDependencies": {
    "@module-federation/nextjs-mf": "^8.0.0",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "autoprefixer": "^10.4.21",
    "eslint": "^9",
    "eslint-config-next": "15.5.3",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.0",
    "typescript": "^5",
    "webpack": "^5.90.0"
  }
}
EOF
    
    cd ..
    echo -e "${GREEN}✓ Shell application created${NC}"
else
    echo -e "${YELLOW}Shell application already exists${NC}"
fi
echo ""

# Step 5: Create Shared Library
echo -e "${BLUE}Step 5: Creating Shared Component Library...${NC}"
if [ ! -d "shared" ]; then
    mkdir -p shared/src/{components/ui,hooks,services,types,utils}
    cd shared
    
    cat > package.json << 'EOF'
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
  },
  "scripts": {
    "dev": "tsc --watch",
    "build": "tsc"
  },
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "lucide-react": "^0.460.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.3.1"
  },
  "devDependencies": {
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "typescript": "^5"
  }
}
EOF
    
    cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "declaration": true,
    "outDir": "./dist",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
EOF
    
    cd ..
    echo -e "${GREEN}✓ Shared library created${NC}"
else
    echo -e "${YELLOW}Shared library already exists${NC}"
fi
echo ""

# Function to create a micro frontend
create_mfe() {
    local name=$1
    local port=$2
    local display_name=$3
    
    echo -e "${BLUE}Creating $display_name Micro Frontend (Port $port)...${NC}"
    
    if [ ! -d "$name" ]; then
        npx create-next-app@latest $name --typescript --tailwind --app --no-src-dir --yes
        cd $name
        
        cat > package.json << EOF
{
  "name": "$name",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p $port",
    "build": "next build",
    "start": "next start -p $port",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "15.5.3",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "lucide-react": "^0.460.0"
  },
  "devDependencies": {
    "@module-federation/nextjs-mf": "^8.0.0",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "autoprefixer": "^10.4.21",
    "eslint": "^9",
    "eslint-config-next": "15.5.3",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.0",
    "typescript": "^5",
    "webpack": "^5.90.0"
  }
}
EOF
        
        cd ..
        echo -e "${GREEN}✓ $display_name created${NC}"
    else
        echo -e "${YELLOW}$display_name already exists${NC}"
    fi
}

# Step 6: Create all Micro Frontends
echo -e "${BLUE}Step 6: Creating Micro Frontend Applications...${NC}"
create_mfe "crm-mfe" 3001 "CRM"
create_mfe "hrms-mfe" 3002 "HRMS"
create_mfe "inventory-mfe" 3003 "Inventory"
create_mfe "financial-mfe" 3004 "Financial"
create_mfe "sales-mfe" 3005 "Sales"
create_mfe "admin-mfe" 3006 "Admin"
echo ""

# Step 7: Go back to root
cd ..

# Step 8: Install all dependencies
echo -e "${BLUE}Step 7: Installing dependencies for all packages...${NC}"
pnpm install
echo -e "${GREEN}✓ All dependencies installed${NC}"
echo ""

# Step 9: Create .env.local template
echo -e "${BLUE}Step 8: Creating environment configuration...${NC}"
cat > .env.local << 'EOF'
# Micro Frontend Configuration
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
EOF
echo -e "${GREEN}✓ Environment configuration created${NC}"
echo ""

# Final message
echo -e "${GREEN}════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ Micro Frontend Architecture Setup Complete!${NC}"
echo -e "${GREEN}════════════════════════════════════════════════════${NC}"
echo ""
echo -e "${BLUE}📦 Created Packages:${NC}"
echo -e "  • Shell Application      (Port 3000)"
echo -e "  • Shared Library"
echo -e "  • CRM Micro Frontend     (Port 3001)"
echo -e "  • HRMS Micro Frontend    (Port 3002)"
echo -e "  • Inventory Micro Frontend (Port 3003)"
echo -e "  • Financial Micro Frontend (Port 3004)"
echo -e "  • Sales Micro Frontend   (Port 3005)"
echo -e "  • Admin Micro Frontend   (Port 3006)"
echo ""
echo -e "${BLUE}🚀 Next Steps:${NC}"
echo -e "  1. Run: ${YELLOW}pnpm dev${NC} to start all micro frontends"
echo -e "  2. Run: ${YELLOW}pnpm dev:shell${NC} to start only shell"
echo -e "  3. Open: ${YELLOW}http://localhost:3000${NC} in your browser"
echo ""
echo -e "${BLUE}📖 Documentation:${NC}"
echo -e "  • See MICRO_FRONTEND_ARCHITECTURE.md for architecture details"
echo -e "  • See MIGRATION_GUIDE.md for migration instructions"
echo ""
echo -e "${GREEN}Happy coding! 🎉${NC}"

