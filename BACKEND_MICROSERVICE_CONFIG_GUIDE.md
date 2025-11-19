# 🚀 Backend Microservice Configuration Guide

## 📋 Overview
This guide helps backend developers configure the API Gateway to work seamlessly with the frontend's centralized microservice management system.

## 🎯 Goal
Frontend expects a **single gateway URL** that automatically discovers and routes to all microservices.

---

## 🔧 Required API Gateway Configuration

### 1. **Main Gateway Endpoint** `/api`

The frontend calls this endpoint to discover all available services:

```javascript
// Express.js Example
app.get('/api', (req, res) => {
  res.json({
    "service": "Etelios API Gateway - All Microservices",
    "version": "1.0.0",
    "status": "operational",
    "message": "Welcome to Etelios HRMS & ERP API Gateway",
    "baseUrl": "https://your-gateway-url.azurewebsites.net",
    "endpoints": {
      "health": "/health",
      "api": "/api",
      "services": [
        "/ws",
        "/api/auth",
        "/api/hr", 
        "/api/transfers",
        "/api/hr-letter",
        "/api/attendance",
        "/api/payroll",
        "/api/crm",
        "/api/inventory",
        "/api/sales",
        "/api/purchase",
        "/api/financial",
        "/api/documents",
        "/api/service",
        "/api/cpp",
        "/api/prescription",
        "/api/analytics",
        "/api/notification",
        "/api/monitoring",
        "/api/tenants"
      ]
    },
    "services": {
      // Service configurations (see below)
    },
    "documentation": {
      "swagger": "/api-docs",
      "postman": "/postman/HRMS-API-Collection.json",
      "frontendGuide": "See FRONTEND-API-ACCESS.md"
    },
    "timestamp": new Date().toISOString(),
    "environment": process.env.NODE_ENV || "development"
  })
})
```

### 2. **Service Registry Configuration**

Each service must be configured in the `services` object:

```javascript
const services = {
  // ✅ ONLINE SERVICES (Deployed to Azure)
  "auth": {
    "name": "auth-service",
    "port": 3001,
    "basePath": "/api/auth",
    "url": "https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net",
    "isWebSocket": false,
    "status": "online",
    "note": null
  },
  "hr": {
    "name": "hr-service", 
    "port": 3002,
    "basePath": "/api/hr",
    "url": "https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net",
    "isWebSocket": false,
    "status": "online",
    "note": null
  },
  
  // ❌ OFFLINE SERVICES (Not deployed yet)
  "attendance": {
    "name": "attendance-service",
    "port": 3003,
    "basePath": "/api/attendance", 
    "url": "http://localhost:3003",
    "isWebSocket": false,
    "status": "offline",
    "note": "Service not deployed to Azure yet. Configure service URL via environment variable."
  },
  "payroll": {
    "name": "payroll-service",
    "port": 3004,
    "basePath": "/api/payroll",
    "url": "http://localhost:3004", 
    "isWebSocket": false,
    "status": "offline",
    "note": "Service not deployed to Azure yet. Configure service URL via environment variable."
  },
  
  // 🔄 WEBSOCKET SERVICES
  "realtime": {
    "name": "realtime-service",
    "port": 3021,
    "basePath": "/ws",
    "url": "http://localhost:3021",
    "isWebSocket": true,
    "status": "unknown",
    "note": "WebSocket service - status check not available"
  }
}
```

---

## 🛠️ Implementation Examples

### **Node.js/Express Implementation**

