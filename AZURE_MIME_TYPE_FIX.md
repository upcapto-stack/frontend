# Azure App Service MIME Type Fix

## Problem
Static files (CSS, JS) are being served with `text/plain` MIME type instead of proper types:
- CSS files: Should be `text/css` but getting `text/plain`
- JS files: Should be `application/javascript` but getting `text/plain`
- Files returning 404 errors

## Root Cause
Azure App Service Linux containers might be serving static files before they reach Next.js, or Next.js headers aren't being applied to static files.

## Solutions Applied

### 1. Next.js Headers Configuration ✅
Added proper Content-Type headers in `next.config.js`:
```javascript
{
  source: '/_next/static/css/(.*)',
  headers: [{ key: 'Content-Type', value: 'text/css; charset=utf-8' }]
}
```

### 2. Dockerfile Static Files Copy ✅
Ensured static files are copied to correct location in standalone build.

## Additional Steps Required

### Option 1: Azure App Service Configuration (Recommended)
1. Go to Azure Portal → Your App Service → Configuration
2. Add Application Settings:
   - `WEBSITES_ENABLE_APP_SERVICE_STORAGE`: `true`
   - `WEBSITE_HTTPLOGGING_RETENTION_DAYS`: `7`

3. Or use Azure CLI:
```bash
az webapp config appsettings set \
  --resource-group <resource-group> \
  --name <app-name> \
  --settings WEBSITES_ENABLE_APP_SERVICE_STORAGE=true
```

### Option 2: Startup Command
Add to Azure App Service → Configuration → General Settings → Startup Command:
```bash
node server.js
```

### Option 3: Verify Static Files Location
After deployment, SSH into container and verify:
```bash
# Check if static files exist
ls -la .next/static/

# Check server.js location
find . -name "server.js"

# Verify file structure
tree -L 3 .next/
```

### Option 4: Use Azure App Service Logs
Check logs to see if files are being requested:
```bash
az webapp log tail --name <app-name> --resource-group <resource-group>
```

## Testing
1. Deploy the updated build
2. Check browser DevTools → Network tab
3. Verify CSS files have `Content-Type: text/css`
4. Verify JS files have `Content-Type: application/javascript`
5. Check that files return 200 status, not 404

## If Still Not Working

### Check File Paths
The standalone build structure should be:
```
/app/
  server.js
  .next/
    static/
      css/
      chunks/
  public/
```

### Verify Next.js Standalone Output
After build, check:
```bash
cd packages/shell
pnpm run build
ls -la .next/standalone/
ls -la .next/static/
```

### Alternative: Use Custom Server (if needed)
If headers() doesn't work, we can create a custom server.js that sets MIME types.

