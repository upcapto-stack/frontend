# Azure App Service Environment Variables - Complete Explanation

## ✅ Haan, Sab Variables Read Hote Hain - Lekin Kuch Auto-Generated Hain

---

## 🔴 AZURE AUTO-GENERATED VARIABLES (Manually Set Mat Karein)

Ye variables **Azure automatically set karta hai**. Aapko manually set karne ki zarurat nahi hai:

### Application Insights Variables:
```
APPINSIGHTS_INSTRUMENTATIONKEY          → Azure auto-set karta hai
APPINSIGHTS_PROFILERFEATURE_VERSION     → Azure auto-set karta hai
APPINSIGHTS_SNAPSHOTFEATURE_VERSION     → Azure auto-set karta hai
APPLICATIONINSIGHTS_CONFIGURATION_CONTENT → Azure auto-set karta hai
APPLICATIONINSIGHTS_CONNECTION_STRING   → Azure auto-set karta hai
ApplicationInsightsAgent_EXTENSION_VERSION → Azure auto-set karta hai
InstrumentationEngine_EXTENSION_VERSION → Azure auto-set karta hai
SnapshotDebugger_EXTENSION_VERSION      → Azure auto-set karta hai
XDT_MicrosoftApplicationInsights_BaseExtensions → Azure auto-set karta hai
XDT_MicrosoftApplicationInsights_Mode   → Azure auto-set karta hai
```

### Diagnostic Services:
```
DiagnosticServices_EXTENSION_VERSION    → Azure auto-set karta hai
```

### Docker & CI/CD:
```
DOCKER_ENABLE_CI                        → Azure auto-set karta hai (true/false)
```

### Logging:
```
WEBSITE_HTTPLOGGING_RETENTION_DAYS      → Azure auto-set karta hai (default: 7)
```

### Storage:
```
WEBSITES_ENABLE_APP_SERVICE_STORAGE     → Azure auto-set karta hai (true/false)
```

**⚠️ Important:** In variables ko manually set mat karein. Azure automatically manage karta hai.

---

## 🟢 FRONTEND APP KE LIYE REQUIRED VARIABLES

Ye variables **aapko manually set karne hain** kyunki ye app ke liye zaruri hain:

### 1. Node.js Configuration:
```
NODE_ENV=production                     → App environment (required)
NEXT_TELEMETRY_DISABLED=1               → Next.js telemetry disable (optional but recommended)
```

### 2. Port Configuration:
```
PORT=3000                                → App port (required)
WEBSITES_PORT=3000                       → Azure port (required, PORT ke saath match karna chahiye)
HOSTNAME=0.0.0.0                         → Host binding (required)
```

### 3. Backend API URLs:
```
NEXT_PUBLIC_API_BASE_URL                → Backend API base URL (required)
NEXT_PUBLIC_API_URL                     → Backend API URL (required, usually same as BASE_URL)
```

### 4. Micro Frontend URLs (Shell App ke liye):
```
NEXT_PUBLIC_CRM_URL                     → CRM MFE URL (required)
NEXT_PUBLIC_HRMS_URL                    → HRMS MFE URL (required)
NEXT_PUBLIC_INVENTORY_URL               → Inventory MFE URL (required)
NEXT_PUBLIC_FINANCIAL_URL               → Financial MFE URL (required)
NEXT_PUBLIC_SALES_URL                   → Sales MFE URL (required)
NEXT_PUBLIC_ADMIN_URL                   → Admin MFE URL (required)
```

### 5. Module-Specific API URLs (Each MFE ke liye):
```
NEXT_PUBLIC_CRM_API_URL                 → CRM backend API endpoint (optional, auto-constructed if not set)
NEXT_PUBLIC_HRMS_API_URL                → HRMS backend API endpoint (optional)
NEXT_PUBLIC_PAYROLL_API_URL             → Payroll backend API endpoint (optional)
NEXT_PUBLIC_INVENTORY_API_URL           → Inventory backend API endpoint (optional)
NEXT_PUBLIC_FINANCIAL_API_URL           → Financial backend API endpoint (optional)
NEXT_PUBLIC_SALES_API_URL               → Sales backend API endpoint (optional)
NEXT_PUBLIC_ADMIN_API_URL               → Admin backend API endpoint (optional)
```

