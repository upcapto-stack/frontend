# Server Startup Guide

## Problem Identified

Your servers **are running**, but they're stuck in the **initial build phase**. Next.js needs to compile all pages before it can start listening on ports. This can take several minutes for large projects.

## Issues Found & Fixed

1. ✅ **Deprecated Config**: Fixed `experimental.turbo` → moved to `turbopack` config
2. ⚠️ **Slow Initial Build**: The project has many pages, causing long compile times

## Solutions

### Option 1: Wait for Initial Build (Recommended)

The build process can take **5-15 minutes** on first run. You can monitor progress:

```bash
# Check if build is still running
ps aux | grep "next dev"

# Check build logs
tail -f /tmp/shell.log
tail -f /tmp/crm.log
tail -f /tmp/hrms.log
# etc...
```

### Option 2: Start Servers Properly with Turbo (Recommended)

Use the proper pnpm command from the root directory:

```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend

# Kill any stuck processes
pkill -f "next dev"

# Start all servers with turbo
pnpm dev

# Or start individually
pnpm dev:shell    # Shell on port 3000
pnpm dev:crm      # CRM on port 3001
pnpm dev:hrms     # HRMS on port 3002
pnpm dev:inventory # Inventory on port 3003
pnpm dev:financial # Financial on port 3004
pnpm dev:sales    # Sales on port 3005
pnpm dev:admin    # Admin on port 3006
```

### Option 3: Use the Start Scripts

```bash
# Make scripts executable
chmod +x start-local.sh

# Run the script
./start-local.sh
```

## How to Verify Servers are Ready

```bash
# Check if ports are listening
for port in 3000 3001 3002 3003 3004 3005 3006; do
    if lsof -ti:$port >/dev/null 2>&1; then
        echo "✅ Port $port is listening"
    else
        echo "❌ Port $port is not ready yet"
    fi
done

# Test HTTP responses
curl -s http://localhost:3000 | head -5
```

## Expected Behavior

1. **First Start**: Takes 5-15 minutes to compile
2. **Subsequent Starts**: Much faster (uses cache)
3. **Build Complete**: You'll see "Ready on http://localhost:XXXX"

## Common Issues

### Port Already in Use
```bash
# Kill processes on specific port
lsof -ti:3000 | xargs kill -9
```

### Stuck Build Process
```bash
# Kill all Next.js processes
pkill -f "next dev"
pkill -f "turbo"

# Clean build cache
rm -rf packages/*/.next
rm -rf packages/*/node_modules/.cache

# Restart
pnpm dev
```

### Out of Memory
If builds fail due to memory:
```bash
# Increase Node memory limit
NODE_OPTIONS="--max-old-space-size=4096" pnpm dev
```

## Monitoring Build Progress

Watch for these messages in the terminal:
- `✓ Compiled successfully` - Build complete
- `Ready on http://localhost:XXXX` - Server ready
- `○ Compiling...` - Still building

## Next Steps

1. **Wait for initial build** (5-15 minutes)
2. **Check logs** if taking too long
3. **Verify ports** are listening after build completes
4. **Access applications** at their respective URLs

## Access URLs (Once Ready)

- **Shell (Main)**: http://localhost:3000
- **CRM**: http://localhost:3001
- **HRMS**: http://localhost:3002
- **Inventory**: http://localhost:3003
- **Financial**: http://localhost:3004
- **Sales**: http://localhost:3005
- **Admin**: http://localhost:3006

