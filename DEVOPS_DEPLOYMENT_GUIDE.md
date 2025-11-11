# DevOps Deployment Guide - Microservices Architecture

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Prerequisites](#prerequisites)
3. [Project Structure](#project-structure)
4. [Local Development Setup](#local-development-setup)
5. [Building Docker Images](#building-docker-images)
6. [Production Deployment](#production-deployment)
7. [Azure Container Registry Deployment](#azure-container-registry-deployment)
8. [Environment Configuration](#environment-configuration)
9. [Service Health Checks](#service-health-checks)
10. [Troubleshooting](#troubleshooting)
11. [Monitoring and Maintenance](#monitoring-and-maintenance)

---

## Architecture Overview

This application follows a **micro frontend architecture** with the following services:

### Services

| Service | Port | Description | Package Path |
|---------|------|-------------|--------------|
| **Shell** | 3000 | Main host application (orchestrates all micro frontends) | `packages/shell` |
| **CRM** | 3001 | Customer Relationship Management micro frontend | `packages/crm-mfe` |
| **HRMS** | 3002 | Human Resource Management System micro frontend | `packages/hrms-mfe` |
| **Inventory** | 3003 | Inventory Management micro frontend | `packages/inventory-mfe` |
| **Financial** | 3004 | Financial Management micro frontend | `packages/financial-mfe` |
| **Sales** | 3005 | Sales Management micro frontend | `packages/sales-mfe` |
| **Admin** | 3006 | Administration micro frontend | `packages/admin-mfe` |

### Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Package Manager**: pnpm (workspace-based monorepo)
- **Containerization**: Docker (multi-stage builds)
- **Orchestration**: Docker Compose
- **CI/CD**: Azure DevOps Pipelines
- **Container Registry**: Azure Container Registry (ACR)

---

## Prerequisites

### Required Software

1. **Node.js**: Version 18.x or higher
2. **pnpm**: Version 8.0.0 or higher
   ```bash
   npm install -g pnpm@8.0.0
   ```
3. **Docker**: Version 20.10 or higher
   - Docker Desktop (for macOS/Windows)
   - Docker Engine (for Linux)
4. **Docker Compose**: Version 2.0 or higher
   - Included with Docker Desktop
   - Install separately for Linux: `sudo apt-get install docker-compose-plugin`
5. **Azure CLI** (for Azure deployments): Version 2.50 or higher
   ```bash
   az --version
   ```

### System Requirements

- **CPU**: Minimum 4 cores (8 cores recommended for parallel builds)
- **RAM**: Minimum 8GB (16GB recommended)
- **Disk Space**: Minimum 20GB free space
- **Network**: Stable internet connection for dependency downloads

---

## Project Structure

```
hrms-frontend/
├── packages/
│   ├── shell/              # Main host application
│   │   ├── Dockerfile.prod
│   │   └── ...
│   ├── crm-mfe/            # CRM micro frontend
│   │   ├── Dockerfile.prod
│   │   └── ...
│   ├── hrms-mfe/           # HRMS micro frontend
│   │   ├── Dockerfile.prod
│   │   └── ...
│   ├── inventory-mfe/      # Inventory micro frontend
│   │   ├── Dockerfile.prod
│   │   └── ...
│   ├── financial-mfe/      # Financial micro frontend
│   │   ├── Dockerfile.prod
│   │   └── ...
│   ├── sales-mfe/          # Sales micro frontend
│   │   ├── Dockerfile.prod
│   │   └── ...
│   ├── admin-mfe/          # Admin micro frontend
│   │   ├── Dockerfile.prod
│   │   └── ...
│   └── shared/             # Shared components and utilities
├── docker-compose.prod.yml # Production Docker Compose configuration
├── azure-pipelines.yml     # Azure DevOps CI/CD pipeline
├── package.json            # Root package.json (monorepo workspace)
├── pnpm-workspace.yaml     # pnpm workspace configuration
└── turbo.json              # Turbo build configuration
```

---

## Local Development Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd hrms-frontend
```

### 2. Install Dependencies

```bash
# Install all dependencies for the monorepo
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

# Micro Frontend URLs (for local development)
NEXT_PUBLIC_CRM_URL=http://localhost:3001
NEXT_PUBLIC_HRMS_URL=http://localhost:3002
NEXT_PUBLIC_INVENTORY_URL=http://localhost:3003
NEXT_PUBLIC_FINANCIAL_URL=http://localhost:3004
NEXT_PUBLIC_SALES_URL=http://localhost:3005
NEXT_PUBLIC_ADMIN_URL=http://localhost:3006
```

### 4. Start Development Servers

```bash
# Start all services in development mode
pnpm dev

# Or start individual services
cd packages/shell && pnpm dev
cd packages/crm-mfe && pnpm dev
# ... etc
```

---

## Building Docker Images

### Method 1: Using Docker Compose (Recommended)

Build all production images:

```bash
# Build all services in parallel
docker-compose -f docker-compose.prod.yml build --parallel

# Build without cache (clean build)
docker-compose -f docker-compose.prod.yml build --no-cache --parallel

# Build specific service
docker-compose -f docker-compose.prod.yml build shell
```

### Method 2: Using Build Scripts

```bash
# Build all production images
./build-all-prod-images.sh

# Build with verification
./build-all-docker-images.sh --verify
```

### Method 3: Manual Docker Build

Build individual service:

```bash
# Build from root directory (context must be root for monorepo)
docker build \
  -f packages/shell/Dockerfile.prod \
  -t etelios-shell-prod:latest \
  .
```

### Verify Built Images

```bash
# List all built images
docker images | grep etelios

# Expected output:
# etelios-shell-prod      latest    ...
# etelios-crm-prod        latest    ...
# etelios-hrms-prod       latest    ...
# etelios-inventory-prod  latest    ...
# etelios-financial-prod  latest    ...
# etelios-sales-prod      latest    ...
# etelios-admin-prod      latest    ...
```

---

## Production Deployment

### Step 1: Prepare Environment Variables

Create a `.env.production` file or set environment variables:

```bash
export NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
export NEXT_PUBLIC_CRM_URL=http://crm:3001
export NEXT_PUBLIC_HRMS_URL=http://hrms:3002
export NEXT_PUBLIC_INVENTORY_URL=http://inventory:3003
export NEXT_PUBLIC_FINANCIAL_URL=http://financial:3004
export NEXT_PUBLIC_SALES_URL=http://sales:3005
export NEXT_PUBLIC_ADMIN_URL=http://admin:3006
```

### Step 2: Build Production Images

```bash
docker-compose -f docker-compose.prod.yml build --parallel
```

### Step 3: Start Services

```bash
# Start all services in detached mode
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Check service status
docker-compose -f docker-compose.prod.yml ps
```

### Step 4: Verify Deployment

```bash
# Check all containers are running
docker-compose -f docker-compose.prod.yml ps

# Test health endpoints
curl http://localhost:3000/api/health  # Shell
curl http://localhost:3001/api/health  # CRM
curl http://localhost:3002/api/health  # HRMS
# ... etc
```

### Step 5: Stop Services

```bash
# Stop all services
docker-compose -f docker-compose.prod.yml down

# Stop and remove volumes
docker-compose -f docker-compose.prod.yml down -v
```

---

## Azure Container Registry Deployment

### Prerequisites

1. Azure subscription with Container Registry created
2. Azure DevOps project configured
3. Service connection to Azure Container Registry

### Azure Pipeline Configuration

The `azure-pipelines.yml` file is configured to:

1. **Build** all 7 microservices in parallel (using matrix strategy)
2. **Push** images to Azure Container Registry
3. **Tag** images with:
   - Build ID: `$(Build.BuildId)`
   - Latest: `latest`
   - Version tag: `v$(Build.BuildId)`

### Pipeline Features

- **Parallel Execution**: All 7 services build simultaneously (maxParallel: 7)
- **Smart Triggers**: Only triggers on changes to:
  - `packages/*` directories
  - `docker-compose.prod.yml`
  - `azure-pipelines.yml`
  - `package.json` or `pnpm-lock.yaml`
- **Branch Support**: Triggers on `main` and `develop` branches

### Pipeline Variables

Current configuration in `azure-pipelines.yml`:

```yaml
dockerRegistryServiceConnection: 'e46d6136-8e5a-489e-8b54-340a3e6d8f4b'
containerRegistry: 'eteliosacr-hvawabdbgge7e0fu.azurecr.io'
vmImageName: 'ubuntu-latest'
```

### Service Configuration

Each service is configured with:
- **Service Name**: Internal service identifier
- **Service Path**: Path to service package directory
- **Service Port**: Port number for the service
- **Image Repository**: ACR repository name

| Service | Repository Name | Port |
|---------|----------------|------|
| Shell | `etelios-hrms-shell` | 3000 |
| CRM | `etelios-hrms-crm` | 3001 |
| HRMS | `etelios-hrms-hrms` | 3002 |
| Inventory | `etelios-hrms-inventory` | 3003 |
| Financial | `etelios-hrms-financial` | 3004 |
| Sales | `etelios-hrms-sales` | 3005 |
| Admin | `etelios-hrms-admin` | 3006 |

### Pipeline Execution

When the pipeline runs:

1. **Trigger**: On push to `main` or `develop` branch (if relevant files changed)
2. **Build**: All 7 Docker images built in parallel
3. **Push**: Images pushed to Azure Container Registry
4. **Tags**: Each image tagged with build ID, latest, and version

### Viewing Pipeline Results

After pipeline execution, images will be available at:

```
eteliosacr-hvawabdbgge7e0fu.azurecr.io/etelios-hrms-shell:latest
eteliosacr-hvawabdbgge7e0fu.azurecr.io/etelios-hrms-shell:<BuildId>
eteliosacr-hvawabdbgge7e0fu.azurecr.io/etelios-hrms-shell:v<BuildId>
```

(Repeat for all 7 services)

### Manual Deployment to Azure

#### 1. Login to Azure Container Registry

```bash
az acr login --name <your-registry-name>
```

#### 2. Tag Images

```bash
# Tag for Azure Container Registry
docker tag etelios-shell-prod:latest <registry>.azurecr.io/etelios-hrms-shell:latest
docker tag etelios-crm-prod:latest <registry>.azurecr.io/etelios-hrms-crm:latest
# ... repeat for all services
```

#### 3. Push Images

```bash
# Push all images
docker push <registry>.azurecr.io/etelios-hrms-shell:latest
docker push <registry>.azurecr.io/etelios-hrms-crm:latest
# ... repeat for all services
```

#### 4. Deploy to Azure Container Instances or AKS

```bash
# Example: Deploy to Azure Container Instances
az container create \
  --resource-group <resource-group> \
  --name etelios-shell \
  --image <registry>.azurecr.io/etelios-hrms-shell:latest \
  --registry-login-server <registry>.azurecr.io \
  --ip-address Public \
  --ports 3000
```

---

## Environment Configuration

### Required Environment Variables

#### Shell Service (Main Host)

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
NEXT_PUBLIC_CRM_URL=http://crm:3001
NEXT_PUBLIC_HRMS_URL=http://hrms:3002
NEXT_PUBLIC_INVENTORY_URL=http://inventory:3003
NEXT_PUBLIC_FINANCIAL_URL=http://financial:3004
NEXT_PUBLIC_SALES_URL=http://sales:3005
NEXT_PUBLIC_ADMIN_URL=http://admin:3006
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
```

#### Micro Frontend Services

Each micro frontend requires:

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/<service-name>
```

### Environment-Specific Configuration

#### Development

- Use `.env.local` file
- Services run on `localhost` with different ports
- Hot reload enabled

#### Production

- Use environment variables or `.env.production`
- Services communicate via Docker network
- Production optimizations enabled

---

## Service Health Checks

All services include health check endpoints configured in `docker-compose.prod.yml`:

### Health Check Configuration

```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:<port>/api/health"]
  interval: 30s
  timeout: 10s
  retries: 3
```

### Manual Health Check

```bash
# Check individual services
curl http://localhost:3000/api/health  # Shell
curl http://localhost:3001/api/health  # CRM
curl http://localhost:3002/api/health  # HRMS
curl http://localhost:3003/api/health  # Inventory
curl http://localhost:3004/api/health  # Financial
curl http://localhost:3005/api/health  # Sales
curl http://localhost:3006/api/health  # Admin
```

### Docker Health Status

```bash
# Check health status of all containers
docker-compose -f docker-compose.prod.yml ps

# View health check logs
docker inspect <container-name> | grep -A 10 Health
```

---

## Troubleshooting

### Common Issues

#### 1. Build Failures

**Problem**: Docker build fails with dependency errors

**Solution**:
```bash
# Clean build without cache
docker-compose -f docker-compose.prod.yml build --no-cache

# Verify pnpm-lock.yaml exists
ls -la pnpm-lock.yaml

# Reinstall dependencies locally first
pnpm install
```

#### 2. Port Conflicts

**Problem**: Port already in use

**Solution**:
```bash
# Find process using port
lsof -i :3000

# Stop conflicting containers
docker-compose -f docker-compose.prod.yml down

# Or change port in docker-compose.prod.yml
```

#### 3. Network Issues

**Problem**: Services cannot communicate

**Solution**:
```bash
# Verify network exists
docker network ls | grep etelios-network

# Recreate network
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d
```

#### 4. Image Not Found

**Problem**: Docker image not found when starting services

**Solution**:
```bash
# Build images first
docker-compose -f docker-compose.prod.yml build

# Verify images exist
docker images | grep etelios
```

#### 5. Permission Errors

**Problem**: Permission denied errors in containers

**Solution**:
- Ensure Dockerfile uses non-root user (already configured)
- Check file permissions in host system
- Verify Docker daemon is running with proper permissions

### Debugging Commands

```bash
# View container logs
docker-compose -f docker-compose.prod.yml logs <service-name>

# Execute command in running container
docker-compose -f docker-compose.prod.yml exec <service-name> sh

# Inspect container configuration
docker inspect <container-name>

# Check resource usage
docker stats

# View network details
docker network inspect etelios-network
```

---

## Monitoring and Maintenance

### Log Management

```bash
# View all logs
docker-compose -f docker-compose.prod.yml logs

# Follow logs in real-time
docker-compose -f docker-compose.prod.yml logs -f

# View logs for specific service
docker-compose -f docker-compose.prod.yml logs -f shell

# Export logs to file
docker-compose -f docker-compose.prod.yml logs > deployment.log
```

### Resource Monitoring

```bash
# Monitor resource usage
docker stats

# Check disk usage
docker system df

# Clean up unused resources
docker system prune -a
```

### Update Deployment

```bash
# Pull latest code
git pull origin main

# Rebuild images
docker-compose -f docker-compose.prod.yml build --parallel

# Restart services with new images
docker-compose -f docker-compose.prod.yml up -d

# Or use rolling update
docker-compose -f docker-compose.prod.yml up -d --no-deps <service-name>
```

### Backup and Recovery

```bash
# Export images
docker save etelios-shell-prod:latest > shell-backup.tar

# Import images
docker load < shell-backup.tar

# Backup volumes (if using persistent storage)
docker run --rm -v <volume-name>:/data -v $(pwd):/backup alpine tar czf /backup/backup.tar.gz /data
```

---

## Best Practices

### 1. Image Tagging

- Use semantic versioning: `v1.0.0`, `v1.0.1`, etc.
- Tag with build ID for traceability
- Always tag with `latest` for current production

### 2. Security

- Never commit `.env` files with secrets
- Use Docker secrets or environment variables for sensitive data
- Regularly update base images for security patches
- Scan images for vulnerabilities: `docker scan <image-name>`

### 3. Performance

- Use multi-stage builds (already implemented)
- Leverage Docker layer caching
- Build images in parallel when possible
- Use `.dockerignore` to exclude unnecessary files

### 4. Monitoring

- Set up health checks (already configured)
- Monitor container resource usage
- Set up log aggregation
- Configure alerting for service failures

### 5. CI/CD

- Automate builds with Azure Pipelines
- Run tests before building images
- Use separate registries for dev/staging/prod
- Implement blue-green or canary deployments

---

## Additional Resources

### Documentation

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Azure Container Registry](https://docs.microsoft.com/azure/container-registry/)
- [Azure DevOps Pipelines](https://docs.microsoft.com/azure/devops/pipelines/)

### Support

For issues or questions:
1. Check logs: `docker-compose -f docker-compose.prod.yml logs`
2. Review this documentation
3. Check GitHub issues
4. Contact DevOps team

---

## Quick Reference

### Essential Commands

```bash
# Build all images
docker-compose -f docker-compose.prod.yml build --parallel

# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Stop all services
docker-compose -f docker-compose.prod.yml down

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Check status
docker-compose -f docker-compose.prod.yml ps

# Restart service
docker-compose -f docker-compose.prod.yml restart <service-name>

# Rebuild and restart
docker-compose -f docker-compose.prod.yml up -d --build
```

### Service Ports

- Shell: `3000`
- CRM: `3001`
- HRMS: `3002`
- Inventory: `3003`
- Financial: `3004`
- Sales: `3005`
- Admin: `3006`

---

**Last Updated**: January 2025  
**Version**: 1.0.0  
**Maintained By**: DevOps Team

