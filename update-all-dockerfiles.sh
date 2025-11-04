#!/bin/bash
# Script to update all Dockerfiles with the monorepo structure

update_dockerfile() {
  local service=$1
  local port=$2
  local service_dir="packages/$service"
  
  cat > "$service_dir/Dockerfile" <<EOF
# ${service^} Micro Frontend Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy root package files and workspace config
COPY package.json package-lock.json* pnpm-workspace.yaml* ./

# Copy ${service} package.json
COPY packages/${service}/package.json ./packages/${service}/

# Copy shared package.json (for dependencies)
COPY packages/shared/package.json ./packages/shared/

# Install dependencies
RUN npm install

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app

# Copy node_modules from deps
COPY --from=deps /app/node_modules ./node_modules

# Copy root package files
COPY package.json package-lock.json* pnpm-workspace.yaml* ./

# Copy shared package (needed for @shared imports)
COPY packages/shared ./packages/shared

# Copy ${service} package
COPY packages/${service} ./packages/${service}

# Change to ${service} directory for build
WORKDIR /app/packages/${service}

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/packages/${service}/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/packages/${service}/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/packages/${service}/.next/static ./.next/static

USER nextjs

EXPOSE ${port}

ENV PORT ${port}
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
EOF
}

# Update all Dockerfiles
update_dockerfile "crm-mfe" "3001"
update_dockerfile "hrms-mfe" "3002"
update_dockerfile "inventory-mfe" "3003"
update_dockerfile "sales-mfe" "3005"
update_dockerfile "admin-mfe" "3006"

echo "All Dockerfiles updated!"


