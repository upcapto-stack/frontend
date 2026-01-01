# 🧪 Local Testing Setup - Live Backend API

## 📋 Overview

Live backend API ko locally test karne ke liye setup guide.

**Live Backend URL:** `https://98.70.245.87/api/<service>/<endpoint>`

---

## 🚀 Quick Setup

### Step 1: Create `.env.local` Files

Har package mein `.env.local` file create karein:

#### 1. Shell Package (Main)
```bash
# packages/shell/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

#### 2. HRMS MFE
```bash
# packages/hrms-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

#### 3. CRM MFE
```bash
# packages/crm-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

#### 4. Inventory MFE
```bash
# packages/inventory-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

#### 5. Financial MFE
```bash
# packages/financial-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

#### 6. Sales MFE
```bash
# packages/sales-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

#### 7. Admin MFE
```bash
# packages/admin-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
```

---

## 📝 Automated Setup Script

Run this command to create all `.env.local` files automatically:

```bash
# Root directory se run karein
cat > setup-live-backend.sh << 'EOF'
#!/bin/bash

API_URL="https://98.70.245.87/api"

PACKAGES=(
  "packages/shell"
  "packages/hrms-mfe"
  "packages/crm-mfe"
  "packages/inventory-mfe"
  "packages/financial-mfe"
  "packages/sales-mfe"
  "packages/admin-mfe"
)

for package in "${PACKAGES[@]}"; do
  if [ -d "$package" ]; then
    echo "Creating .env.local for $package"
    echo "NEXT_PUBLIC_API_BASE_URL=$API_URL" > "$package/.env.local"
    echo "✅ Created $package/.env.local"
  else
    echo "⚠️  Directory not found: $package"
  fi
done

echo ""
echo "✅ All .env.local files created!"
echo "📝 Next step: Restart your development servers"
EOF

chmod +x setup-live-backend.sh
./setup-live-backend.sh
```

---

## 🔄 Step 2: Restart Development Servers

Environment variables load karne ke liye servers restart karein:

```bash
# Sab servers stop karein
pkill -f "next dev"

# Phir restart karein
pnpm dev:all
```

---

## ✅ Step 3: Verify Configuration

### Browser Console Check

1. Browser mein app open karein
2. Developer Console (F12) open karein
3. Console mein check karein:
   ```
   ⚠️ NEXT_PUBLIC_API_BASE_URL is not set
   ```
   Agar yeh warning nahi aayi, to configuration sahi hai!

### Test API Call

Browser console mein run karein:
```javascript
// Check if API URL is set
console.log('API Base URL:', process.env.NEXT_PUBLIC_API_BASE_URL)

// Test API call
fetch('https://98.70.245.87/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@test.com', password: 'test123' })
})
.then(r => r.json())
.then(console.log)
.catch(console.error)
```

---

## 🧪 Testing Different Services

### API Endpoint Structure

Live backend ka format:
```
https://98.70.245.87/api/<service>/<endpoint>
```

### Examples:

| Service | Endpoint | Full URL |
|---------|----------|----------|
| **Auth** | `/api/auth/login` | `https://98.70.245.87/api/auth/login` |
| **HRMS** | `/api/hrms/dashboard/stats` | `https://98.70.245.87/api/hrms/dashboard/stats` |
| **HR** | `/api/hr/employees` | `https://98.70.245.87/api/hr/employees` |
| **JTS** | `/api/jts/tasks` | `https://98.70.245.87/api/jts/tasks` |
| **Attendance** | `/api/attendance/today` | `https://98.70.245.87/api/attendance/today` |
| **Payroll** | `/api/payroll/stats` | `https://98.70.245.87/api/payroll/stats` |
| **Incentive** | `/api/hr/incentive/claims` | `https://98.70.245.87/api/hr/incentive/claims` |

---

## 🔍 Troubleshooting

### Issue 1: API Calls Still Going to Localhost

**Solution:**
1. `.env.local` files check karein
2. Servers restart karein (environment variables load karne ke liye)
3. Browser cache clear karein

### Issue 2: CORS Errors

**Solution:**
Backend team se confirm karein ki CORS properly configured hai:
- Frontend domain allow kiya gaya hai
- Required headers allow kiye gaye hain

### Issue 3: SSL Certificate Errors

**Solution:**
Development mein self-signed certificates allow karne ke liye:
- Browser settings check karein
- Backend team se valid SSL certificate request karein

### Issue 4: 404 Not Found

**Solution:**
1. API endpoint path verify karein
2. Backend team se confirm karein ki endpoint exist karta hai
3. Request method (GET/POST) verify karein

---

## 📊 API Health Check

Test script create karein:

```bash
# test-api.sh
#!/bin/bash

BASE_URL="https://98.70.245.87/api"

echo "=== Testing Live Backend API ==="
echo ""

ENDPOINTS=(
  "auth/login:POST"
  "hrms/dashboard/stats:GET"
  "hr/employees:GET"
  "jts/tasks:GET"
  "attendance/today:GET"
)

for endpoint_info in "${ENDPOINTS[@]}"; do
  endpoint=$(echo $endpoint_info | cut -d: -f1)
  method=$(echo $endpoint_info | cut -d: -f2)
  
  echo "Testing: $method $endpoint"
  
  if [ "$method" = "POST" ]; then
    status=$(curl -s -o /dev/null -w "%{http_code}" -X POST \
      -H "Content-Type: application/json" \
      -d '{"email":"test@test.com","password":"test"}' \
      "$BASE_URL/$endpoint" -k)
  else
    status=$(curl -s -o /dev/null -w "%{http_code}" \
      "$BASE_URL/$endpoint" -k)
  fi
  
  if [ "$status" = "200" ] || [ "$status" = "400" ]; then
    echo "  ✅ Status: $status (Endpoint accessible)"
  else
    echo "  ❌ Status: $status"
  fi
  echo ""
done
```

---

## 🔐 Authentication

Live backend ko test karne ke liye:

1. **Login API se token get karein:**
   ```bash
   curl -X POST https://98.70.245.87/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"your-email@example.com","password":"your-password"}' \
     -k
   ```

2. **Token ko localStorage mein save karein** (browser console se):
   ```javascript
   localStorage.setItem('access_token', 'YOUR_TOKEN_HERE')
   ```

3. **API calls automatically token include hoga** (api-client.ts handle karta hai)

---

## 📝 Notes

1. **Environment Variables:**
   - `.env.local` files git mein commit nahi hoti (`.gitignore` mein hain)
   - Har developer ko apni machine par create karni hogi

2. **Development vs Production:**
   - Development: `.env.local` use hota hai
   - Production: Azure App Service settings use hoti hain

3. **API Base URL Format:**
   - Always `/api` suffix include karein
   - Example: `https://98.70.245.87/api` ✅
   - Not: `https://98.70.245.87` ❌

---

## ✅ Checklist

- [ ] All `.env.local` files created
- [ ] `NEXT_PUBLIC_API_BASE_URL` set to `https://98.70.245.87/api`
- [ ] Development servers restarted
- [ ] Browser console mein no warnings
- [ ] Test API call successful
- [ ] Authentication working

---

**Ready to test! 🚀**

