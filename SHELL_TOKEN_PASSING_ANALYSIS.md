# Shell Sidebar - Token Passing Analysis

## Kaise Token Pass Ho Raha Hai

### Level 1: Menu Items Definition (Static)
**Lines 264-278 (HR Management section):**
```typescript
{
  id: 'hr',
  label: 'HR Management',
  children: [
    { id: 'hr-dashboard', label: 'HR Dashboard', href: buildHRMSUrlWithToken('/') },
    { id: 'employees', label: 'Employees', href: buildHRMSUrlWithToken('/employees') },
    { id: 'stores', label: 'Stores', href: buildHRMSUrlWithToken('/stores') },
    // ... more items
  ]
}
```

**Function: `buildHRMSUrlWithToken()`**
- HRMS URL + path concatenate karta hai
- Example: `http://localhost:3002/employees`
- Compile time pe URL ready ho jata hai

---

### Level 2: useEffect - Dynamic Token Addition (Runtime)
**Lines 43-122:**
```typescript
useEffect(() => {
  const updateMenuItemsWithTokens = (items: MenuItem[]): MenuItem[] => {
    return items.map(item => {
      // 1. Check if URL is HRMS (different origin)
      if (urlObj.origin === hrmsUrlObj.origin) {
        
        // 2. Get tokens from localStorage
        const token = localStorage.getItem('access_token') || 
                      localStorage.getItem('accessToken') ||
                      localStorage.getItem('token')
        
        // 3. Validate token
        if (token && token.length > 20 && !token.includes('mock')) {
          
          // 4. Add token to URL params
          urlObj.searchParams.set('token', token)
          
          // 5. Add user data (Base64)
          const userData = localStorage.getItem('user_data')
          if (userData) {
            const userDataEncoded = btoa(JSON.stringify(user))
            urlObj.searchParams.set('user', userDataEncoded)
          }
          
          // 6. Add refresh token
          const refreshToken = localStorage.getItem('refresh_token')
          if (refreshToken) {
            urlObj.searchParams.set('refreshToken', refreshToken)
          }
          
          // 7. Update menu item href
          updatedItem.href = urlObj.toString()
        }
      }
      
      // Recursively update children
      if (item.children) {
        updatedItem.children = updateMenuItemsWithTokens(item.children)
      }
      
      return updatedItem
    })
  }
  
  // Update all menu items
  const updatedMenuItems = updateMenuItemsWithTokens(baseMenuItems)
  setMenuItems(updatedMenuItems)
}, [user?.role])
```

**What happens:**
1. Component mount hone pe run hota hai
2. Menu items me se HRMS URLs dhundta hai
3. localStorage se tokens extract karta hai
4. URL me token, user, refreshToken add karta hai
5. Updated menu items state me store karta hai
6. Child menu items ko bhi recursively update karta hai

**Result:**
```
Original: http://localhost:3002/employees
Updated:  http://localhost:3002/employees?token=xxx&user=yyy&refreshToken=zzz
```

---

### Level 3: onClick Handler - Final Token Addition (Click Time)
**Lines 530-620:**
```typescript
onClick={(e) => {
  if (item.href.startsWith('http://') || item.href.startsWith('https://')) {
    
    // 1. CRITICAL: Add token to HRMS URLs dynamically (Lines 565-609)
    let finalUrl = item.href
    const urlObj = new URL(item.href)
    const hrmsUrl = getHRMSUrl()
    
    // 2. Check if target is HRMS
    if (urlObj.origin === hrmsUrlObj.origin) {
      
      // 3. Get token from localStorage
      const token = localStorage.getItem('access_token') || 
                    localStorage.getItem('accessToken') ||
                    localStorage.getItem('token')
      
      // 4. Add token to URL
      if (token && token.length > 20 && !token.includes('mock')) {
        const separator = urlObj.search ? '&' : '?'
        urlObj.search += `${separator}token=${encodeURIComponent(token)}`
        
        // 5. Add user data
        const userData = localStorage.getItem('user_data')
        if (userData) {
          const user = JSON.parse(userData)
          const userDataEncoded = btoa(JSON.stringify(user))
          urlObj.search += `&user=${encodeURIComponent(userDataEncoded)}`
        }
        
        // 6. Add refresh token
        const refreshToken = localStorage.getItem('refresh_token')
        if (refreshToken && !refreshToken.includes('mock')) {
          urlObj.search += `&refreshToken=${encodeURIComponent(refreshToken)}`
        }
        
        finalUrl = urlObj.toString()
        console.log('✅ [Sidebar] Token added to HRMS URL dynamically')
      }
    }
    
    // 7. Navigate with token
    window.location.href = finalUrl
  }
}}
```

**Why onClick Handler Also?**
- useEffect se updated URL already hai
- Par agar localStorage me token change ho gaya ho (new login)
- Tab onClick pe latest token use karta hai
- Extra safety layer hai

---

## Complete Token Flow

```
1. MENU DEFINITION (Static)
   buildHRMSUrlWithToken('/employees')
   ↓
   http://localhost:3002/employees

2. useEffect (Component Mount)
   Extract tokens from localStorage
   ↓
   http://localhost:3002/employees?token=xxx&user=yyy&refreshToken=zzz
   ↓
   Store in menuItems state

3. USER CLICKS (onClick)
   Get latest token from localStorage
   ↓
   Add/Update token in URL
   ↓
   http://localhost:3002/employees?token=NEW_TOKEN&user=yyy&refreshToken=zzz
   ↓
   window.location.href = finalUrl
   ↓
   Navigate to HRMS with token ✅
```

---

## Key Points

1. **Three-Layer Protection:**
   - Static URL building
   - Dynamic useEffect update
   - Runtime onClick verification

2. **Token Sources (Priority Order):**
   - `access_token`
   - `accessToken`
   - `token`

3. **Token Validation:**
   - Length > 20 characters
   - Not containing "mock"
   - Not starting with "mock-"

4. **Additional Data:**
   - `token` - Access token
   - `user` - Base64 encoded user data
   - `refreshToken` - Refresh token

5. **Navigation:**
   - Uses `window.location.href`
   - Same window navigation
   - Not new tab

---

## Example: HR Dashboard Button

**Menu Item:**
```typescript
{ 
  id: 'hr-dashboard', 
  label: 'HR Dashboard', 
  href: buildHRMSUrlWithToken('/') 
}
```

**After useEffect:**
```typescript
{
  id: 'hr-dashboard',
  label: 'HR Dashboard',
  href: 'http://localhost:3002/?token=eyJhbGc...&user=eyJpZCI...&refreshToken=eyJhbGc...'
}
```

**On Click:**
```
1. Latest token extract
2. URL update
3. Navigate: window.location.href = finalUrl
4. HRMS receives token ✅
```

---

## HRMS Me Same Implement Karna Hai

Exact same approach:
1. Menu items define karte waqt URLs ready ho
2. useEffect se tokens add ho dynamically
3. onClick handler se final verification

**Files to Update in HRMS:**
- `packages/hrms-mfe/components/Sidebar.tsx`

**Approach:**
1. Check if link is external (cross-microservice)
2. Add tokens to external URLs only
3. Internal HRMS navigation - no token in URL