```javascript
const express = require('express')
const app = express()

// Service registry
const serviceRegistry = {
  auth: {
    name: 'auth-service',
    port: 3001,
    basePath: '/api/auth',
    url: process.env.AUTH_SERVICE_URL || 'https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net',
    isWebSocket: false,
    status: 'online'
  },
  hr: {
    name: 'hr-service',
    port: 3002, 
    basePath: '/api/hr',
    url: process.env.HR_SERVICE_URL || 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',
    isWebSocket: false,
    status: 'online'
  },
  // Add more services...
}

// Health check for individual services
async function checkServiceHealth(serviceUrl) {
  try {
    const response = await fetch(`${serviceUrl}/health`, { timeout: 5000 })
    return response.ok ? 'online' : 'offline'
  } catch (error) {
    return 'offline'
  }
}

// Update service statuses
async function updateServiceStatuses() {
  for (const [key, service] of Object.entries(serviceRegistry)) {
    if (!service.isWebSocket && service.url.startsWith('http')) {
      service.status = await checkServiceHealth(service.url)
    }
  }
}

// Main discovery endpoint
app.get('/api', async (req, res) => {
  // Update service statuses before responding
  await updateServiceStatuses()
  
  res.json({
    service: "Etelios API Gateway - All Microservices",
    version: "1.0.0", 
    status: "operational",
    message: "Welcome to Etelios HRMS & ERP API Gateway",
    baseUrl: process.env.GATEWAY_URL || "https://your-gateway.azurewebsites.net",
    services: serviceRegistry,
    endpoints: {
      health: "/health",
      api: "/api",
      // List all available endpoints
      ...Object.fromEntries(
        Object.entries(serviceRegistry).map(([key, service]) => [key, service.basePath])
      )
    },
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development"
  })
})

// Proxy requests to microservices
app.use('/api/auth/*', (req, res) => {
  const authService = serviceRegistry.auth
  if (authService.status === 'online') {
    // Proxy to auth service
    proxyRequest(req, res, authService.url)
  } else {
    res.status(503).json({ error: 'Auth service is currently unavailable' })
  }
})

app.use('/api/hr/*', (req, res) => {
  const hrService = serviceRegistry.hr
  if (hrService.status === 'online') {
    // Proxy to HR service
    proxyRequest(req, res, hrService.url)
  } else {
    res.status(503).json({ error: 'HR service is currently unavailable' })
  }
})

// Generic proxy function
function proxyRequest(req, res, targetUrl) {
  // Implementation depends on your proxy library
  // Example with http-proxy-middleware:
  const { createProxyMiddleware } = require('http-proxy-middleware')
  
  const proxy = createProxyMiddleware({
    target: targetUrl,
    changeOrigin: true,
    pathRewrite: {
      '^/api': '/api' // Keep the /api prefix
    }
  })
  
  proxy(req, res)
}
```

### **Environment Variables Setup**

```bash
# Gateway Configuration
GATEWAY_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
PORT=3000

# Service URLs
AUTH_SERVICE_URL=https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net
HR_SERVICE_URL=https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net
ATTENDANCE_SERVICE_URL=https://etelios-attendance-service.azurewebsites.net
PAYROLL_SERVICE_URL=https://etelios-payroll-service.azurewebsites.net
CRM_SERVICE_URL=https://etelios-crm-service.azurewebsites.net
INVENTORY_SERVICE_URL=https://etelios-inventory-service.azurewebsites.net
SALES_SERVICE_URL=https://etelios-sales-service.azurewebsites.net
FINANCIAL_SERVICE_URL=https://etelios-financial-service.azurewebsites.net

# WebSocket Services
REALTIME_SERVICE_URL=https://etelios-realtime-service.azurewebsites.net

# Database & Other Config
NODE_ENV=production
```

---

## 🔄 Service Status Management

### **Automatic Status Updates**

```javascript
// Update service statuses every 30 seconds
setInterval(async () => {
  await updateServiceStatuses()
  console.log('Service statuses updated:', 
    Object.entries(serviceRegistry).map(([key, service]) => 
      `${key}: ${service.status}`
    ).join(', ')
  )
}, 30000)

// Health check endpoint for individual services
async function checkServiceHealth(serviceUrl) {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000)
    
    const response = await fetch(`${serviceUrl}/health`, {
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' }
    })
    
    clearTimeout(timeoutId)
    return response.ok ? 'online' : 'offline'
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log(`Service ${serviceUrl} timed out`)
    }
    return 'offline'
  }
}
```

### **Manual Service Registration**

```javascript
// Add new service dynamically
app.post('/admin/services', (req, res) => {
  const { name, url, basePath, port } = req.body
  
  serviceRegistry[name] = {
    name: `${name}-service`,
    port: port,
    basePath: basePath,
    url: url,
    isWebSocket: false,
    status: 'unknown',
    note: 'Manually added service'
  }
  
  res.json({ message: `Service ${name} added successfully` })
})

// Remove service
app.delete('/admin/services/:name', (req, res) => {
  const { name } = req.params
  delete serviceRegistry[name]
  res.json({ message: `Service ${name} removed successfully` })
})
```

---

## 🚀 Deployment Steps

### **1. Deploy Individual Microservices**

```bash
# Deploy each service to Azure App Service
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name etelios-auth-service
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name etelios-hr-service
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name etelios-payroll-service
# ... etc for each service
```

### **2. Configure Gateway Environment Variables**

```bash
# Set environment variables in Azure App Service
az webapp config appsettings set --resource-group myResourceGroup --name etelios-gateway \
  --settings \
  AUTH_SERVICE_URL=https://etelios-auth-service.azurewebsites.net \
  HR_SERVICE_URL=https://etelios-hr-service.azurewebsites.net \
  PAYROLL_SERVICE_URL=https://etelios-payroll-service.azurewebsites.net
```

