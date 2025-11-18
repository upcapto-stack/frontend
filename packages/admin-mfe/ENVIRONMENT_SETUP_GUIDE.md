# ⚙️ **ADMIN MFE ENVIRONMENT SETUP GUIDE**

## 📋 **OVERVIEW**

This guide provides comprehensive environment configuration for the Admin MFE backend development. It includes all necessary environment variables, configuration files, and setup instructions for different deployment environments.

---

## 🌍 **ENVIRONMENT VARIABLES**

### **Core Application Settings**
```bash
# Application
NODE_ENV=production
APP_NAME=Admin MFE Backend
APP_VERSION=1.0.0
APP_PORT=3001
APP_HOST=0.0.0.0

# API Configuration
API_BASE_URL=https://api.yourdomain.com
API_VERSION=v1
API_PREFIX=/admin/v1

# Frontend URLs
ADMIN_MFE_URL=https://admin.yourdomain.com
SHELL_URL=https://app.yourdomain.com
CORS_ORIGINS=https://admin.yourdomain.com,https://app.yourdomain.com
```

### **Database Configuration**
```bash
# PostgreSQL Primary Database
DATABASE_URL=postgresql://username:password@localhost:5432/admin_mfe_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=admin_mfe_db
DB_USERNAME=admin_user
DB_PASSWORD=secure_password
DB_SSL=true
DB_POOL_MIN=2
DB_POOL_MAX=20
DB_TIMEOUT=30000

# Read Replica (Optional)
DATABASE_READ_URL=postgresql://username:password@read-replica:5432/admin_mfe_db

# Redis Cache
REDIS_URL=redis://localhost:6379
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis_password
REDIS_DB=0
REDIS_TTL=3600
```

### **Authentication & Security**
```bash
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-refresh-token-secret-key
JWT_REFRESH_EXPIRES_IN=7d

# Encryption
ENCRYPTION_KEY=your-32-char-encryption-key-here
HASH_ROUNDS=12

# Session Configuration
SESSION_SECRET=your-session-secret-key
SESSION_TIMEOUT=3600
SESSION_SECURE=true
SESSION_SAME_SITE=strict

# CORS & Security Headers
CORS_CREDENTIALS=true
HELMET_ENABLED=true
RATE_LIMIT_WINDOW=3600000
RATE_LIMIT_MAX=1000
```

### **File Storage & CDN**
```bash
# AWS S3 Configuration
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=admin-mfe-uploads
AWS_S3_ENDPOINT=https://s3.amazonaws.com
AWS_CLOUDFRONT_URL=https://cdn.yourdomain.com

# File Upload Limits
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=jpg,jpeg,png,gif,pdf,doc,docx,xls,xlsx
UPLOAD_PATH=/uploads
```

### **Email Configuration**
```bash
# SMTP Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Email Templates
FROM_EMAIL=noreply@yourdomain.com
FROM_NAME=Admin MFE System
SUPPORT_EMAIL=support@yourdomain.com

# SendGrid (Alternative)
SENDGRID_API_KEY=your-sendgrid-api-key
```

### **Payment Processing**
```bash
# Stripe Configuration
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_WEBHOOK_ENDPOINT=/webhooks/stripe

# PayPal (Alternative)
PAYPAL_CLIENT_ID=your-paypal-client-id
PAYPAL_CLIENT_SECRET=your-paypal-client-secret
PAYPAL_MODE=sandbox
```

### **External Services**
```bash
# Analytics & Monitoring
GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX
MIXPANEL_TOKEN=your-mixpanel-token
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id

# Communication
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
SLACK_CHANNEL=#notifications

# SMS (Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890
```

### **Feature Flags & Configuration**
```bash
# Feature Flags
FEATURE_MULTI_TENANT=true
FEATURE_BILLING=true
FEATURE_ANALYTICS=true
FEATURE_WEBHOOKS=true
FEATURE_API_KEYS=true
FEATURE_AUDIT_LOGS=true

# System Limits
MAX_TENANTS_PER_PLAN=1000
MAX_USERS_PER_TENANT=500
MAX_API_CALLS_PER_HOUR=10000
MAX_STORAGE_PER_TENANT=107374182400

# Maintenance
MAINTENANCE_MODE=false
MAINTENANCE_MESSAGE=System under maintenance
```

### **Logging & Monitoring**
```bash
# Logging
LOG_LEVEL=info
LOG_FORMAT=json
LOG_FILE=/var/log/admin-mfe/app.log
LOG_MAX_SIZE=10m
LOG_MAX_FILES=5

# Monitoring
HEALTH_CHECK_ENDPOINT=/health
METRICS_ENDPOINT=/metrics
PROMETHEUS_ENABLED=true

# APM (Application Performance Monitoring)
NEW_RELIC_LICENSE_KEY=your-new-relic-key
NEW_RELIC_APP_NAME=Admin MFE Backend
```

