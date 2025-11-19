# 🚀 Centralized Microservice Management Guide

## 📋 Problem Solved

**Before**: Multiple URLs to manage, complex configuration, hard to maintain
**After**: Single centralized registry, automatic service discovery, easy management

## 🎯 How It Works

### 1. **Centralized Registry** (`microservice-registry.ts`)
- Single source of truth for all microservice URLs
- Automatic service discovery from backend
- Fallback URLs for offline services
- Real-time status monitoring

### 2. **Smart API Client** (`api-client.ts`)
- Automatically resolves correct service URLs
- No need to manually specify URLs
- Handles service routing intelligently

### 3. **Simple Usage**
```typescript
// OLD WAY (Complex):
const response = await fetch(`${HRMS_URL}/api/payroll/salary/deductions`)
const authResponse = await fetch(`${AUTH_URL}/api/auth/login`)

// NEW WAY (Simple):
const response = await apiUtils.get('/api/payroll/salary/deductions')
const authResponse = await apiUtils.post('/api/auth/login', data)
```

## 🔧 Configuration

### Backend Service Registry (Auto-Updated)
The system automatically fetches service configuration from:
```
https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api
```

### Service Mapping
| Endpoint | Service | Status | Fallback |
|----------|---------|--------|----------|
| `/api/auth/*` | Auth Service | ✅ Online | Gateway |
| `/api/hr/*` | HR Service | ✅ Online | Gateway |
| `/api/payroll/*` | Payroll Service | ❌ Offline | Gateway |
| `/api/attendance/*` | Attendance Service | ❌ Offline | Gateway |
| `/api/crm/*` | CRM Service | ❌ Offline | Gateway |

## 📝 Usage Examples

### 1. **API Calls** (Recommended)
```typescript
import { apiUtils } from '@/lib/api-client'

// Automatically routes to correct service
const employees = await apiUtils.get('/api/hr/employees')
const payroll = await apiUtils.get('/api/payroll/salary/deductions')
const auth = await apiUtils.post('/api/auth/login', { email, password })
```

### 2. **Direct URL Resolution**
```typescript
import { getEndpointUrl, getServiceUrl } from '@/lib/microservice-registry'

// Get specific endpoint URL
const payrollUrl = getEndpointUrl('/api/payroll/salary/deductions')
// Result: https://etelios-hr-service-backend.../api/payroll/salary/deductions

// Get service base URL
const hrServiceUrl = getServiceUrl('hr')
// Result: https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net
```

### 3. **WebSocket Connection**
```typescript
import { getWebSocketUrl } from '@/lib/microservice-registry'

const socketUrl = getWebSocketUrl()
const socket = io(socketUrl)
```

## 🔄 Automatic Features

### 1. **Service Discovery**
- Automatically fetches service URLs from backend
- Updates every 5 minutes
- Handles service status changes

### 2. **Fallback Handling**
- If a service is offline, uses gateway as fallback
- Seamless failover for users
- No manual intervention needed

### 3. **Status Monitoring**
- Real-time service status tracking
- Automatic retry mechanisms
- Error handling and logging

## 🎛️ Management

### Add New Service
1. Backend adds service to `/api` endpoint response
2. Frontend automatically discovers it
3. No frontend code changes needed!

### Update Service URL
1. Update backend service configuration
2. Frontend picks up changes automatically
3. No deployment needed!

### Handle Service Outage
1. System detects service is offline
2. Automatically uses fallback URL
3. Users continue working seamlessly

## 🚀 Benefits

### For Developers
- ✅ No more URL management headaches
- ✅ Single place to configure everything
- ✅ Automatic service discovery
- ✅ Built-in error handling

### For DevOps
- ✅ Easy service deployment
- ✅ No frontend updates needed for URL changes
- ✅ Centralized monitoring
- ✅ Automatic failover

### For Users
- ✅ Seamless experience
- ✅ Automatic error recovery
- ✅ No service interruptions
- ✅ Real-time updates

## 🔧 Environment Variables (Optional)

You can still override specific services if needed:

```bash
# Optional overrides (system will use registry if not set)
NEXT_PUBLIC_API_BASE_URL=https://your-gateway.com/api
NEXT_PUBLIC_HRMS_URL=https://your-hrms.com
NEXT_PUBLIC_WS_URL=https://your-websocket.com

# The system will use these as fallbacks
```

## 📊 Monitoring

### Check Service Status
```typescript
import { serviceRegistry } from '@/lib/microservice-registry'

// Get all services
const services = serviceRegistry.getAllServices()

// Check specific service
const hrStatus = serviceRegistry.getServiceStatus('hr')
console.log('HR Service Status:', hrStatus) // 'online' | 'offline' | 'unknown'
```

### Force Refresh
```typescript
// Force refresh service registry
await serviceRegistry.refresh()
```

## 🎯 Result

**Before**: 10+ URLs to manage, complex setup, frequent breakages
**After**: Zero URL management, automatic discovery, bulletproof system

**You now have a Netflix-level microservice management system! 🚀**
