# Health Check Errors Explained

## Summary of Errors

Your application is showing three types of issues:

### 1. ✅ Azure OpenTelemetry Warning (Non-Critical)
**Error Message:**
```
Module @azure/core-tracing has been loaded before @azure/opentelemetry-instrumentation-azure-sdk so it might not work
```

**What it means:**
- This is a **warning**, not a critical error
- The Azure SDK tracing module was loaded before the instrumentation package
- This can affect telemetry/monitoring but won't break your application
- Your app is still running (Next.js started successfully)

**Impact:** Low - Application functionality is not affected

**Fix:** This is typically handled by Azure SDK initialization order. If you're not using Azure telemetry features, you can ignore this warning.

---

### 2. ❌ Microservices Unhealthy (Critical)
**Error Message:**
```
❌ CRM Microservice: unhealthy (1701ms) - fetch failed
❌ HRMS Microservice: unhealthy (1698ms) - fetch failed
❌ Inventory Microservice: unhealthy (1696ms) - fetch failed
❌ Financial Microservice: unhealthy (1695ms) - fetch failed
❌ Sales Microservice: unhealthy (1695ms) - fetch failed
❌ Admin Microservice: unhealthy (1695ms) - fetch failed
❌ Backend API: unhealthy (1693ms) - fetch failed
```

**What it means:**
- The Shell Frontend (port 3000) is running and healthy ✅
- All other microservices are **not accessible** or **not running**
- The health checker is trying to connect to:
  - CRM: `http://localhost:3001` (or Docker service name)
  - HRMS: `http://localhost:3002`
  - Inventory: `http://localhost:3003`
  - Financial: `http://localhost:3004`
  - Sales: `http://localhost:3005`
  - Admin: `http://localhost:3006`
  - Backend API: `http://localhost:8000`

**Possible Causes:**

1. **Services Not Running**
   - The microservices containers are not started
   - Services crashed during startup
   - Services are still starting up (health check ran too early)

2. **Network Issues**
   - In Docker: Services should use Docker service names (`http://crm:3001`) not `localhost`
   - Services are on different networks
   - Ports are not exposed correctly

3. **Environment Variables Not Set**
   - `NEXT_PUBLIC_CRM_URL` and other env vars are not configured
   - Using wrong URLs (localhost vs Docker service names)

4. **Services Not Ready**
   - Health check runs immediately on server startup
   - Other services need time to start (5-30 seconds)

**Impact:** High - Application features that depend on these microservices won't work

---

### 3. ❌ Backend API Endpoints Unhealthy (Critical)
**Error Message:**
```
❌ Authentication API: unhealthy
❌ User Management API: unhealthy
❌ Health Check API: unhealthy
```

**What it means:**
- The backend API server (port 8000) is not running or not accessible
- All backend endpoints are failing
- This affects authentication, user management, and core API functionality

**Impact:** Critical - Core application features (login, data) won't work

---

## Solutions

### Immediate Fixes Applied

1. **Fixed Environment Variable Mismatch**
   - Updated health checker to support both `NEXT_PUBLIC_FINANCIAL_URL` and `NEXT_PUBLIC_FINANCE_URL`
   - This matches your docker-compose configuration

2. **Delayed Health Check in Production**
   - Health check now waits 5 seconds before running (gives services time to start)
   - Disabled auto-run in production (should be triggered via API endpoints)

### What You Need to Do

#### 1. Check if Services are Running

```bash
# Check Docker containers
docker ps

# Check all services including stopped ones
docker ps -a

# Check logs for a specific service
docker logs etelios-crm-prod
docker logs etelios-hrms-prod
docker logs etelios-inventory-prod
# etc.
```

#### 2. Start All Services

If services are not running, start them:

```bash
# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Or start specific services
docker-compose -f docker-compose.prod.yml up -d crm hrms inventory financial sales admin
```

#### 3. Verify Environment Variables

Check that environment variables are set correctly in your docker-compose file:

```yaml
environment:
  - NEXT_PUBLIC_CRM_URL=http://crm:3001
  - NEXT_PUBLIC_HRMS_URL=http://hrms:3002
  - NEXT_PUBLIC_INVENTORY_URL=http://inventory:3003
  - NEXT_PUBLIC_FINANCIAL_URL=http://financial:3004
  - NEXT_PUBLIC_SALES_URL=http://sales:3005
  - NEXT_PUBLIC_ADMIN_URL=http://admin:3006
  - NEXT_PUBLIC_API_BASE_URL=http://backend:8000  # Make sure this is set!
```

**Important:** In Docker, use service names (`crm`, `hrms`, etc.) not `localhost`!

#### 4. Check Backend API

The backend API (port 8000) needs to be running separately. Check:

```bash
# Is there a backend service in docker-compose?
# If not, you need to start it separately

# Check if backend is accessible
curl http://localhost:8000/api/health

# Or from inside Docker network
docker exec etelios-shell-prod curl http://backend:8000/api/health
```

#### 5. Wait for Services to Start

Services can take 10-30 seconds to fully start. The health check now waits 5 seconds, but you may need to:

- Wait longer for all services
- Check service logs to see if they're still starting
- Use `depends_on` with health checks in docker-compose

#### 6. Check Network Configuration

Ensure all services are on the same Docker network:

```bash
# Check network
docker network inspect etelios-network

# Verify services can reach each other
docker exec etelios-shell-prod ping crm
docker exec etelios-shell-prod ping hrms
```

---

## Expected Behavior

### When Everything Works:

```
✅ Shell Frontend: healthy (1915ms)
✅ CRM Microservice: healthy (45ms)
✅ HRMS Microservice: healthy (42ms)
✅ Inventory Microservice: healthy (38ms)
✅ Financial Microservice: healthy (40ms)
✅ Sales Microservice: healthy (41ms)
✅ Admin Microservice: healthy (39ms)
✅ Backend API: healthy (35ms)
```

### Current State:

```
✅ Shell Frontend: healthy (1915ms)
❌ All other services: unhealthy - fetch failed
```

This means only the Shell is running. All microservices and backend need to be started.

---

## Troubleshooting Steps

1. **Check Service Status**
   ```bash
   docker-compose -f docker-compose.prod.yml ps
   ```

2. **View Service Logs**
   ```bash
   docker-compose -f docker-compose.prod.yml logs shell
   docker-compose -f docker-compose.prod.yml logs crm
   docker-compose -f docker-compose.prod.yml logs hrms
   ```

3. **Restart Services**
   ```bash
   docker-compose -f docker-compose.prod.yml restart
   ```

4. **Rebuild if Needed**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d --build
   ```

5. **Check Health Endpoints Manually**
   ```bash
   # From host machine
   curl http://localhost:3001/api/health
   curl http://localhost:3002/api/health
   # etc.
   
   # From inside shell container
   docker exec etelios-shell-prod curl http://crm:3001/api/health
   ```

---

## Next Steps

1. ✅ Fixed environment variable mismatch
2. ✅ Improved health check timing
3. ⏳ **You need to:** Start all microservice containers
4. ⏳ **You need to:** Ensure backend API is running
5. ⏳ **You need to:** Verify network connectivity between services

The health check errors will resolve once all services are running and accessible.



