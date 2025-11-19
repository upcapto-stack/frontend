# 🤔 कैसे काम करता है? Step by Step

## 😕 आपका Confusion
"मुझे कहीं तो URLs update करने ही पड़ेंगे ना?"

## ✅ Answer: हाँ, लेकिन सिर्फ **एक जगह**!

---

## 🎯 3 तरीके हैं URLs update करने के:

### 1️⃣ **Manual Update (सबसे आसान)**

**File**: `packages/shell/lib/microservice-registry.ts`
**Line 26** पर बस यह change करें:

```typescript
// BEFORE:
gateway: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',

// AFTER (आपका नया URL):
gateway: 'https://your-new-backend-url.com',
```

**बस! हो गया!** 🎉

---

### 2️⃣ **Environment Variable (Recommended)**

**File**: `packages/shell/.env.local` (create करें)

```bash
# Add this single line:
NEXT_PUBLIC_GATEWAY_URL=https://your-new-backend-url.com
```

**Code automatically pick करेगा!**

---

### 3️⃣ **Automatic from Backend (Best)**

**Backend developer** को बस यह करना है:

```javascript
// Backend में /api endpoint बनाएं:
app.get('/api', (req, res) => {
  res.json({
    services: {
      auth: { url: 'https://new-auth-service.com', status: 'online' },
      hr: { url: 'https://new-hr-service.com', status: 'online' },
      payroll: { url: 'https://new-payroll-service.com', status: 'online' }
    }
  })
})
```

**Frontend automatically update हो जाएगा!** 🚀

---

## 🔄 कैसे काम करता है?

### Step 1: Frontend starts
```
Frontend: "Let me check what services are available..."
```

### Step 2: Calls backend
```
GET https://your-backend.com/api
```

### Step 3: Backend responds
```json
{
  "services": {
    "auth": { "url": "https://auth-service.com", "status": "online" },
    "hr": { "url": "https://hr-service.com", "status": "online" },
    "payroll": { "url": "https://payroll-service.com", "status": "offline" }
  }
}
```

### Step 4: Frontend updates automatically
```
Frontend: "Got it! Now I know where all services are!"
```

### Step 5: API calls work automatically
```typescript
// You write:
const employees = await apiUtils.get('/api/hr/employees')

// System automatically calls:
// https://hr-service.com/api/hr/employees
```

---

## 🎯 Real Example

### आपका Current Setup:
```
Gateway: https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net
```

### नया Backend Deploy करना है?

**Option A**: File में change करें
```typescript
gateway: 'https://your-new-production-backend.com'
```

**Option B**: Environment variable
```bash
NEXT_PUBLIC_GATEWAY_URL=https://your-new-production-backend.com
```

**Option C**: Backend automatically बताए
```
Backend /api endpoint से सभी service URLs भेजे
```

---

## 💡 Key Point

### पहले (Nightmare):
```typescript
// 10 different places to update:
const HRMS_URL = 'https://hrms1.com'
const AUTH_URL = 'https://auth1.com'  
const PAYROLL_URL = 'https://payroll1.com'
const CRM_URL = 'https://crm1.com'
// ... 6 more URLs
```

### अब (Dream):
```typescript
// सिर्फ 1 जगह:
gateway: 'https://your-main-backend.com'

// बाकी सब automatic! 🎉
```

---

## 🚀 Summary

**Q**: कहाँ URLs update करूं?
**A**: सिर्फ **एक जगह** - Gateway URL!

**Q**: कितनी जगह change करना पड़ेगा?
**A**: **सिर्फ 1 line!**

**Q**: नए microservice add करना है?
**A**: Backend में add करें, frontend **automatically detect** करेगा!

**Q**: Service down हो गई?
**A**: **Automatic fallback** - users को पता भी नहीं चलेगा!

---

## 🎯 Action Required

**अभी आपको करना है:**

1. **Choose करें** कौन सा option use करना है (1, 2, या 3)
2. **Update करें** सिर्फ gateway URL (1 line!)
3. **Test करें** - सब automatic काम करेगा!

**That's it!** 🎉

**No more URL management headaches!** 😎
