#!/bin/bash

# Production Deployment Script for Etelios HRMS
# This script prepares and deploys the application to production

set -e

echo "🚀 Starting Production Deployment for Etelios HRMS..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

# Step 1: Environment Setup
print_status "Setting up production environment..."

# Create production environment file if it doesn't exist
if [ ! -f "packages/shell/.env.local" ]; then
    print_status "Creating production environment configuration..."
    cat > packages/shell/.env.local << EOF
# Production Environment Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com/api
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_API_RETRY_ATTEMPTS=3
NEXT_PUBLIC_APP_NAME=Etelios
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_APP_URL=https://etelios.com
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_COOKIE_SAME_SITE=strict
NEXT_PUBLIC_COOKIE_HTTP_ONLY=true
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_ERROR_REPORTING=true
NEXT_PUBLIC_ENABLE_PERFORMANCE_MONITORING=true
EOF
    print_success "Production environment file created"
else
    print_warning "Environment file already exists. Please update it manually."
fi

# Step 2: Install Dependencies
print_status "Installing production dependencies..."
npm ci --production=false

# Step 3: Build Application
print_status "Building application for production..."
npm run build

# Step 4: Security Check
print_status "Running security checks..."
if command -v npm audit &> /dev/null; then
    npm audit --audit-level=moderate
    print_success "Security audit completed"
else
    print_warning "npm audit not available, skipping security check"
fi

# Step 5: Create Production Docker Configuration
print_status "Creating production Docker configuration..."
cat > docker-compose.production.yml << EOF
version: '3.8'

services:
  etelios-shell:
    build:
      context: ./packages/shell
      dockerfile: Dockerfile.prod
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_BASE_URL=\${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_APP_ENV=production
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  etelios-hrms:
    build:
      context: ./packages/hrms-mfe
      dockerfile: Dockerfile.prod
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  etelios-financial:
    build:
      context: ./packages/financial-mfe
      dockerfile: Dockerfile.prod
    ports:
      - "3002:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  etelios-crm:
    build:
      context: ./packages/crm-mfe
      dockerfile: Dockerfile.prod
    ports:
      - "3003:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  etelios-inventory:
    build:
      context: ./packages/inventory-mfe
      dockerfile: Dockerfile.prod
    ports:
      - "3004:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.production.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - etelios-shell
      - etelios-hrms
      - etelios-financial
      - etelios-crm
      - etelios-inventory
    restart: unless-stopped
EOF

print_success "Production Docker configuration created"

# Step 6: Create Nginx Configuration
print_status "Creating Nginx production configuration..."
cat > nginx.production.conf << EOF
events {
    worker_connections 1024;
}

http {
    upstream shell {
        server etelios-shell:3000;
    }
    
    upstream hrms {
        server etelios-hrms:3000;
    }
    
    upstream financial {
        server etelios-financial:3000;
    }
    
    upstream crm {
        server etelios-crm:3000;
    }
    
    upstream inventory {
        server etelios-inventory:3000;
    }

    # Rate limiting
    limit_req_zone \$binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone \$binary_remote_addr zone=login:10m rate=5r/m;

    server {
        listen 80;
        server_name etelios.com www.etelios.com;
        
        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.etelios.com;" always;

        # Main application
        location / {
            proxy_pass http://shell;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # HRMS microservice
        location /hrms {
            proxy_pass http://hrms;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # Financial microservice
        location /financial {
            proxy_pass http://financial;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # CRM microservice
        location /crm {
            proxy_pass http://crm;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # Inventory microservice
        location /inventory {
            proxy_pass http://inventory;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # API rate limiting
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://shell;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # Login rate limiting
        location /auth/login {
            limit_req zone=login burst=5 nodelay;
            proxy_pass http://shell;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        # Health check
        location /health {
            access_log off;
            return 200 "healthy\n";
            add_header Content-Type text/plain;
        }
    }
}
EOF

print_success "Nginx configuration created"

# Step 7: Create Production Dockerfiles
print_status "Creating production Dockerfiles..."

# Shell Dockerfile
cat > packages/shell/Dockerfile.prod << EOF
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci --only=production

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
EOF

print_success "Production Dockerfiles created"

# Step 8: Create Health Check Script
print_status "Creating health check script..."
cat > health-check.sh << EOF
#!/bin/bash

# Health Check Script for Etelios Production

echo "🏥 Running Health Checks..."

# Check if services are running
services=("shell:3000" "hrms:3001" "financial:3002" "crm:3003" "inventory:3004")

for service in "\${services[@]}"; do
    IFS=':' read -r name port <<< "\$service"
    if curl -f -s "http://localhost:\$port/api/health" > /dev/null; then
        echo "✅ \$name service is healthy"
    else
        echo "❌ \$name service is not responding"
        exit 1
    fi
done

echo "✅ All services are healthy!"
EOF

chmod +x health-check.sh
print_success "Health check script created"

# Step 9: Create Production Monitoring Script
print_status "Creating production monitoring script..."
cat > monitor-production.sh << EOF
#!/bin/bash

# Production Monitoring Script

echo "📊 Etelios Production Monitoring"
echo "================================"

# System resources
echo "💻 System Resources:"
echo "CPU Usage: \$(top -bn1 | grep "Cpu(s)" | awk '{print \$2}' | cut -d'%' -f1)%"
echo "Memory Usage: \$(free | grep Mem | awk '{printf "%.1f%%", \$3/\$2 * 100.0}')"
echo "Disk Usage: \$(df -h / | awk 'NR==2{printf "%s", \$5}')"

echo ""
echo "🌐 Service Status:"
services=("shell:3000" "hrms:3001" "financial:3002" "crm:3003" "inventory:3004")

for service in "\${services[@]}"; do
    IFS=':' read -r name port <<< "\$service"
    if curl -f -s "http://localhost:\$port/api/health" > /dev/null; then
        echo "✅ \$name: OK"
    else
        echo "❌ \$name: DOWN"
    fi
done

echo ""
echo "📈 Application Metrics:"
echo "Active Users: \$(ps aux | grep -c node)"
echo "Memory per Process: \$(ps aux | grep node | awk '{sum+=\$6} END {print sum/1024 " MB"}')"

echo ""
echo "🔒 Security Status:"
echo "SSL Certificate: \$(openssl s_client -connect etelios.com:443 -servername etelios.com 2>/dev/null | openssl x509 -noout -dates | grep notAfter | cut -d= -f2)"
EOF

chmod +x monitor-production.sh
print_success "Production monitoring script created"

# Step 10: Final Summary
print_success "Production deployment preparation completed!"
echo ""
echo "📋 Next Steps:"
echo "1. Update packages/shell/.env.local with your actual API URLs"
echo "2. Set up SSL certificates in ./ssl directory"
echo "3. Run: docker-compose -f docker-compose.production.yml up -d"
echo "4. Monitor with: ./monitor-production.sh"
echo "5. Health check: ./health-check.sh"
echo ""
echo "🔧 Configuration Files Created:"
echo "- packages/shell/.env.local (Environment variables)"
echo "- docker-compose.production.yml (Docker services)"
echo "- nginx.production.conf (Nginx configuration)"
echo "- packages/shell/Dockerfile.prod (Shell Dockerfile)"
echo "- health-check.sh (Health monitoring)"
echo "- monitor-production.sh (Production monitoring)"
echo ""
print_success "Ready for production deployment! 🚀"
