# API Error Handling Fix - Complete Guide

## ✅ Status

**Fixed:** ~25 important files  
**Remaining:** ~142 files  
**Pattern:** Consistent across all files

## 🔧 Fix Pattern

### For List Endpoints (GET /api/resource)
```typescript
if (response.ok) {
  // ... success handling
}

// Handle 404 - return empty array for list endpoints
if (response.status === 404) {
  return NextResponse.json({
    success: true,
    data: [],
    message: 'No data found'
  })
}

// Handle 429 - rate limit
if (response.status === 429) {
  return NextResponse.json(
    {
      success: false,
      error: 'Rate limit exceeded',
      message: 'Too many requests. Please try again later.'
    },
    { status: 429 }
  )
}

// Handle 500 - server error
if (response.status === 500) {
  console.error('Backend returned 500 error')
  continue // Try next endpoint
}

// Handle 502/503/504 - service unavailable
if ([502, 503, 504].includes(response.status)) {
  console.warn(`Backend returned ${response.status}, trying next endpoint`)
  continue // Try next endpoint
}

// Other errors - log and continue
console.warn(`Backend returned ${response.status}`)
continue
```

### For Stats Endpoints (GET /api/resource/stats)
```typescript
if (response.status === 404) {
  return NextResponse.json({
    success: true,
    data: {
      total: 0,
      active: 0,
      inactive: 0
    },
    message: 'No statistics available'
  })
}
```

### For Single Item Endpoints (GET /api/resource/:id)
```typescript
if (response.status === 404) {
  return NextResponse.json(
    {
      success: false,
      error: 'Resource not found',
      message: 'Resource not found'
    },
    { status: 404 }
  )
}
```

### Final Error Return Fix
```typescript
// All backend endpoints failed - determine error type
if (response?.status === 404) {
  return NextResponse.json({
    success: true,
    data: [], // or empty stats object
    message: 'No data found'
  })
}

if (response?.status === 429) {
  return NextResponse.json(
    {
      success: false,
      error: 'Rate limit exceeded',
      message: 'Too many requests. Please try again later.'
    },
    { status: 429 }
  )
}

if (response?.status === 500) {
  return NextResponse.json(
    {
      success: false,
      error: 'Internal server error',
      message: 'Backend server error. Please try again later.'
    },
    { status: 500 }
  )
}

// Network error or service unavailable
return NextResponse.json(
  { 
    success: false, 
    error: 'Failed to fetch from backend', 
    message: 'Backend API is unavailable. Please try again later.' 
  },
  { status: 503 }
)
```

## 📋 Remaining Files

To find remaining files:
```bash
find packages -name "route.ts" -path "*/api/*" -type f | grep -v node_modules | xargs grep -l "if (response.ok)" | xargs grep -L "if (response.status === 404)"
```

## 🎯 Key Points

1. **404**: Return empty data for lists/stats, 404 status for single items
2. **429**: Always return 429 status (not 503)
3. **500**: Always return 500 status (not 503)
4. **503**: Only for actual service unavailable errors
5. **Final check**: Always check `response?.status` before returning 503

## ✅ Testing

After fixing, verify:
- ✅ Proper status codes returned
- ✅ No linter errors
- ✅ Consistent error messages
- ✅ Proper empty data structures
