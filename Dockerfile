# Azure Container Registry Deployment
FROM node:18-alpine AS base

# Install pnpm and turbo globally
RUN npm install -g pnpm@8.0.0 turbo

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app

# Copy root package files for monorepo
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml turbo.json ./

# Copy packages directory structure (this preserves the workspace structure)
COPY packages ./packages

# Install dependencies using pnpm (generate lockfile if it doesn't exist)
RUN pnpm install

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app

# Copy node_modules and package files from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=deps /app/turbo.json ./turbo.json

# Copy all source files (including packages)
COPY . .

# Set NODE_ENV for production build
ENV NODE_ENV=production

# Build the application - build shared package first, then shell package
# This ensures dependencies are built before the main app
RUN pnpm --filter @etelios/shared build && \
    pnpm --filter shell build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built standalone application from shell package
COPY --from=builder --chown=nextjs:nodejs /app/packages/shell/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/packages/shell/.next/static ./packages/shell/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/packages/shell/public ./packages/shell/public

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# The standalone output has the server.js in root
CMD ["node", "server.js"]
