# ⚡ Backend Quick Setup Guide

## 🚀 5-Minute Setup for Backend Developer

### Step 1: Create `/api` Endpoint (2 minutes)

```javascript
// In your main gateway file (app.js/server.js)
app.get('/api', async (req, res) => {
  res.json({
    "service": "Etelios API Gateway",
    "version": "1.0.0",
    "status": "operational", 
    "services": {
      "auth": {
        "name": "auth-service",
        "basePath": "/api/auth",
        "url": "https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net",
        "status": "online"
      },
      "hr": {
        "name": "hr-service", 
        "basePath": "/api/hr",
        "url": "https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net",
        "status": "online"
      },
      "payroll": {
        "name": "payroll-service",
        "basePath": "/api/payroll", 
        "url": "http://localhost:3004",
        "status": "offline",
        "note": "Not deployed yet"
      }
      // Add more services as you deploy them
    }
  })
})
```

### Step 2: Add Proxy Routes (2 minutes)

```javascript
// Proxy auth requests
app.use('/api/auth', (req, res) => {
  // Forward to: https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net/api/auth
  proxyToService(req, res, 'https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net')
})

// Proxy HR requests  
app.use('/api/hr', (req, res) => {
  // Forward to: https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/hr
  proxyToService(req, res, 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net')
})

// Simple proxy function
function proxyToService(req, res, targetUrl) {
  const fullUrl = targetUrl + req.originalUrl
  // Use your preferred HTTP client (axios, fetch, etc.)
  // Forward the request and return response
}
```

### Step 3: Test (1 minute)

```bash
# Test discovery
curl https://your-gateway.com/api

# Should return service list ✅
```

## 🎯 Adding New Service

When you deploy a new service:

```javascript
// 1. Add to services object in /api endpoint
"attendance": {
  "name": "attendance-service",
  "basePath": "/api/attendance",
  "url": "https://etelios-attendance-service.azurewebsites.net", 
  "status": "online"
}

// 2. Add proxy route
app.use('/api/attendance', (req, res) => {
  proxyToService(req, res, 'https://etelios-attendance-service.azurewebsites.net')
})
```

**That's it! Frontend automatically detects and uses new service! 🎉**

## 📋 Current Services to Configure

Based on your setup:

```javascript
const services = {
  // ✅ ALREADY WORKING
  "auth": {
    "url": "https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net",
    "status": "online"
  },
  "hr": {
    "url": "https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net", 
    "status": "online"
  },
  
  // ⚠️ NEED TO DEPLOY
  "attendance": { "url": "localhost:3003", "status": "offline" },
  "payroll": { "url": "localhost:3004", "status": "offline" },
  "crm": { "url": "localhost:3005", "status": "offline" },
  "inventory": { "url": "localhost:3006", "status": "offline" },
  "sales": { "url": "localhost:3007", "status": "offline" },
  "financial": { "url": "localhost:3009", "status": "offline" }
}
```

## 🎯 Priority Order

1. **HIGH**: Payroll, Attendance (core HRMS features)
2. **MEDIUM**: CRM, Inventory (business features)  
3. **LOW**: Analytics, Monitoring (nice-to-have)

**Deploy in this order for maximum impact! 🚀**
