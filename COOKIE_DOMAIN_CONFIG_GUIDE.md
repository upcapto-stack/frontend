# COOKIE DOMAIN CONFIGURATION GUIDE

## NEXT_PUBLIC_COOKIE_DOMAIN - Production Configuration

### What is Cookie Domain?

Cookie domain allows cookies to be shared across multiple subdomains or ports. For example:
- Without domain: Cookie only works on `app.example.com`
- With domain `.example.com`: Cookie works on `app.example.com`, `api.example.com`, `admin.example.com`, etc.

---

## PRODUCTION CONFIGURATION

### Scenario 1: Single Domain (All Services on Same Domain)

**Example:** All services on `app.yourcompany.com`

```bash
# .env.production
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

**Format:** Must start with `.` (dot) for subdomain sharing

**How it works:**
- Cookie set on `app.yourcompany.com` → accessible to `api.yourcompany.com`, `admin.yourcompany.com`
- All subdomains can read the cookie

---

### Scenario 2: Different Subdomains (Micro-Frontends)

**Example:**
- Shell: `shell.yourcompany.com`
- HRMS: `hrms.yourcompany.com`
- Admin: `admin.yourcompany.com`

```bash
# .env.production
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

**Result:** Cookie set on `shell.yourcompany.com` is accessible to `hrms.yourcompany.com` and `admin.yourcompany.com`

---

### Scenario 3: Different Domains (Not Recommended)

**If services are on completely different domains:**
- Shell: `app1.com`
- HRMS: `app2.com`

**Solution:** Cannot use cookie domain (different domains). Use token passing via URL params instead.

---

## DETERMINING YOUR DOMAIN

### Step 1: Identify Your Production Domain

Check your production URLs:
```bash
# Shell URL
NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com

# HRMS URL  
NEXT_PUBLIC_HRMS_URL=https://hrms.yourcompany.com

# Extract base domain
Base Domain: yourcompany.com
Cookie Domain: .yourcompany.com  # Add leading dot
```

### Step 2: Extract Base Domain

**Examples:**

| Production URL | Base Domain | Cookie Domain |
|----------------|-------------|---------------|
| `https://app.example.com` | `example.com` | `.example.com` |
| `https://shell.company.co.in` | `company.co.in` | `.company.co.in` |
| `https://hrms.myapp.io` | `myapp.io` | `.myapp.io` |
| `https://admin.app.example.com` | `example.com` | `.example.com` |

**Rule:** Extract the **root domain** (last two parts: `example.com`, `company.co.in`)

---

## CONFIGURATION EXAMPLES

### Example 1: Standard Production Setup

```bash
# .env.production
NEXT_PUBLIC_API_BASE_URL=https://api.yourcompany.com
NEXT_PUBLIC_SHELL_URL=https://app.yourcompany.com
NEXT_PUBLIC_HRMS_URL=https://hrms.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_APP_ENV=production
```

**Result:** Cookie set on `app.yourcompany.com` is accessible to `hrms.yourcompany.com`

---

### Example 2: Azure App Service (Different App Services)

**If each micro-frontend is a separate Azure App Service:**

```bash
# Shell App Service
NEXT_PUBLIC_SHELL_URL=https://shell-app.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://hrms-app.azurewebsites.net

# Cookie domain (if using custom domain)
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com  # If custom domain configured
# OR
# Don't set cookie domain (use URL params for token passing)
```

**Note:** Azure App Services on different subdomains (`*.azurewebsites.net`) cannot share cookies. Use custom domain or URL params.

---

### Example 3: Localhost Development

```bash
# .env.local (Development)
# DO NOT set NEXT_PUBLIC_COOKIE_DOMAIN
# Cookies are origin-specific (localhost:3000 ≠ localhost:3002)
# Token passing via URL params handles cross-port auth
```

**Why:** Browsers don't allow `.localhost` domain. Use URL params instead.

---

## FORMAT REQUIREMENTS

### ✅ CORRECT Formats

```bash
NEXT_PUBLIC_COOKIE_DOMAIN=.example.com        # ✅ Starts with dot
NEXT_PUBLIC_COOKIE_DOMAIN=.company.co.in      # ✅ Multi-part domain
NEXT_PUBLIC_COOKIE_DOMAIN=.myapp.io           # ✅ TLD with dot
```

### ❌ INCORRECT Formats

```bash
NEXT_PUBLIC_COOKIE_DOMAIN=example.com         # ❌ Missing leading dot
NEXT_PUBLIC_COOKIE_DOMAIN=app.example.com     # ❌ Subdomain (wrong)
NEXT_PUBLIC_COOKIE_DOMAIN=.app.example.com    # ❌ Subdomain (wrong)
NEXT_PUBLIC_COOKIE_DOMAIN=localhost           # ❌ Won't work
NEXT_PUBLIC_COOKIE_DOMAIN=.localhost          # ❌ Browser restriction
```

