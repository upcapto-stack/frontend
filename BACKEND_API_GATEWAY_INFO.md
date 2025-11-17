# 🔗 Backend API Gateway Information

**Last Updated:** 2025-01-27

---

## 📋 Backend API Gateway Details

### Production URL
**Base URL:** `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net`  
**API Base URL:** `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`

### Status
✅ **Operational** - Backend API Gateway is deployed and running

---

## 🔧 Configuration

### For Frontend Deployment

**Variable Group (`frontend-build-variables-prod`):**
```
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

**App Service Application Settings:**
```
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

---

## 📡 Available Services

### Online Services ✅
- **HR Service:** `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net`
- **Auth Service:** `https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net`

### Available Endpoints
- `/health` - Health check
- `/api` - API base
- `/api/attendance` - Attendance service
- `/api/payroll` - Payroll service
- `/api/crm` - CRM service
- `/api/inventory` - Inventory service
- `/api/sales` - Sales service
- `/api/purchase` - Purchase service
- `/api/financial` - Financial service
- `/api/documents` - Documents service
- `/api/service` - Service management
- `/api/cpp` - CPP service
- `/api/prescription` - Prescription service
- `/api/analytics` - Analytics service
- `/api/notification` - Notification service
- `/api/monitoring` - Monitoring service
- `/api/tenants` - Tenant registry
- `/api/hr` - HR service ✅ (Online)
- `/api/auth` - Auth service ✅ (Online)
- `/ws` - WebSocket service (Realtime)

---

## 🔍 API Gateway Information

**Service Name:** Etelios API Gateway - All Microservices  
**Version:** 1.0.0  
**Status:** operational  
**Environment:** production

### Documentation
- **Swagger:** `/api-docs`
- **Postman Collection:** `/postman/HRMS-API-Collection.json`
- **Frontend Guide:** See `FRONTEND-API-ACCESS.md`

---

## ✅ Verification

### Health Check
```bash
curl https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/health
```

### API Base URL Test
```bash
curl https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

---

## 📝 Notes

1. **HTTPS Required:** Always use `https://` (not `http://`)
2. **API Suffix:** Frontend should use `/api` suffix in `NEXT_PUBLIC_API_BASE_URL`
3. **CORS:** Backend should have CORS configured for frontend App Service URLs
4. **Authentication:** Auth service is online and available at `/api/auth`

---

**Last Updated:** 2025-01-27  
**Source:** [Backend API Gateway](https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/)