### 6. Application Configuration:
```
NEXT_PUBLIC_APP_NAME                    → App name (optional)
NEXT_PUBLIC_APP_ENV                     → App environment (optional)
```

---

## 📋 VARIABLE USAGE SUMMARY

### Shell App (etelios-hrms-shell) - Port 3000:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3000`
- `WEBSITES_PORT=3000`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_CRM_URL`
- `NEXT_PUBLIC_HRMS_URL`
- `NEXT_PUBLIC_INVENTORY_URL`
- `NEXT_PUBLIC_FINANCIAL_URL`
- `NEXT_PUBLIC_SALES_URL`
- `NEXT_PUBLIC_ADMIN_URL`

**Optional:**
- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_APP_ENV`

### CRM MFE (etelios-hrms-crm) - Port 3001:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3001`
- `WEBSITES_PORT=3001`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`

**Optional:**
- `NEXT_PUBLIC_CRM_API_URL` (auto-constructed if not set)

### HRMS MFE (etelios-hrms-hrms) - Port 3002:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3002`
- `WEBSITES_PORT=3002`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`

**Optional:**
- `NEXT_PUBLIC_HRMS_API_URL`
- `NEXT_PUBLIC_PAYROLL_API_URL`

### Inventory MFE (etelios-hrms-inventory) - Port 3003:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3003`
- `WEBSITES_PORT=3003`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`

**Optional:**
- `NEXT_PUBLIC_INVENTORY_API_URL`

### Financial MFE (etelios-hrms-financial) - Port 3004:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3004`
- `WEBSITES_PORT=3004`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`

**Optional:**
- `NEXT_PUBLIC_FINANCIAL_API_URL`

### Sales MFE (etelios-hrms-sales) - Port 3005:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3005`
- `WEBSITES_PORT=3005`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`

**Optional:**
- `NEXT_PUBLIC_SALES_API_URL`

### Admin MFE (etelios-hrms-admin) - Port 3006:
**Required:**
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- `PORT=3006`
- `WEBSITES_PORT=3006`
- `HOSTNAME=0.0.0.0`
- `NEXT_PUBLIC_API_BASE_URL`

**Optional:**
- `NEXT_PUBLIC_ADMIN_API_URL`

---

## ✅ FINAL ANSWER

**Haan, sab variables read hote hain**, lekin:

1. **Azure Auto-Generated Variables** → Azure automatically set karta hai, manually set mat karein
2. **NEXT_PUBLIC_* Variables** → Aapko manually set karne hain (app ke liye zaruri)
3. **NODE_ENV, PORT, etc.** → Aapko manually set karne hain

**Important:** 
- Azure auto-generated variables ko manually set karne se conflict ho sakta hai
- Sirf `NEXT_PUBLIC_*` aur app configuration variables manually set karein
- Baaki sab Azure automatically handle karta hai

---

## 🔍 VERIFICATION

Agar aapko verify karna hai ki variables read ho rahe hain:

1. **Browser Console:**
   ```javascript
   console.log(process.env.NEXT_PUBLIC_API_BASE_URL)
   ```

2. **Server-side (API routes):**
   ```javascript
   console.log(process.env.NEXT_PUBLIC_API_BASE_URL)
   ```

3. **Azure Logs:**
   - Azure Portal → App Service → Log stream
   - Check karein ki app start hote waqt variables load ho rahe hain

---

## 📝 QUICK CHECKLIST

- [ ] Azure auto-generated variables manually set nahi kiye
- [ ] NEXT_PUBLIC_* variables correctly set kiye
- [ ] PORT aur WEBSITES_PORT match kar rahe hain
- [ ] NODE_ENV=production set hai
- [ ] Backend API URLs correct hain
- [ ] Micro frontend URLs correct hain

