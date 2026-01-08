# 🚀 PRODUCTION ENVIRONMENT SETUP GUIDE

Complete guide for setting up HRMS Frontend in production (Azure App Services, Docker, or any cloud platform).

---

## 📋 TABLE OF CONTENTS

1. [Required Environment Variables](#required-environment-variables)
2. [Azure App Service Setup](#azure-app-service-setup)
3. [Docker Production Setup](#docker-production-setup)
4. [Domain Configuration](#domain-configuration)
5. [Security Settings](#security-settings)
6. [Testing & Verification](#testing--verification)

---

## 🔧 REQUIRED ENVIRONMENT VARIABLES

### 1. **SHELL APPLICATION** (Main Host - Port 3000)

```bash
# ============================================
# BASIC CONFIGURATION
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# ============================================
# BACKEND API CONFIGURATION (REQUIRED)
# ============================================
# Main backend API base URL (Python FastAPI backend)
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com

# Example for Azure:
# NEXT_PUBLIC_API_BASE_URL=https://etelios-backend.azurewebsites.net

# Example for IP-based:
# NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87

# ============================================
# MICRO-FRONTEND URLS (REQUIRED)
# ============================================
# Shell (Main Host)
NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com

# CRM Micro-Frontend
NEXT_PUBLIC_CRM_URL=https://crm.yourcompany.com

# HRMS Micro-Frontend
NEXT_PUBLIC_HRMS_URL=https://hrms.yourcompany.com

# Inventory Micro-Frontend
NEXT_PUBLIC_INVENTORY_URL=https://inventory.yourcompany.com

# Financial Micro-Frontend
NEXT_PUBLIC_FINANCIAL_URL=https://financial.yourcompany.com

# Sales Micro-Frontend
NEXT_PUBLIC_SALES_URL=https://sales.yourcompany.com

# Admin Micro-Frontend
NEXT_PUBLIC_ADMIN_URL=https://admin.yourcompany.com

# ============================================
# AUTHENTICATION & SECURITY
# ============================================
# Cookie domain for sharing auth across subdomains
# MUST start with . (dot)
# Use your root domain, NOT subdomain
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com

# Enable secure cookies (HTTPS only)
NEXT_PUBLIC_COOKIE_SECURE=true

# Cookie SameSite policy
NEXT_PUBLIC_COOKIE_SAMESITE=lax

# Application environment
NEXT_PUBLIC_APP_ENV=production

# ============================================
# OPTIONAL - WEBSOCKET (If using real-time features)
# ============================================
# NEXT_PUBLIC_WS_URL=wss://api.yourcompany.com/ws

# ============================================
# OPTIONAL - MONITORING & DEBUGGING
# ============================================
# NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
# NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

---

### 2. **HRMS MFE** (Port 3002)

```bash
# ============================================
# BASIC CONFIGURATION
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# ============================================
# BACKEND API URLS
# ============================================
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/hrms
NEXT_PUBLIC_HRMS_API_URL=https://your-backend-api.com/api/hrms
NEXT_PUBLIC_PAYROLL_API_URL=https://your-backend-api.com/api/payroll

# ============================================
# SHELL URL (for navigation)
# ============================================
NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com

# ============================================
# AUTHENTICATION
# ============================================
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_APP_ENV=production
```

---

### 3. **CRM MFE** (Port 3001)

```bash
# ============================================
# BASIC CONFIGURATION
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# ============================================
# BACKEND API URLS
# ============================================
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/crm
NEXT_PUBLIC_CRM_API_URL=https://your-backend-api.com/api/crm

# ============================================
# SHELL URL
# ============================================
NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com

# ============================================
# AUTHENTICATION
# ============================================
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
```

---

### 4. **INVENTORY MFE** (Port 3003)

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/inventory
NEXT_PUBLIC_INVENTORY_API_URL=https://your-backend-api.com/api/inventory

NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
```

---

### 5. **FINANCIAL MFE** (Port 3004)

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/financial
NEXT_PUBLIC_FINANCIAL_API_URL=https://your-backend-api.com/api/financial

NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
```

---

### 6. **SALES MFE** (Port 3005)

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/sales
NEXT_PUBLIC_SALES_API_URL=https://your-backend-api.com/api/sales

NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
```

---

### 7. **ADMIN MFE** (Port 3006)

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/admin
NEXT_PUBLIC_ADMIN_API_URL=https://your-backend-api.com/api/admin

NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
```

---

## ☁️ AZURE APP SERVICE SETUP

### Step 1: Create App Services

Create 7 separate App Services (one for each micro-frontend):

```bash
# Shell App Service
az webapp create --name etelios-shell --resource-group <your-rg> --plan <your-plan>

# HRMS App Service
az webapp create --name etelios-hrms --resource-group <your-rg> --plan <your-plan>

# CRM App Service
az webapp create --name etelios-crm --resource-group <your-rg> --plan <your-plan>

# Inventory App Service
az webapp create --name etelios-inventory --resource-group <your-rg> --plan <your-plan>

# Financial App Service
az webapp create --name etelios-financial --resource-group <your-rg> --plan <your-plan>

# Sales App Service
az webapp create --name etelios-sales --resource-group <your-rg> --plan <your-plan>

# Admin App Service
az webapp create --name etelios-admin --resource-group <your-rg> --plan <your-plan>
```

---

### Step 2: Configure Environment Variables in Azure Portal

**For each App Service:**

1. Go to Azure Portal → App Service → Configuration → Application Settings
2. Click "New application setting"
3. Add all required environment variables

**Example for Shell App Service:**

| Name | Value |
|------|-------|
| `NODE_ENV` | `production` |
| `NEXT_TELEMETRY_DISABLED` | `1` |
| `NEXT_PUBLIC_API_BASE_URL` | `https://your-backend.azurewebsites.net` |
| `NEXT_PUBLIC_SHELL_URL` | `https://etelios-shell.azurewebsites.net` |
| `NEXT_PUBLIC_HRMS_URL` | `https://etelios-hrms.azurewebsites.net` |
| `NEXT_PUBLIC_CRM_URL` | `https://etelios-crm.azurewebsites.net` |
| `NEXT_PUBLIC_INVENTORY_URL` | `https://etelios-inventory.azurewebsites.net` |
| `NEXT_PUBLIC_FINANCIAL_URL` | `https://etelios-financial.azurewebsites.net` |
| `NEXT_PUBLIC_SALES_URL` | `https://etelios-sales.azurewebsites.net` |
| `NEXT_PUBLIC_ADMIN_URL` | `https://etelios-admin.azurewebsites.net` |

**Note:** If using custom domain, set `NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com`

---

### Step 3: Deploy Using Docker or Git

**Option A: Docker Container Deployment**

```bash
# Build and push Docker image for each service
docker build -f packages/shell/Dockerfile.prod -t etelios-shell:latest .
docker tag etelios-shell:latest <your-registry>.azurecr.io/etelios-shell:latest
docker push <your-registry>.azurecr.io/etelios-shell:latest

# Configure App Service to use Docker image
az webapp config container set \
  --name etelios-shell \
  --resource-group <your-rg> \
  --docker-custom-image-name <your-registry>.azurecr.io/etelios-shell:latest
```

**Option B: Git Deployment**

```bash
# Configure deployment source
az webapp deployment source config \
  --name etelios-shell \
  --resource-group <your-rg> \
  --repo-url https://github.com/your-repo/hrms-frontend \
  --branch main \
  --manual-integration
```

---

## 🐳 DOCKER PRODUCTION SETUP

### Option 1: Using Docker Compose

1. **Create `.env.production` file:**

```bash
# Copy and customize
cp .env.example .env.production

# Edit with your production values
nano .env.production
```

2. **Build and run:**

```bash
# Build all services
docker-compose -f docker-compose.prod.yml build

# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Check status
docker-compose -f docker-compose.prod.yml ps
```

3. **Set up reverse proxy (Nginx/Caddy):**

```nginx
# nginx.conf
server {
    listen 80;
    server_name yourcompany.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

server {
    listen 80;
    server_name hrms.yourcompany.com;

    location / {
        proxy_pass http://localhost:3002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Add similar blocks for other services
```

---

### Option 2: Individual Docker Containers

```bash
# Shell
docker build -f packages/shell/Dockerfile.prod -t etelios-shell .
docker run -d \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_PUBLIC_API_BASE_URL=https://your-api.com \
  -e NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com \
  --name etelios-shell \
  etelios-shell

# HRMS
docker build -f packages/hrms-mfe/Dockerfile.prod -t etelios-hrms .
docker run -d \
  -p 3002:3002 \
  -e NODE_ENV=production \
  -e NEXT_PUBLIC_API_BASE_URL=https://your-api.com \
  -e NEXT_PUBLIC_HRMS_API_URL=https://your-api.com/api/hrms \
  --name etelios-hrms \
  etelios-hrms

# Repeat for other services...
```

---

## 🌐 DOMAIN CONFIGURATION

### Scenario A: Single Domain with Subdomains

**Your domains:**
- Shell: `https://app.yourcompany.com`
- HRMS: `https://hrms.yourcompany.com`
- Admin: `https://admin.yourcompany.com`

**Configuration:**
```bash
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com  # ✅ Start with dot
```

---

### Scenario B: Single Domain with Paths

**Your setup:**
- Shell: `https://app.yourcompany.com/`
- HRMS: `https://app.yourcompany.com/hrms`
- Admin: `https://app.yourcompany.com/admin`

**Configuration:**
```bash
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
# Use Nginx/load balancer for path-based routing
```

---

### Scenario C: Azure Default Domains

**Your setup:**
- Shell: `https://etelios-shell.azurewebsites.net`
- HRMS: `https://etelios-hrms.azurewebsites.net`

**Configuration:**
```bash
# DO NOT set NEXT_PUBLIC_COOKIE_DOMAIN
# Token passing via URL params will handle authentication
```

---

### Scenario D: Custom Domain on Azure

1. **Add custom domain to App Service:**

```bash
az webapp config hostname add \
  --webapp-name etelios-shell \
  --resource-group <your-rg> \
  --hostname shell.yourcompany.com
```

2. **Configure SSL:**

```bash
az webapp config ssl bind \
  --name etelios-shell \
  --resource-group <your-rg> \
  --certificate-thumbprint <thumbprint> \
  --ssl-type SNI
```

3. **Set cookie domain:**

```bash
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

---

## 🔒 SECURITY SETTINGS

### 1. CORS Configuration (Backend)

Backend should allow these origins:

```python
# Python FastAPI backend
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://shell.yourcompany.com",
        "https://hrms.yourcompany.com",
        "https://crm.yourcompany.com",
        "https://inventory.yourcompany.com",
        "https://financial.yourcompany.com",
        "https://sales.yourcompany.com",
        "https://admin.yourcompany.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

### 2. Cookie Settings

```bash
# Secure cookies (HTTPS only)
NEXT_PUBLIC_COOKIE_SECURE=true

# SameSite policy
NEXT_PUBLIC_COOKIE_SAMESITE=lax  # or 'strict' for better security

# Cookie domain (for subdomain sharing)
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

---

### 3. Content Security Policy (CSP)

Add to `next.config.js`:

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
]

module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}
```

---

## ✅ TESTING & VERIFICATION

### 1. Health Checks

Test each service:

```bash
# Shell
curl https://shell.yourcompany.com/api/health

# HRMS
curl https://hrms.yourcompany.com/api/health

# CRM
curl https://crm.yourcompany.com/api/health

# Continue for other services...
```

---

### 2. Authentication Flow Test

1. **Login via Shell:**
   - Go to `https://shell.yourcompany.com/auth/login`
   - Login with credentials
   - Check cookies in DevTools (should see `access_token`)

2. **Navigate to HRMS:**
   - Go to `https://hrms.yourcompany.com`
   - Should be automatically authenticated
   - Check cookies (should have `access_token` with domain `.yourcompany.com`)

3. **Test API calls:**
   - Open DevTools → Network
   - Navigate to different pages
   - Check API calls (should return 200, not 401)

---

### 3. Environment Variable Check

```bash
# In browser console (on any page)
console.log('API Base URL:', process.env.NEXT_PUBLIC_API_BASE_URL)
console.log('Shell URL:', process.env.NEXT_PUBLIC_SHELL_URL)
console.log('Cookie Domain:', process.env.NEXT_PUBLIC_COOKIE_DOMAIN)
```

---

## 📊 MONITORING & LOGS

### Azure App Service Logs

```bash
# Enable logging
az webapp log config \
  --name etelios-shell \
  --resource-group <your-rg> \
  --application-logging filesystem \
  --detailed-error-messages true \
  --failed-request-tracing true \
  --web-server-logging filesystem

# Stream logs
az webapp log tail --name etelios-shell --resource-group <your-rg>
```

---

### Docker Logs

```bash
# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Specific service
docker-compose -f docker-compose.prod.yml logs -f shell

# Check container status
docker-compose -f docker-compose.prod.yml ps
```

---

## 🚨 TROUBLESHOOTING

### Issue: 401 Unauthorized on API calls

**Check:**
1. `NEXT_PUBLIC_API_BASE_URL` is set correctly
2. Backend is accessible from frontend
3. CORS is configured on backend
4. Cookies are being sent (check DevTools → Network → Headers)

---

### Issue: Cookie not shared across subdomains

**Check:**
1. `NEXT_PUBLIC_COOKIE_DOMAIN` starts with `.` (dot)
2. `NEXT_PUBLIC_COOKIE_SECURE=true` (requires HTTPS)
3. All services use same root domain
4. Browser allows third-party cookies

---

### Issue: Module not loading

**Check:**
1. All MFE URLs are set correctly
2. Each service is running and accessible
3. Network tab shows successful asset loading
4. No CORS errors in console

---

## 📝 QUICK START CHECKLIST

- [ ] Backend API is deployed and accessible
- [ ] All 7 App Services are created (or Docker containers running)
- [ ] Environment variables are set for each service
- [ ] Custom domains are configured (if using)
- [ ] SSL certificates are installed (HTTPS enabled)
- [ ] Cookie domain is set correctly
- [ ] Backend CORS is configured
- [ ] Health checks return 200 OK
- [ ] Login flow works
- [ ] Token is shared across services
- [ ] All API calls succeed (no 401/403)
- [ ] Logging and monitoring enabled

---

## 🎯 EXAMPLE: Complete Production Setup

**Your company domain:** `etelios.com`

**Backend API:** `https://api.etelios.com`

**Frontend services:**
- Shell: `https://app.etelios.com`
- HRMS: `https://hrms.etelios.com`
- CRM: `https://crm.etelios.com`
- Inventory: `https://inventory.etelios.com`
- Financial: `https://financial.etelios.com`
- Sales: `https://sales.etelios.com`
- Admin: `https://admin.etelios.com`

**Environment variables for Shell:**

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com
NEXT_PUBLIC_SHELL_URL=https://app.etelios.com
NEXT_PUBLIC_HRMS_URL=https://hrms.etelios.com
NEXT_PUBLIC_CRM_URL=https://crm.etelios.com
NEXT_PUBLIC_INVENTORY_URL=https://inventory.etelios.com
NEXT_PUBLIC_FINANCIAL_URL=https://financial.etelios.com
NEXT_PUBLIC_SALES_URL=https://sales.etelios.com
NEXT_PUBLIC_ADMIN_URL=https://admin.etelios.com

NEXT_PUBLIC_COOKIE_DOMAIN=.etelios.com
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_COOKIE_SAMESITE=lax
NEXT_PUBLIC_APP_ENV=production
```

**Repeat similar configuration for each service with their respective API URLs.**

---

## 📚 RELATED DOCUMENTATION

- [Cookie Domain Configuration Guide](./COOKIE_DOMAIN_CONFIG_GUIDE.md)
- [Authentication Flow](./AUTH_REFACTOR_SUMMARY.md)
- [Local Testing Guide](./LOCAL_TESTING_GUIDE.md)
- [Backend API Documentation](./ONBOARDING_API_DOCUMENTATION.md)

---

**END OF PRODUCTION SETUP GUIDE**
