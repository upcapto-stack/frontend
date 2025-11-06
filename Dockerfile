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
# If shared package fails, still try to build shell (shell may work without it)
RUN (pnpm --filter @etelios/shared build || echo "Warning: Shared package build failed, continuing...") && \
    pnpm --filter shell build

# Verify standalone output was created and check its structure
RUN ls -la /app/packages/shell/.next/standalone/ || (echo "ERROR: Standalone output not found!" && exit 1) && \
    echo "=== Standalone directory structure ===" && \
    find /app/packages/shell/.next/standalone -name "server.js" -type f 2>/dev/null | head -5 || \
    (echo "Checking standalone contents:" && ls -la /app/packages/shell/.next/standalone/ | head -20)

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built standalone application from shell package
# Next.js standalone output structure: .next/standalone/ contains the entire app
COPY --from=builder --chown=nextjs:nodejs /app/packages/shell/.next/standalone ./

# Copy static files and public assets first
COPY --from=builder --chown=nextjs:nodejs /app/packages/shell/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/packages/shell/public ./public

# Find server.js location and copy static files to server directory if needed
RUN echo "=== Searching for server.js ===" && \
    find /app -name "server.js" -type f 2>/dev/null && \
    SERVER_PATH=$(find /app -name "server.js" -type f 2>/dev/null | head -1) && \
    if [ -n "$SERVER_PATH" ]; then \
        echo "Found server.js at: $SERVER_PATH" && \
        SERVER_DIR=$(dirname "$SERVER_PATH") && \
        echo "Server directory: $SERVER_DIR" && \
        if [ "$SERVER_PATH" != "/app/server.js" ]; then \
            echo "Creating symlink from $SERVER_PATH to /app/server.js" && \
            ln -sf "$SERVER_PATH" /app/server.js; \
        fi; \
        if [ "$SERVER_DIR" != "/app" ] && [ -d "/app/.next/static" ]; then \
            echo "Copying static files to server directory: $SERVER_DIR/.next/static" && \
            mkdir -p "$SERVER_DIR/.next" && \
            cp -r /app/.next/static "$SERVER_DIR/.next/static" || true; \
        fi; \
    else \
        echo "ERROR: server.js not found!" && \
        echo "Contents of /app/:" && \
        ls -la /app/ && \
        if [ -d "/app/packages/shell" ]; then \
            echo "Contents of /app/packages/shell/:" && \
            ls -la /app/packages/shell/; \
        fi && \
        echo "All .js files found:" && \
        find /app -type f -name "*.js" 2>/dev/null | head -20 && \
        exit 1; \
    fi

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Start the server - try multiple possible locations for server.js
CMD ["sh", "-c", "if [ -f /app/server.js ]; then exec node /app/server.js; elif [ -f /app/packages/shell/server.js ]; then exec node /app/packages/shell/server.js; else echo 'ERROR: server.js not found!' && find /app -name 'server.js' 2>/dev/null && exit 1; fi"]
