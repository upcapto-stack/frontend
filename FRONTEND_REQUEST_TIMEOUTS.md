# Frontend Request Timeout & Performance Configuration

**Date:** 2025-11-20

---

## Request Timeout Settings

### Default Timeout Configuration:

| Service | Timeout | Location |
|---------|---------|----------|
| **HRMS API** | **30,000 ms (30 seconds)** | `packages/hrms-mfe/lib/api-config.ts` |
| **Shell API** | **30,000 ms (30 seconds)** | `packages/shell/lib/api-client.ts` |
| **Inventory API** | **30,000 ms (30 seconds)** | `packages/inventory-mfe/lib/api/api-client.ts` |
| **CRM API** | **30,000 ms (30 seconds)** | `packages/crm-mfe/lib/api-config.ts` |
| **Training API** | **30,000 ms (30 seconds)** | `packages/hrms-mfe/lib/config/training-api-config.ts` |

**Environment Variable:**
```bash
NEXT_PUBLIC_API_TIMEOUT=30000  # Default: 30 seconds
```

---

## Endpoint-Specific Timeouts

### HRMS Microfrontend API Routes:

| Endpoint Type | Timeout | Reason |
|---------------|---------|--------|
| **GET Requests** | **15,000 ms (15 seconds)** | Faster response expected |
| **POST Requests** | **30,000 ms (30 seconds)** | May take longer to process |
| **Payroll Processing** | **30,000 ms (30 seconds)** | Complex operations |
| **Time Tracking** | **30,000 ms (30 seconds)** | May involve calculations |

### Specific Endpoints:

#### GET Requests (15 seconds):
- ✅ `GET /api/employees` - 15,000 ms
- ✅ `GET /api/attendance` - 15,000 ms
- ✅ `GET /api/payroll/salary/deductions` - 15,000 ms

#### POST/PUT/DELETE Requests (30 seconds):
- ✅ `POST /api/employees` - 30,000 ms
- ✅ `POST /api/attendance` - 30,000 ms
- ✅ `POST /api/payroll/process` - 30,000 ms
- ✅ `POST /api/transfers/:id/approve` - 30,000 ms
- ✅ `POST /api/transfers/:id/reject` - 30,000 ms
- ✅ `POST /api/transfers/:id/cancel` - 30,000 ms
- ✅ `POST /api/attendance/leave/approve` - 30,000 ms
- ✅ `POST /api/time-tracking/start` - 30,000 ms
- ✅ `POST /api/time-tracking/:id/stop` - 30,000 ms

#### Special Cases:
- ✅ Payroll processing - 60,000 ms (60 seconds) - Mentioned in comments but using 30s

---

## Request Generation Time

### Actual Request Generation:
**Request generation itself is instant (< 1ms)** - JavaScript fetch/axios calls are synchronous operations that just prepare the request object.

**What takes time:**
1. **Network Latency** - Time to reach backend (varies by location)
2. **Backend Processing** - Time for backend to process request
3. **Response Time** - Time to receive response

### Request Flow Timeline:

```
0ms     → Request object created (instant)
0-50ms  → DNS lookup (if needed)
50-200ms → Network request sent to backend
200ms+  → Waiting for backend response
         → Backend processes request
         → Backend sends response
         → Frontend receives response
```

**Total Time = Network Latency + Backend Processing + Response Transfer**

---

## Performance Monitoring

### Current Logging:

Some API clients log request duration:

```typescript
// Example from inventory-mfe
const startTime = new Date()
// ... make request ...
const duration = new Date().getTime() - startTime.getTime()
console.log(`✅ API Response: ${duration}ms`)
```

### Available Metrics:

| Metric | Status | Location |
|--------|--------|----------|
| Request Duration | ✅ Logged (some clients) | `packages/inventory-mfe/lib/api/api-client.ts` |
| Timeout Tracking | ✅ Configured | All API routes |
| Error Tracking | ✅ Logged | All API routes |

---

## Timeout Behavior

### When Timeout Occurs:

1. **Request is aborted** using `AbortSignal.timeout()`
2. **Error is caught** and logged
3. **Fallback to mock data** (if configured)
4. **User sees data** (mock or cached)

### Example Flow:

```typescript
// Request with 15 second timeout
const response = await fetch(url, {
  signal: AbortSignal.timeout(15000) // 15 seconds
})

// If timeout:
// → AbortError thrown
// → Caught by error handler
// → Falls back to mock data
// → User experience continues seamlessly
```

---

## Configuration Summary

### Current Settings:

```typescript
// Default timeout
API_TIMEOUT = 30000  // 30 seconds

// GET requests
GET_TIMEOUT = 15000  // 15 seconds

// POST/PUT/DELETE requests  
POST_TIMEOUT = 30000  // 30 seconds
```

### Environment Variable:

```bash
# .env.local or environment
NEXT_PUBLIC_API_TIMEOUT=30000  # milliseconds
```

---

## Recommendations

### Current Timeouts are Appropriate:

✅ **15 seconds for GET** - Good for quick data retrieval  
✅ **30 seconds for POST** - Good for data processing  
✅ **30 seconds default** - Good balance

### Optional Optimizations:

1. **Reduce GET timeout to 10 seconds** (if backend is fast)
2. **Increase POST timeout to 60 seconds** (for complex operations)
3. **Add request retry logic** (already configured in some clients)

---

## Request Generation Performance

### Actual Generation Time:

**Request generation: < 1ms** (instant)

**What you're measuring:**
- ❌ Not request generation time (instant)
- ✅ Network latency (50-500ms typical)
- ✅ Backend processing (varies)
- ✅ Total request duration (network + processing)

### To Measure Actual Request Duration:

```typescript
const startTime = performance.now()
const response = await fetch(url)
const duration = performance.now() - startTime
console.log(`Request took: ${duration}ms`)
```

---

## Summary

| Aspect | Value | Notes |
|--------|-------|-------|
| **Request Generation** | **< 1ms** | Instant |
| **GET Timeout** | **15,000 ms** | 15 seconds |
| **POST Timeout** | **30,000 ms** | 30 seconds |
| **Default Timeout** | **30,000 ms** | 30 seconds |
| **Network Latency** | **50-500ms** | Varies by location |
| **Backend Processing** | **Varies** | Depends on operation |

---

## Conclusion

**Frontend request generation is instant (< 1ms)**. The time you see is:
- Network latency (50-500ms)
- Backend processing time
- Response transfer time

**Timeouts are configured appropriately:**
- ✅ 15 seconds for GET requests
- ✅ 30 seconds for POST requests
- ✅ Automatic fallback to mock data on timeout

