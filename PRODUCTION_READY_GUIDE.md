# 🚀 HRMS Frontend Production Ready Guide

## 📋 Overview

Your HRMS Frontend is now production-ready with the following features:

- ✅ Production Dockerfiles for all micro-frontends
- ✅ Health check endpoints
- ✅ Production Docker Compose configuration
- ✅ Environment variable management
- ✅ Monitoring and deployment scripts
- ✅ Security configurations
- ✅ Performance optimizations

## 🏗️ Production Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Production Setup                         │
├─────────────────────────────────────────────────────────────┤
│  Shell App (3000) ← Main Entry Point                        │
│  ├── CRM Module (3001)                                      │
│  ├── HRMS Module (3002)                                     │
│  ├── Inventory Module (3003)                               │
│  ├── Financial Module (3004)                               │
│  ├── Sales Module (3005)                                   │
│  └── Admin Module (3006)                                   │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### 1. **Build for Production**
```bash
./build-production.sh
```

### 2. **Deploy to Production**
```bash
./deploy-production.sh
```

### 3. **Monitor Production**
```bash
./monitor-production.sh
```

## 📁 Production Files Created

### Docker Files
- `packages/*/Dockerfile.prod` - Production Dockerfiles
- `docker-compose.prod.yml` - Production Docker Compose

### Scripts
- `build-production.sh` - Production build script
- `deploy-production.sh` - Production deployment script
- `monitor-production.sh` - Production monitoring script

### Health Checks
- `packages/*/app/api/health/route.ts` - Health check endpoints

## 🔧 Configuration

### Environment Variables

Create `.env.production` file with:

```bash
# Production Environment Variables
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net
NEXT_PUBLIC_HRMS_API_URL=https://your-backend-api.azurewebsites.net/api/hrms
NEXT_PUBLIC_CRM_API_URL=https://your-backend-api.azurewebsites.net/api/crm
NEXT_PUBLIC_INVENTORY_API_URL=https://your-backend-api.azurewebsites.net/api/inventory
NEXT_PUBLIC_FINANCE_API_URL=https://your-backend-api.azurewebsites.net/api/finance

# Authentication
NEXT_PUBLIC_AUTH_URL=https://your-backend-api.azurewebsites.net/auth
NEXT_PUBLIC_JWT_SECRET=your-production-jwt-secret-key

# Database
DATABASE_URL=your-production-database-connection-string

# Azure Configuration
AZURE_CLIENT_ID=your-azure-client-id
AZURE_CLIENT_SECRET=your-azure-client-secret
AZURE_TENANT_ID=your-azure-tenant-id
```

## 🐳 Docker Commands

### Production Commands
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Start production services
docker-compose -f docker-compose.prod.yml up -d

# Stop production services
docker-compose -f docker-compose.prod.yml down

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Restart services
docker-compose -f docker-compose.prod.yml restart

# Check status
docker-compose -f docker-compose.prod.yml ps
```

### Individual Service Commands
```bash
# Build specific service
docker build -f packages/shell/Dockerfile.prod -t etelios-shell-prod ./packages/shell

# Run specific service
docker run -d -p 3000:3000 --name shell-prod etelios-shell-prod
```

## 📊 Monitoring

### Health Check Endpoints
- Shell App: http://localhost:3000/api/health
- CRM Module: http://localhost:3001/api/health
- HRMS Module: http://localhost:3002/api/health
- Inventory Module: http://localhost:3003/api/health
- Financial Module: http://localhost:3004/api/health
- Sales Module: http://localhost:3005/api/health
- Admin Module: http://localhost:3006/api/health

### Monitoring Commands
```bash
# Full monitoring dashboard
./monitor-production.sh

# Continuous monitoring
./monitor-production.sh --continuous

# Check status only
./monitor-production.sh --status

# View logs
./monitor-production.sh --logs

