# AUTHENTICATION REFACTOR - IMPLEMENTATION GUIDE

**Date:** 2025-01-27  
**Status:** 📋 READY FOR IMPLEMENTATION  
**Architecture Decision:** Header-Only (Client-Side) with Centralized Token Management

---

## EXECUTIVE SUMMARY

After comprehensive forensic analysis, the recommended solution is:

**Header-Only (Client-Side) Authentication** with:
- localStorage as primary storage
- Zustand store as cache
- BroadcastChannel for cross-tab/origin token transfer
- Simplified API client token retrieval
- HttpOnly cookies kept for optimization (but not relied upon)

**Why This Solution:**
1. ✅ Works across different ports (localStorage per origin)
2. ✅ Works across different domains (token in header)
3. ✅ Simple (single source of truth: localStorage + Zustand)
4. ✅ No cookie domain issues
5. ✅ Production-ready (works with different domains)

---

## IMPLEMENTATION STEPS

### **Step 1: Export Token Transfer Utilities**

**File:** `packages/shared/src/index.ts`

**Action:** Add token transfer exports

```typescript
// Add to exports
export { 
  getTokenBroadcastChannel,
  transferTokenToMFE,
  receiveTokenFromMFE
} from './lib/token-transfer'
```

---

### **Step 2: Update Login Page to Use Token Transfer**

**File:** `packages/shell/app/auth/login/page.tsx`

**Changes:**
1. Import token transfer utilities
2. After storing token in localStorage, broadcast it via BroadcastChannel
3. Keep URL params for redirects (already working)

**Code:**
```typescript
import { transferTokenToMFE } from '@etelios/shared'

// After storing token (around line 140)
if (user && accessToken) {
  // ... existing code ...
  
  // Broadcast token to all tabs/windows
  const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL
  if (hrmsUrl) {
    transferTokenToMFE(accessToken, hrmsUrl, user, refreshToken || '')
  }
}
```

---

### **Step 3: Update HRMS Page to Use Token Transfer**

**File:** `packages/hrms-mfe/app/page.tsx`

**Changes:**
1. Import token transfer utilities
2. Listen for BroadcastChannel token transfers
3. Keep existing URL params detection (already working)
4. Keep localStorage fallback (already working)

**Code:**
```typescript
import { getTokenBroadcastChannel, receiveTokenFromMFE } from '@etelios/shared'

// In useEffect (around line 40)
useEffect(() => {
  // Priority 1: URL params (existing code - keep as is)
  // Priority 2: Receive from token transfer
  const received = receiveTokenFromMFE()
  if (received.token) {
    localStorage.setItem('access_token', received.token)
    if (received.user) {
      setAuth(received.user, received.token, received.refreshToken || '')
    }
  }
  
  // Priority 3: Listen for BroadcastChannel transfers
  const channel = getTokenBroadcastChannel()
  const unsubscribe = channel.onToken((token, user, refreshToken) => {
    localStorage.setItem('access_token', token)
    if (user) {
      setAuth(user, token, refreshToken || '')
    }
  })
  
  return () => unsubscribe()
}, [setAuth])
```

---

### **Step 4: Simplify API Client Token Retrieval**

**File:** `packages/shared/src/lib/api-client.ts`

**Changes:**
1. Simplify token retrieval (remove complex fallbacks)
2. Keep priority: Zustand store → localStorage
3. Remove embedded token checks (legacy)
4. Keep HttpOnly cookie fallback in API routes (not in client)

**Simplified Code:**
```typescript
// In request interceptor (around line 98)
apiClient.interceptors.request.use(
  async (config) => {
    // ... URL normalization code (keep as is) ...
    
    const store = useAuthStore.getState()
    
    // SIMPLIFIED TOKEN RETRIEVAL
    // Priority 1: Zustand store
    let token: string | null = store.token
    
    // Priority 2: localStorage (if store not ready or empty)
    if (!token && typeof window !== 'undefined') {
      token = localStorage.getItem('access_token') || 
              localStorage.getItem('accessToken')
      
      // Validate token
      if (token && (token.includes('mock') || token.startsWith('mock-') || token.length <= 20)) {
        token = null
      }
      
      // Sync to store if valid
      if (token && store.setToken) {
        store.setToken(token)
      }
    }
    
    // Add Authorization header if token exists
    if (token) {
      config.headers = config.headers || {} as any
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Always send cookies (for same-origin optimization)
    config.withCredentials = true
    
    return config
  },
  (error) => Promise.reject(error)
)
```

---

### **Step 5: Update API Route Helpers (Keep Cookie Fallback)**

**File:** `packages/hrms-mfe/lib/api-route-helpers.ts`

**Changes:**
1. Keep existing cookie fallback (for same-origin optimization)
2. Document that headers are primary, cookies are fallback

**No changes needed** - current implementation is correct:
- Priority 1: Authorization header (from client)
- Priority 2: HttpOnly cookie (for same-origin)

---

### **Step 6: Cleanup Deprecated Code**

**Files to clean:**
1. Remove mock token logic (if any remaining)
2. Remove unused auth helpers
3. Document auth flow

---

## VERIFICATION CHECKLIST

### **Development (localhost)**

- [ ] Login works in Shell (localhost:3000)
- [ ] Token stored in localStorage
- [ ] Token transferred to HRMS via URL params (redirect)
- [ ] Token transferred to HRMS via BroadcastChannel (direct navigation)
- [ ] API calls work in HRMS
- [ ] Page refresh works (token persists)
- [ ] Token refresh works on 401
- [ ] Logout works (clears all storage)

### **Production (different domains)**

- [ ] Login works in Shell
- [ ] Token stored in localStorage
- [ ] Token transferred to HRMS via URL params
- [ ] Token transferred to HRMS via BroadcastChannel (if same browser)
- [ ] API calls work in HRMS
- [ ] Page refresh works
- [ ] Token refresh works
- [ ] Logout works

---

## MIGRATION TIMELINE

**Phase 1: Token Transfer Utilities (Day 1)**
- ✅ Create `token-transfer.ts` (DONE)
- ⏳ Export from shared package
- ⏳ Test BroadcastChannel

**Phase 2: Update Login Flow (Day 1-2)**
- ⏳ Update Shell login page
- ⏳ Test token transfer

**Phase 3: Update HRMS Flow (Day 2)**
- ⏳ Update HRMS page
- ⏳ Test token reception

**Phase 4: Simplify API Client (Day 2-3)**
- ⏳ Simplify token retrieval
- ⏳ Test API calls

**Phase 5: Testing & Deployment (Day 3-4)**
- ⏳ Full testing
- ⏳ Production deployment

---

## ROLLBACK PLAN

If issues arise:

1. **Keep current implementation** (URL params + localStorage)
2. **Remove BroadcastChannel** (if causing issues)
3. **Keep HttpOnly cookies** (as fallback)

**Current state is functional** - improvements are incremental.

---

## NOTES

- **HttpOnly cookies are kept** for same-origin optimization (Shell → Shell API routes)
- **BroadcastChannel is additive** - doesn't break existing flow
- **URL params remain** for redirects (most reliable)
- **localStorage is primary** - single source of truth

---

**END OF IMPLEMENTATION GUIDE**

