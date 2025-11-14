# Admin URL Configuration Guide

## Difference Between `NEXT_PUBLIC_ADMIN_URL` and `NEXT_PUBLIC_ADMIN_API_URL`

### 1. `NEXT_PUBLIC_ADMIN_URL` 
**Kya hai:** Admin Micro Frontend (MFE) application ka URL  
**Kahan use hota hai:** Shell app mein routing/navigation ke liye  
**Kya dalna hai:** Admin MFE ka Azure App Service URL

**Example:**
```
NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net
```

**Kahan configure karein:**
- **Shell App (etelios-hrms-shell)** mein configure karein
- Azure Portal → Shell App Service → Configuration → Application Settings

**Use case:**
- Jab user `/admin` route par click kare, tab shell app is URL par redirect karega
- Micro frontend routing ke liye use hota hai

---

### 2. `NEXT_PUBLIC_ADMIN_API_URL`
**Kya hai:** Backend API endpoint for Admin module  
**Kahan use hota hai:** Admin MFE app mein API calls ke liye  
**Kya dalna hai:** Backend API ka admin endpoint URL

**Example:**
```
NEXT_PUBLIC_ADMIN_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/admin
```

**Kahan configure karein:**
- **Admin MFE App (etelios-hrms-admin)** mein configure karein
- Azure Portal → Admin App Service → Configuration → Application Settings

**Use case:**
- Admin MFE app backend se data fetch karne ke liye is URL ko use karta hai
- API calls like: `/api/admin/tenants`, `/api/admin/users`, etc.

---

## Configuration Summary

### Shell App (etelios-hrms-shell) Configuration:
```bash
# Admin Micro Frontend URL (for routing)
NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net
```

### Admin MFE App (etelios-hrms-admin) Configuration:
```bash
# Backend API Base URL
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api

# Admin API Endpoint (optional - auto-constructed if not set)
NEXT_PUBLIC_ADMIN_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/admin
```

---

## Visual Flow

```
User clicks /admin
    ↓
Shell App (uses NEXT_PUBLIC_ADMIN_URL)
    ↓
Redirects to: https://etelios-hrms-admin.azurewebsites.net
    ↓
Admin MFE loads
    ↓
Admin MFE makes API calls (uses NEXT_PUBLIC_ADMIN_API_URL)
    ↓
Backend API: https://etelios-app-service...azurewebsites.net/api/admin/tenants
```

---

## Important Notes

1. **NEXT_PUBLIC_ADMIN_URL** = Frontend application URL (Admin MFE)
2. **NEXT_PUBLIC_ADMIN_API_URL** = Backend API URL (Admin endpoints)
3. Dono alag-alag services ke liye configure karein
4. Agar `NEXT_PUBLIC_ADMIN_API_URL` set nahi hai, to automatically `${API_BASE_URL}/api/admin` se construct ho jayega

---

## Quick Reference

| Variable | Service | Value Example |
|----------|---------|---------------|
| `NEXT_PUBLIC_ADMIN_URL` | Shell App | `https://etelios-hrms-admin.azurewebsites.net` |
| `NEXT_PUBLIC_ADMIN_API_URL` | Admin MFE | `https://backend.azurewebsites.net/api/admin` |