# Restart services
./monitor-production.sh --restart
```

## 🔒 Security Features

### Production Security
- ✅ Non-root user in containers
- ✅ Minimal Alpine Linux base images
- ✅ Production-only dependencies
- ✅ Disabled telemetry
- ✅ Secure environment variables
- ✅ Health check endpoints
- ✅ Container restart policies

### Security Checklist
- [ ] Update all environment variables
- [ ] Use strong JWT secrets
- [ ] Configure HTTPS certificates
- [ ] Set up firewall rules
- [ ] Enable container security scanning
- [ ] Regular security updates

## 🚀 Azure Deployment

### Option 1: Azure Container Instances
```bash
# Build and push to Azure Container Registry
az acr build --registry your-registry --image hrms-frontend:latest .

# Deploy to Container Instances
az container create \
    --resource-group your-rg \
    --name hrms-frontend \
    --image your-registry.azurecr.io/hrms-frontend:latest \
    --dns-name-label hrms-frontend-app \
    --ports 3000
```

### Option 2: Azure App Service
```bash
# Deploy to App Service
az webapp create \
    --resource-group your-rg \
    --plan your-plan \
    --name hrms-frontend-app \
    --deployment-container-image-name your-registry.azurecr.io/hrms-frontend:latest
```

### Option 3: Azure Kubernetes Service
```bash
# Deploy to AKS
kubectl apply -f k8s-deployment.yaml
```

## 📈 Performance Optimizations

### Production Optimizations
- ✅ Next.js standalone output
- ✅ Multi-stage Docker builds
- ✅ Optimized image layers
- ✅ Production dependencies only
- ✅ Disabled development features
- ✅ Memory usage monitoring
- ✅ Health check endpoints

### Performance Monitoring
```bash
# Check resource usage
docker stats

# Monitor logs
docker-compose -f docker-compose.prod.yml logs -f

# Check health endpoints
curl http://localhost:3000/api/health
```

## 🔧 Troubleshooting

### Common Issues

#### 1. **Container Won't Start**
```bash
# Check logs
docker logs container-name

# Check container status
docker ps -a

# Restart container
docker restart container-name
```

#### 2. **Health Check Fails**
```bash
# Check if service is running
curl http://localhost:PORT/api/health

# Check container logs
docker logs container-name
```

#### 3. **Build Failures**
```bash
# Clean build cache
docker system prune -a

# Rebuild without cache
docker-compose -f docker-compose.prod.yml build --no-cache
```

#### 4. **Environment Variables**
```bash
# Check environment variables
docker exec container-name env

# Update environment file
nano .env.production
```

## 📞 Support

### Logs and Debugging
```bash
# View all logs
docker-compose -f docker-compose.prod.yml logs

# View specific service logs
docker-compose -f docker-compose.prod.yml logs shell

# Follow logs in real-time
docker-compose -f docker-compose.prod.yml logs -f
```

### Health Monitoring
```bash
# Check all health endpoints
for port in 3000 3001 3002 3003 3004 3005 3006; do
  echo "Checking port $port..."
  curl -s http://localhost:$port/api/health | jq '.status'
done
```

## 🎯 Next Steps

1. **Update Environment Variables** - Configure production API endpoints
2. **Set up Backend APIs** - Connect to your production backend
3. **Configure SSL/TLS** - Set up HTTPS certificates
4. **Set up Monitoring** - Configure application monitoring
5. **Deploy to Azure** - Use the Azure deployment scripts
6. **Set up CI/CD** - Configure automated deployments

## 📚 Additional Resources

- [Docker Production Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Next.js Production Deployment](https://nextjs.org/docs/deployment)
- [Azure Container Deployment](https://docs.microsoft.com/en-us/azure/container-instances/)
- [Micro-frontend Architecture](https://micro-frontends.org/)

---

**🎉 Your HRMS Frontend is now production-ready!**

Run `./deploy-production.sh` to start your production deployment.
