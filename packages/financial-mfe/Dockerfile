# Financial Micro Frontend Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# Copy root package files and workspace config
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml* ./

# Copy financial-mfe package.json
COPY packages/financial-mfe/package.json ./packages/financial-mfe/

# Copy shared package.json (for dependencies)
COPY packages/shared/package.json ./packages/shared/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# Copy node_modules from deps
COPY --from=deps /app/node_modules ./node_modules

# Copy root package files
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml* ./

# Copy shared package (needed for @shared imports)
COPY packages/shared ./packages/shared

# Copy financial-mfe package
COPY packages/financial-mfe ./packages/financial-mfe

COPY scripts/fix-types-symlinks.js ./scripts/
RUN pnpm install --frozen-lockfile --prod=false

# Change to financial-mfe directory for build
WORKDIR /app/packages/financial-mfe

# Build the application
RUN pnpm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/packages/financial-mfe/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/packages/financial-mfe/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/packages/financial-mfe/.next/static ./.next/static

USER nextjs

EXPOSE 3004

ENV PORT 3004
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
