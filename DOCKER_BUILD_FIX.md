# Docker Build Fix - सभी Images Build करने के लिए

## 🐛 Problem

जब आप `docker-compose.prod.yml` से build कर रहे थे, तो सभी Docker images नहीं बन रही थीं।

### Root Cause:
`docker-compose.prod.yml` में सभी services के लिए **context individual packages** (`./packages/shell`) था, लेकिन सभी `Dockerfile.prod` files **root level files** expect कर रहे थे:
- `package.json` (root में)
- `pnpm-workspace.yaml` (root में)
- `packages/` directory structure (root में)

जब context `./packages/shell` होता है, तो Dockerfile में `COPY package.json` fail हो जाता है क्योंकि `package.json` root में है, packages/shell में नहीं।

---

## ✅ Solution Applied

### Fixed `docker-compose.prod.yml`

सभी services के लिए context को **root (`.`)** में change किया गया है:

**Before:**
```yaml
shell:
  build:
    context: ./packages/shell
    dockerfile: Dockerfile.prod
```

**After:**
```yaml
shell:
  build:
    context: .
    dockerfile: ./packages/shell/Dockerfile.prod
```

यह change सभी 7 services के लिए किया गया है:
- ✅ shell
- ✅ crm
- ✅ hrms
- ✅ inventory
- ✅ financial
- ✅ sales
- ✅ admin

---

## 🚀 अब कैसे Build करें

### Option 1: Docker Compose से (Recommended)

```bash
# Production build - सभी images build करेगा
docker-compose -f docker-compose.prod.yml build

# Parallel build (faster)
docker-compose -f docker-compose.prod.yml build --parallel

# No cache के साथ build
docker-compose -f docker-compose.prod.yml build --no-cache --parallel
```

### Option 2: Build Script से

```bash
# Production images build करने के लिए
./build-all-prod-images.sh

# या standard build script
./build-all-docker-images.sh
```

### Option 3: Individual Service Build

```bash
# Specific service build करने के लिए
docker-compose -f docker-compose.prod.yml build shell
docker-compose -f docker-compose.prod.yml build crm
docker-compose -f docker-compose.prod.yml build hrms
# ... etc
```

---

## 📋 Verify Build

Build के बाद verify करें:

```bash
# सभी images check करें
docker images | grep etelios

# Expected output में ये images होनी चाहिए:
# - etelios-shell-prod
# - etelios-crm-prod
# - etelios-hrms-prod
# - etelios-inventory-prod
# - etelios-financial-prod
# - etelios-sales-prod
# - etelios-admin-prod
```

---

## 🔍 Build Logs Check करें

अगर कोई service fail हो, तो logs check करें:

```bash
# Specific service का build log
docker-compose -f docker-compose.prod.yml build shell 2>&1 | tee build-shell.log

# या build script logs
cat /tmp/build-*.log
```

---

## ⚠️ Important Notes

1. **Context Matters**: सभी `Dockerfile.prod` files monorepo structure expect करते हैं, इसलिए context हमेशा root (`.`) होना चाहिए।

2. **Docker Compose Files**:
   - `docker-compose.yml` → Development/Standard (uses `Dockerfile`)
   - `docker-compose.prod.yml` → Production (uses `Dockerfile.prod`) ✅ **Fixed**
   - `docker-compose.baseline.yml` → Pre-built images

3. **Build Time**: पहली बार build करने में 10-15 minutes लग सकते हैं क्योंकि सभी dependencies install हो रही हैं।

---

## 🎯 Next Steps

1. ✅ `docker-compose.prod.yml` fix हो गया है
2. 🔄 अब build करके test करें:
   ```bash
   docker-compose -f docker-compose.prod.yml build --parallel
   ```
3. ✅ सभी 7 images successfully build होनी चाहिए
4. 🚀 Build successful होने के बाद:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

---

## 📝 Summary

**Problem**: Context individual packages में था, लेकिन Dockerfiles root files expect कर रहे थे  
**Solution**: सभी services के लिए context को root (`.`) में change किया  
**Result**: अब सभी 7 Docker images successfully build हो जाएंगी