---

## 🐳 **DOCKER CONFIGURATION**

### **Dockerfile**
```dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy application code
COPY . .

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Change ownership
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3001/health || exit 1

# Start application
CMD ["npm", "start"]
```

### **docker-compose.yml**
```yaml
version: '3.8'

services:
  admin-mfe-backend:
    build: .
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/admin_mfe_db
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    volumes:
      - ./uploads:/app/uploads
    restart: unless-stopped

  db:
    image: postgres:14-alpine
    environment:
      - POSTGRES_DB=admin_mfe_db
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "5432:5432"
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    command: redis-server --requirepass redis_password
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - admin-mfe-backend
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
```

---

## 🔧 **NGINX CONFIGURATION**

### **nginx.conf**
```nginx
events {
    worker_connections 1024;
}

http {
    upstream backend {
        server admin-mfe-backend:3001;
    }

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

    server {
        listen 80;
        server_name api.yourdomain.com;
        return 301 https://$server_name$request_uri;
    }

    server {
        listen 443 ssl http2;
        server_name api.yourdomain.com;

        # SSL Configuration
        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;

        # Security Headers
        add_header X-Frame-Options DENY;
        add_header X-Content-Type-Options nosniff;
        add_header X-XSS-Protection "1; mode=block";
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";

        # API Routes
        location /admin/v1/ {
            limit_req zone=api burst=20 nodelay;
            
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # Timeouts
            proxy_connect_timeout 30s;
            proxy_send_timeout 30s;
            proxy_read_timeout 30s;
        }

        # Auth Routes (stricter rate limiting)
        location /admin/v1/auth/ {
            limit_req zone=login burst=5 nodelay;
            
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Health Check
        location /health {
            proxy_pass http://backend;
            access_log off;
        }

        # File Uploads
        location /uploads {
            client_max_body_size 10M;
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

---

## 🚀 **DEPLOYMENT CONFIGURATIONS**

### **Development Environment (.env.development)**
```bash
NODE_ENV=development
APP_PORT=3001
DATABASE_URL=postgresql://postgres:password@localhost:5432/admin_mfe_dev
REDIS_URL=redis://localhost:6379
JWT_SECRET=dev-jwt-secret-key-not-for-production
CORS_ORIGINS=http://localhost:3000,http://localhost:3007
LOG_LEVEL=debug
FEATURE_MULTI_TENANT=true
MAINTENANCE_MODE=false
```

### **Staging Environment (.env.staging)**
```bash
NODE_ENV=staging
APP_PORT=3001
DATABASE_URL=postgresql://user:pass@staging-db:5432/admin_mfe_staging
REDIS_URL=redis://staging-redis:6379
JWT_SECRET=staging-jwt-secret-32-chars-minimum
CORS_ORIGINS=https://staging-admin.yourdomain.com
LOG_LEVEL=info
SENTRY_DSN=https://your-staging-sentry-dsn@sentry.io/project
```

### **Production Environment (.env.production)**
```bash
NODE_ENV=production
APP_PORT=3001
DATABASE_URL=postgresql://prod_user:secure_pass@prod-db:5432/admin_mfe_prod
REDIS_URL=redis://prod-redis:6379
JWT_SECRET=production-jwt-secret-very-secure-32-chars
CORS_ORIGINS=https://admin.yourdomain.com
LOG_LEVEL=warn
SENTRY_DSN=https://your-production-sentry-dsn@sentry.io/project
RATE_LIMIT_MAX=500
```

---

## ☁️ **CLOUD DEPLOYMENT**

### **AWS Configuration**
```yaml
# docker-compose.aws.yml
version: '3.8'

services:
  admin-mfe-backend:
    image: your-ecr-repo/admin-mfe-backend:latest
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${RDS_DATABASE_URL}
      - REDIS_URL=${ELASTICACHE_URL}
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '1'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
```

### **Kubernetes Configuration**
```yaml
# k8s-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: admin-mfe-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: admin-mfe-backend
  template:
    metadata:
      labels:
        app: admin-mfe-backend
    spec:
      containers:
      - name: backend
        image: your-registry/admin-mfe-backend:latest
        ports:
        - containerPort: 3001
        env:
        - name: NODE_ENV
          value: "production"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 5
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: admin-mfe-backend-service
spec:
  selector:
    app: admin-mfe-backend
  ports:
  - port: 80
    targetPort: 3001
  type: LoadBalancer
```

---

## 🔐 **SECURITY CONFIGURATION**

### **SSL/TLS Setup**
```bash
# Generate SSL certificates (Let's Encrypt)
certbot certonly --webroot -w /var/www/html -d api.yourdomain.com

# Or use custom certificates
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/ssl/private/nginx-selfsigned.key \
  -out /etc/ssl/certs/nginx-selfsigned.crt