---

## HOW TO FIND YOUR DOMAIN

### Method 1: From Environment Variables

```bash
# Check your production environment variables
echo $NEXT_PUBLIC_SHELL_URL
# Output: https://shell.yourcompany.com
# Extract: yourcompany.com → Cookie Domain: .yourcompany.com
```

### Method 2: From Browser

1. Open your production site
2. Check browser address bar: `https://shell.yourcompany.com`
3. Extract domain: `yourcompany.com`
4. Add leading dot: `.yourcompany.com`

### Method 3: From DNS/Deployment Config

Check your deployment configuration:
- Azure App Service: Custom domain settings
- AWS: Route 53 or CloudFront
- Docker: Hostname configuration

---

## TESTING

### Test Cookie Domain

1. **Set cookie domain in production:**
   ```bash
   NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
   ```

2. **Login via Shell:**
   - Navigate to `https://shell.yourcompany.com/auth/login`
   - Login successfully

3. **Check cookie:**
   - DevTools → Application → Cookies
   - Cookie should have `Domain: .yourcompany.com`

4. **Navigate to HRMS:**
   - Navigate to `https://hrms.yourcompany.com`
   - Check cookies: Should see `access_token` cookie
   - API calls should work (no 401)

---

## TROUBLESHOOTING

### Issue: Cookie not shared across subdomains

**Check:**
1. Cookie domain starts with `.` (dot)
2. Cookie domain matches root domain (not subdomain)
3. HTTPS is enabled (required for Secure cookies)
4. SameSite is set correctly

**Example:**
```bash
# ❌ Wrong
NEXT_PUBLIC_COOKIE_DOMAIN=app.example.com

# ✅ Correct
NEXT_PUBLIC_COOKIE_DOMAIN=.example.com
```

---

### Issue: Cookie not accessible on different port

**Solution:** Ports are part of origin, not domain. Use URL params for cross-port auth (already implemented).

**Example:**
- `localhost:3000` and `localhost:3002` are different origins
- Cannot share cookies via domain
- Use token passing via URL params (already implemented)

---

### Issue: Cookie not working in production

**Check:**
1. HTTPS is enabled (Secure cookies require HTTPS)
2. Cookie domain is correct format (starts with `.`)
3. Backend CORS allows credentials
4. SameSite is set correctly

---

## QUICK REFERENCE

### For Your Current Setup (Based on Codebase)

**If production URLs are:**
```bash
NEXT_PUBLIC_SHELL_URL=https://shell.yourcompany.com
NEXT_PUBLIC_HRMS_URL=https://hrms.yourcompany.com
```

**Then set:**
```bash
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

**Replace `yourcompany.com` with your actual domain.**

---

## EXAMPLES FOR COMMON SCENARIOS

### Scenario A: Single App (All on One Domain)

```bash
# All services on app.yourcompany.com
NEXT_PUBLIC_SHELL_URL=https://app.yourcompany.com
NEXT_PUBLIC_HRMS_URL=https://app.yourcompany.com/hrms
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

### Scenario B: Separate Subdomains

```bash
# Each service on separate subdomain
NEXT_PUBLIC_SHELL_URL=https://app.yourcompany.com
NEXT_PUBLIC_HRMS_URL=https://hrms.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

### Scenario C: Azure App Services with Custom Domain

```bash
# Custom domain configured
NEXT_PUBLIC_SHELL_URL=https://app.yourcompany.com
NEXT_PUBLIC_HRMS_URL=https://hrms.yourcompany.com
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

### Scenario D: Azure App Services (No Custom Domain)

```bash
# Using azurewebsites.net subdomains
NEXT_PUBLIC_SHELL_URL=https://shell-app.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://hrms-app.azurewebsites.net
# DO NOT set NEXT_PUBLIC_COOKIE_DOMAIN
# Use URL params for token passing (already implemented)
```

---

## FINAL ANSWER

**For your production setup, set:**

```bash
NEXT_PUBLIC_COOKIE_DOMAIN=.yourcompany.com
```

**Replace `yourcompany.com` with your actual production domain.**

**Example:**
- If your production URL is `https://app.example.com`
- Then set: `NEXT_PUBLIC_COOKIE_DOMAIN=.example.com`

**Important:**
- ✅ Must start with `.` (dot)
- ✅ Use root domain (not subdomain)
- ✅ Only for production (not localhost)
- ✅ Requires HTTPS

---

**END OF GUIDE**

