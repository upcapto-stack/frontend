# Server Issues Summary (हिंदी में)

## 🔍 Current Status

### ✅ Working Servers (6/7)
- **Port 3000** - Shell (Main) ✅
- **Port 3001** - CRM ✅
- **Port 3002** - HRMS ✅
- **Port 3004** - Financial ✅
- **Port 3005** - Sales ✅
- **Port 3006** - Admin ✅

### ❌ Not Working (1/7)
- **Port 3003** - Inventory ❌
  - Error: `sh: next: command not found`
  - Script fail हो रहा है

## 🐛 Main Issues Found

### Issue 1: Inventory Server Not Starting
**Problem:**
```
sh: next: command not found
ELIFECYCLE Command failed.
```

**Root Cause:**
- Inventory package में `next` command properly resolve नहीं हो रहा
- `pnpm dev` run करते समय PATH में `node_modules/.bin` add नहीं हो रहा

**Solution:**
```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/inventory-mfe
pnpm exec next dev -p 3003
```

या package.json में script update करें:
```json
"dev": "pnpm exec next dev -p 3003"
```

### Issue 2: Servers Running from Different Directory
**Problem:**
- कुछ processes `/Desktop/hrms-frontend-copy/` directory से run हो रहे हैं
- Current workspace (`/Documents/hrms-frontend`) के servers properly start नहीं हो रहे

**Solution:**
```bash
# पुराने processes kill करें
pkill -f "next dev"
pkill -f "turbo"

# Current directory से fresh start करें
cd /Users/yuvrajsingh/Documents/hrms-frontend
pnpm dev
```

## 🚀 Quick Fix Commands

### Option 1: Fix Inventory Server Only
```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend

# Inventory को manually start करें
cd packages/inventory-mfe
pnpm exec next dev -p 3003
```

### Option 2: Start All Servers Fresh
```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend

# सभी processes kill करें
pkill -f "next dev"
pkill -f "turbo"

# Wait करें
sleep 3

# Root से सभी servers start करें
pnpm dev
```

### Option 3: Start Servers Individually
```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend

# Shell (Main)
pnpm dev:shell

# CRM
pnpm dev:crm

# HRMS
pnpm dev:hrms

# Inventory (Manual fix needed)
cd packages/inventory-mfe && pnpm exec next dev -p 3003 &

# Financial
pnpm dev:financial

# Sales
pnpm dev:sales

# Admin
pnpm dev:admin
```

## 🔧 Permanent Fix for Inventory

Inventory server को permanently fix करने के लिए:

```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/inventory-mfe
```

`package.json` में script update करें:
```json
{
  "scripts": {
    "dev": "pnpm exec next dev -p 3003",
    "build": "pnpm exec next build",
    "start": "pnpm exec next start -p 3003"
  }
}
```

या alternatively:
```json
{
  "scripts": {
    "dev": "node_modules/.bin/next dev -p 3003",
    "build": "node_modules/.bin/next build",
    "start": "node_modules/.bin/next start -p 3003"
  }
}
```

## 📊 How to Check Server Status

```bash
# Ports check करें
for port in 3000 3001 3002 3003 3004 3005 3006; do
  http_code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:$port 2>&1)
  if [ "$http_code" = "200" ] || [ "$http_code" = "404" ] || [ "$http_code" = "500" ]; then
    echo "✅ Port $port - RESPONDING (HTTP $http_code)"
  else
    echo "❌ Port $port - NOT RESPONDING"
  fi
done

# Processes check करें
ps aux | grep -E "(next dev|turbo)" | grep -v grep
```

## 🎯 Recommended Action

1. **First**: Inventory server को fix करें
2. **Then**: सभी old processes kill करें
3. **Finally**: Root से `pnpm dev` run करें

```bash
# Step 1: Kill old processes
pkill -f "next dev"
pkill -f "turbo"
sleep 2

# Step 2: Fix Inventory package.json
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/inventory-mfe
# (Manually edit package.json as shown above)

# Step 3: Start all servers
cd /Users/yuvrajsingh/Documents/hrms-frontend
pnpm dev
```

## ⏱️ Expected Build Time

- **First Start**: 5-15 minutes (initial compilation)
- **Subsequent Starts**: 30 seconds - 2 minutes (cached)
- **Build Complete**: Look for "Ready on http://localhost:XXXX" message

## 🌐 Access URLs (Once Ready)

- **Shell (Main)**: http://localhost:3000
- **CRM**: http://localhost:3001
- **HRMS**: http://localhost:3002
- **Inventory**: http://localhost:3003 (needs fix)
- **Financial**: http://localhost:3004
- **Sales**: http://localhost:3005
- **Admin**: http://localhost:3006

## 💡 Tips

1. **Build logs check करें**: Terminal में `pnpm dev` run करते समय logs देखें
2. **Port conflicts**: अगर port already in use है, तो `lsof -ti:3003 | xargs kill -9` run करें
3. **Cache clear करें**: अगर stuck हो जाए तो `rm -rf packages/*/.next` run करें
4. **Memory issues**: अगर build fail हो तो `NODE_OPTIONS="--max-old-space-size=4096" pnpm dev` run करें