```

### **Firewall Configuration**
```bash
# UFW (Ubuntu Firewall)
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw allow 3001/tcp  # Backend (internal only)
ufw enable

# iptables rules
iptables -A INPUT -p tcp --dport 22 -j ACCEPT
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT
iptables -A INPUT -p tcp --dport 3001 -s 10.0.0.0/8 -j ACCEPT
```

---

## 📊 **MONITORING SETUP**

### **Prometheus Configuration**
```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'admin-mfe-backend'
    static_configs:
      - targets: ['localhost:3001']
    metrics_path: '/metrics'
    scrape_interval: 30s

  - job_name: 'postgres'
    static_configs:
      - targets: ['localhost:9187']

  - job_name: 'redis'
    static_configs:
      - targets: ['localhost:9121']
```

### **Grafana Dashboard**
```json
{
  "dashboard": {
    "title": "Admin MFE Backend Metrics",
    "panels": [
      {
        "title": "Request Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])",
            "legendFormat": "{{method}} {{route}}"
          }
        ]
      },
      {
        "title": "Response Time",
        "type": "graph",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))",
            "legendFormat": "95th percentile"
          }
        ]
      }
    ]
  }
}
```

---

## 🧪 **TESTING CONFIGURATION**

### **Test Environment (.env.test)**
```bash
NODE_ENV=test
DATABASE_URL=postgresql://postgres:password@localhost:5432/admin_mfe_test
REDIS_URL=redis://localhost:6379/1
JWT_SECRET=test-jwt-secret-key
LOG_LEVEL=silent
FEATURE_MULTI_TENANT=true
```

### **Jest Configuration**
```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/migrations/**'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

---

## 🔄 **CI/CD CONFIGURATION**

### **GitHub Actions**
```yaml
# .github/workflows/deploy.yml
name: Deploy Admin MFE Backend

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: password
          POSTGRES_DB: admin_mfe_test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - run: npm ci
    - run: npm test
    - run: npm run lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to production
      run: |
        echo "Deploying to production..."
        # Add your deployment commands here
```

---

## 📝 **BACKUP CONFIGURATION**

### **Database Backup Script**
```bash
#!/bin/bash
# backup.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
DB_NAME="admin_mfe_prod"

# Create backup
pg_dump $DATABASE_URL > $BACKUP_DIR/backup_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/backup_$DATE.sql

# Upload to S3
aws s3 cp $BACKUP_DIR/backup_$DATE.sql.gz s3://your-backup-bucket/database/

# Clean old backups (keep last 30 days)
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +30 -delete

echo "Backup completed: backup_$DATE.sql.gz"
```

### **Cron Job for Automated Backups**
```bash
# Add to crontab
0 2 * * * /path/to/backup.sh >> /var/log/backup.log 2>&1
```

---

## 🚨 **TROUBLESHOOTING**

### **Common Issues & Solutions**

#### **Database Connection Issues**
```bash
# Check database connectivity
pg_isready -h localhost -p 5432 -U postgres

# Check connection pool
SELECT count(*) FROM pg_stat_activity WHERE state = 'active';
```

#### **Redis Connection Issues**
```bash
# Test Redis connection
redis-cli ping

# Check Redis memory usage
redis-cli info memory
```

#### **High Memory Usage**
```bash
# Check Node.js memory usage
node --max-old-space-size=4096 app.js

# Monitor memory
ps aux | grep node
```

#### **Performance Issues**
```bash
# Check slow queries
SELECT query, mean_time, calls 
FROM pg_stat_statements 
ORDER BY mean_time DESC 
LIMIT 10;

# Check API response times
curl -w "@curl-format.txt" -o /dev/null -s "http://localhost:3001/health"
```

---

## 📞 **SUPPORT & MAINTENANCE**

### **Log Locations**
- Application logs: `/var/log/admin-mfe/app.log`
- Nginx logs: `/var/log/nginx/access.log`, `/var/log/nginx/error.log`
- PostgreSQL logs: `/var/log/postgresql/postgresql-14-main.log`
- System logs: `/var/log/syslog`

### **Monitoring Commands**
```bash
# Check service status
systemctl status admin-mfe-backend
systemctl status nginx
systemctl status postgresql
systemctl status redis

# Check resource usage
htop
iotop
netstat -tulpn

# Check disk space
df -h
du -sh /var/log/*
```

### **Emergency Procedures**
```bash
# Restart services
systemctl restart admin-mfe-backend
systemctl restart nginx

# Enable maintenance mode
echo "MAINTENANCE_MODE=true" >> .env
systemctl restart admin-mfe-backend

# Database recovery
pg_restore -d admin_mfe_prod backup_file.sql
```

---

**Document Version**: 1.0  
**Last Updated**: November 2024  
**Supported Platforms**: Linux, Docker, Kubernetes  
**Minimum Requirements**: 2GB RAM, 2 CPU cores, 20GB storage