### **3. Update Service Registry**

Update your gateway code to include the new service URLs:

```javascript
// Add to serviceRegistry
payroll: {
  name: 'payroll-service',
  port: 3004,
  basePath: '/api/payroll', 
  url: process.env.PAYROLL_SERVICE_URL || 'https://etelios-payroll-service.azurewebsites.net',
  isWebSocket: false,
  status: 'online',
  note: null
}
```

### **4. Add Proxy Routes**

```javascript
// Add proxy route for new service
app.use('/api/payroll/*', (req, res) => {
  const payrollService = serviceRegistry.payroll
  if (payrollService.status === 'online') {
    proxyRequest(req, res, payrollService.url)
  } else {
    res.status(503).json({ error: 'Payroll service is currently unavailable' })
  }
})
```

---

## 🔍 Testing & Validation

### **Test Gateway Response**

```bash
# Test the main discovery endpoint
curl https://your-gateway.azurewebsites.net/api | jq '.'

# Should return service registry with all services
```

### **Test Service Routing**

```bash
# Test auth service routing
curl -X POST https://your-gateway.azurewebsites.net/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Test HR service routing  
curl https://your-gateway.azurewebsites.net/api/hr/employees

# Test service status
curl https://your-gateway.azurewebsites.net/api | jq '.services.auth.status'
```

### **Frontend Integration Test**

```javascript
// Frontend should automatically detect services
const services = await fetch('/api').then(r => r.json())
console.log('Available services:', Object.keys(services.services))

// API calls should route correctly
const employees = await apiUtils.get('/api/hr/employees')
const auth = await apiUtils.post('/api/auth/login', {email, password})
```

---

## 📊 Service Status Dashboard

### **Admin Endpoint for Monitoring**

```javascript
// Admin dashboard endpoint
app.get('/admin/services', (req, res) => {
  const serviceStatus = Object.entries(serviceRegistry).map(([key, service]) => ({
    name: key,
    url: service.url,
    status: service.status,
    basePath: service.basePath,
    lastChecked: new Date().toISOString()
  }))
  
  res.json({
    totalServices: serviceStatus.length,
    onlineServices: serviceStatus.filter(s => s.status === 'online').length,
    offlineServices: serviceStatus.filter(s => s.status === 'offline').length,
    services: serviceStatus
  })
})
```

---

## 🎯 Best Practices

### **1. Service Health Checks**
- Implement `/health` endpoint in each microservice
- Return consistent response format
- Include service-specific health information

### **2. Error Handling**
- Graceful degradation when services are offline
- Proper HTTP status codes (503 for unavailable services)
- Meaningful error messages

### **3. Logging & Monitoring**
- Log all service status changes
- Monitor response times
- Alert on service failures

### **4. Security**
- Validate requests before proxying
- Implement rate limiting
- Use HTTPS for all service communication

### **5. Performance**
- Cache service status for short periods
- Use connection pooling for service calls
- Implement circuit breaker pattern

---

## 🚨 Troubleshooting

### **Common Issues**

1. **Service shows offline but is actually running**
   - Check `/health` endpoint implementation
   - Verify network connectivity
   - Check firewall/security group settings

2. **Frontend can't discover services**
   - Verify `/api` endpoint returns correct JSON format
   - Check CORS settings
   - Validate service registry structure

3. **Routing not working**
   - Check proxy middleware configuration
   - Verify basePath matches frontend expectations
   - Test direct service URLs

### **Debug Commands**

```bash
# Check service health directly
curl https://etelios-auth-service.azurewebsites.net/health

# Test gateway discovery
curl https://your-gateway.azurewebsites.net/api | jq '.services'

# Check specific service routing
curl -v https://your-gateway.azurewebsites.net/api/auth/status
```

---

## 📝 Checklist

### **Before Deployment**
- [ ] All microservices have `/health` endpoints
- [ ] Gateway `/api` endpoint returns correct format
- [ ] Environment variables configured
- [ ] Proxy routes implemented for all services
- [ ] CORS configured properly
- [ ] HTTPS enabled for all services

### **After Deployment**
- [ ] Test gateway discovery endpoint
- [ ] Verify all services show correct status
- [ ] Test API routing for each service
- [ ] Check frontend integration
- [ ] Monitor service health
- [ ] Set up alerts for service failures

---

## 🎉 Result

Once configured properly:

1. **Frontend** calls single gateway URL
2. **Gateway** automatically discovers all services
3. **Routing** happens transparently
4. **Status monitoring** works in real-time
5. **Fallback** handles service failures gracefully

**Frontend developers never need to know individual service URLs! 🚀**
