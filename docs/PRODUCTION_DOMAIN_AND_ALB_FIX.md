# Production domain fix: app.etelios.com (no ALB in URL bar)

## 1. Root cause

When the shell loads at **https://app.etelios.com** but navigating to HRMS (or other MFEs) changes the browser URL to **http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/hrms**, the cause is:

1. **Build-time env** – `NEXT_PUBLIC_HRMS_URL`, `NEXT_PUBLIC_HRMS_MFE_URL`, etc. are baked into the shell/HRMS builds. If these are set to the **ALB DNS** (e.g. `http://etelios-frontend-alb-....elb.amazonaws.com/hrms`) in Parameter Store / CodeBuild, every redirect and link uses that host.
2. **Server-side redirects** – The login API (`/api/auth/login`) uses `process.env.NEXT_PUBLIC_HRMS_URL` directly and returns it as `redirectPath` for HR roles. The browser then navigates to that URL, so the first post-login navigation can send the user to the ALB.
3. **No server-side “custom domain” override** – Redirect logic had no way to replace ALB host with the request’s Host (e.g. `app.etelios.com`) when the request came from the custom domain.
4. **MFE loader and cross-module navigation** – `NEXT_PUBLIC_*_MFE_URL` was used as-is for `remoteEntry` and cross-module links, with no runtime replacement of ALB → custom domain.

So: **any place that uses the raw env URL (especially on the server or for redirects) can expose the ALB in the URL bar** if the env points to the ALB.

---

## 2. Files that were modified

| File | Change |
|------|--------|
| `packages/shell/lib/microservice-urls.ts` | Added `getMicroserviceUrlForServer(envVar, host, protocol)` for server-side redirect URL (custom domain). |
| `packages/shell/app/api/auth/login/route.ts` | Use `getMicroserviceUrlForServer` for HRMS redirect so redirect stays on `https://app.etelios.com/hrms`. |
| `packages/shell/lib/mfe-loader.tsx` | Added `resolveMfeUrl()` and use it in `checkMFEAvailability` and `preloadMFE` so `remoteEntry` is loaded from custom domain when user is on app.etelios.com. |
| `packages/shared/src/lib/cross-module-navigation.ts` | In `getModuleUrl()`, when env URL is ALB and current page is custom domain + HTTPS, return `origin + path` instead of env URL. |
| `packages/shell/components/layout/Sidebar.tsx` | Origin comparison for active menu uses `getHRMSUrl()` etc. instead of `process.env.NEXT_PUBLIC_*_URL` so it works with resolved custom domain. |
| `packages/shared/src/lib/auth-redirect.ts` | Added `resolveUrlToCustomDomain()`; `getShellUrlBase(requestUrl?)` and `getShellLoginUrl(currentUrl?, requestUrl?)` so redirect to Shell login stays on custom domain when env has ALB. |
| `packages/shared/src/lib/navigation-sdk.ts` | `getModuleBaseUrl()` and `getCurrentModule()` / `isShellEnvironment()` now use `getModuleUrl()` from cross-module-navigation so all navigation uses resolved URLs (app.etelios.com). |
| `packages/shell/middleware.ts` | `getShellLoginUrl(request.url, request.url)` so login redirect URL is resolved from request origin. |
| `packages/shell/app/auth/login/LoginForm.tsx` | Uses `getHRMSUrl()` and `getAdminUrl()` instead of raw `process.env` for token transfer and super-admin redirect. |
| `packages/shell/lib/hrms-redirect.tsx` | **Loop guard:** if current URL is already the HRMS target URL (same origin+path), redirect nahi — error message (ALB routing / subdomain fix). |
| `packages/shell/app/hr/[...path]/page.tsx` | Same loop guard: already on HRMS URL → redirect to shell tenant-admin instead of looping. |
| `env.example.frontend-build` | Documented AWS production block; `env.example.frontend-build.aws` added for one-command Parameter Store setup. |

---

## 3. Exact code changes (summary)

- **microservice-urls.ts**  
  - New: `getMicroserviceUrlForServer(envVar, host, protocol)`.  
  - If `envVar` is a full URL with host `elb.amazonaws.com` and `host` is custom domain (e.g. `etelios.com`) with `protocol === 'https'`, return `https://${host}${path}` (path from `envVar`). Otherwise return `envVar`.

- **api/auth/login/route.ts**  
  - For HR roles: `host = request.headers.get('host')`, `protocol = request.headers.get('x-forwarded-proto') || 'https'`, then `hrmsUrl = getMicroserviceUrlForServer(process.env.NEXT_PUBLIC_HRMS_URL, host, protocol)`, and `redirectPath = ${hrmsUrl}/`.

- **mfe-loader.tsx**  
  - New: `resolveMfeUrl(url)` (same ALB → custom-domain logic as above, using `window.location`).  
  - In `checkMFEAvailability` and `preloadMFE`, use `resolveMfeUrl(config.url)` when building the `remoteEntry` URL.

- **cross-module-navigation.ts**  
  - In `getModuleUrl()`, after reading URL from env: if it’s http(s) and host is `elb.amazonaws.com` and current page is custom domain + HTTPS, set `moduleUrl = origin + path` (path from env URL).

- **Sidebar.tsx**  
  - Replace comparisons like `urlObj.origin === process.env.NEXT_PUBLIC_HRMS_URL` with `urlObj.origin === new URL(getHRMSUrl()).origin` (and same for CRM, Sales, Financial, Inventory, Admin).

---

## 4. Correct micro-frontend configuration

Build-time (Parameter Store / CodeBuild / `.env.build`) should use the **custom domain**, not the ALB DNS:

- **Single domain, path-based (recommended for one ALB):**

| Variable | Value |
|----------|--------|
| `NEXT_PUBLIC_SHELL_URL` | `https://app.etelios.com` |
| `NEXT_PUBLIC_HRMS_URL` | `https://app.etelios.com/hrms` |
| `NEXT_PUBLIC_CRM_URL` | `https://app.etelios.com/crm` |
| `NEXT_PUBLIC_INVENTORY_URL` | `https://app.etelios.com/inventory` |
| `NEXT_PUBLIC_FINANCIAL_URL` | `https://app.etelios.com/financial` |
| `NEXT_PUBLIC_SALES_URL` | `https://app.etelios.com/sales` |
| `NEXT_PUBLIC_ADMIN_URL` | `https://app.etelios.com/admin` |
| `NEXT_PUBLIC_HRMS_MFE_URL` | `https://app.etelios.com/hrms` |
| `NEXT_PUBLIC_CRM_MFE_URL` | `https://app.etelios.com/crm` |
| (same for other `NEXT_PUBLIC_*_MFE_URL`) | `https://app.etelios.com/<module>` |

Then:

- Shell: `https://app.etelios.com`
- HRMS: `https://app.etelios.com/hrms` (e.g. `remoteEntry`: `https://app.etelios.com/hrms/_next/static/chunks/remoteEntry.js`)
- CRM: `https://app.etelios.com/crm`
- etc.

Do **not** set these to `http://etelios-frontend-alb-....elb.amazonaws.com/...` in production if you want the URL bar to stay on `app.etelios.com`.  
The code now also has a **runtime fallback**: if env still points to the ALB but the user is on `https://app.etelios.com`, redirects and MFE URLs are resolved to the current origin + path so the bar stays on the custom domain.

**Cookie (JWT) on AWS:** Login response me `access_token` HttpOnly cookie set hota hai. Domain/secure ke liye Parameter Store me `NEXT_PUBLIC_COOKIE_DOMAIN` aur `NEXT_PUBLIC_COOKIE_SECURE` set karo. Detail: **[docs/AWS_COOKIE_SETUP.md](AWS_COOKIE_SETUP.md)**.

---

## 5. AWS ALB path routing

Yes. For a single ALB serving all MFEs under one domain, you need path-based routing:

- **Listener:** HTTPS:443, certificate (e.g. ACM `*.etelios.com`).
- **Target groups:** One per app (e.g. shell, hrms, crm, inventory, financial, sales, admin).
- **Rules (path-based):**

| Path pattern | Target group | Priority |
|--------------|--------------|----------|
| `/hrms*` | hrms-service | e.g. 10 |
| `/crm*` | crm-service | e.g. 20 |
| `/inventory*` | inventory-service | e.g. 30 |
| `/financial*` | financial-service | e.g. 40 |
| `/sales*` | sales-service | e.g. 50 |
| `/admin*` | admin-service | e.g. 60 |
| `/*` or `/` | shell-service | default (lowest) |

So:

- `https://app.etelios.com/` → shell  
- `https://app.etelios.com/hrms` → HRMS  
- `https://app.etelios.com/hrms/_next/static/chunks/remoteEntry.js` → HRMS  
- `https://app.etelios.com/crm` → CRM  
- etc.

Each target group points to the corresponding ECS service (or tasks). Health checks should use the path the service expects (e.g. `/hrms` for HRMS if it uses `basePath: '/hrms'`).

### 5.1 Redirect loop on app.etelios.com/hrms

**Problem:** Parameter Store me `https://app.etelios.com/hrms` set karne ke baad bhi "Redirecting to HRMS..." pe atak jana (loop).

**Cause:** ALB **/hrms** traffic **Shell** ko bhej raha hai (path rule missing ya default rule pe shell hai). Shell ka `/hrms` page HRMSRedirect dikhata hai, jo phir `window.location = https://app.etelios.com/hrms` karta hai → wahi URL → phir se Shell → loop.

**Code fix (done):** `hrms-redirect.tsx` aur `app/hr/[...path]/page.tsx` me **loop guard** add kiya: agar current URL pehle se target HRMS URL jaisa hai to redirect nahi, error message ya shell dashboard pe bhej dete hain. Isse loop break ho jata hai.

**Infra fix (choose one):**

| Option | Description | Parameter Store |
|--------|-------------|-----------------|
| **A. Path-based (recommended)** | Same domain, ALB me path rules set karo: `/hrms*` → HRMS target, `/crm*` → CRM, … default → Shell. | `NEXT_PUBLIC_HRMS_URL=https://app.etelios.com/hrms` (jaise ab) |
| **B. Subdomain** | Har MFE alag subdomain: hrms.etelios.com, crm.etelios.com. DNS me hrms.etelios.com → ALB; ALB me **host-based** rule: host = hrms.etelios.com → HRMS target. | `NEXT_PUBLIC_HRMS_URL=https://hrms.etelios.com`, shell = `https://app.etelios.com` |

- **Option A** – URL bar: `app.etelios.com/hrms`. ALB listener rules me **priority** sahi honi chahiye: `/hrms*` (priority 10) pehle, `/*` (default) baad me.
- **Option B** – URL bar: `hrms.etelios.com`. Path-based rules ki zarurat nahi; host-based routing se kaam ho jata hai. Pehle jaisa setup (subdomain) isi se milta hai.

### 5.2 How to achieve Option A (path-based routing) — step by step

**Assumption:** You already have one ALB, app.etelios.com DNS → ALB, HTTPS listener with ACM cert. ECS services: etelios-shell, etelios-hrms, etelios-crm, etelios-inventory, etelios-financial, etelios-sales, etelios-admin.

#### Step 1: Target groups (verify/create)

1. **AWS Console** → **EC2** → **Target Groups** (left sidebar under Load Balancing).
2. Ensure you have one target group per app, e.g.:
   - `etelios-shell-tg` → Shell ECS service
   - `etelios-hrms-tg` → HRMS ECS service
   - `etelios-crm-tg` → CRM ECS service
   - (same for inventory, financial, sales, admin)
3. If not, create: **Create target group** → **Instance** or **IP** (for ECS Fargate use **IP**), same VPC as ECS. Register the ECS tasks (or use auto-register via ECS service’s load balancer config).

#### Step 2: ALB listener rules (path-based)

1. **EC2** → **Load Balancers** → select your ALB (e.g. etelios-frontend-alb).
2. **Listeners** tab → select **HTTPS:443** listener.
3. **View/edit rules**.
4. Rules **priority** order matters: lower number = evaluated first. **Default** (e.g. “Default action”) runs only when no rule matches.

**Add rules in this order (higher priority first):**

| Priority | Condition type | Value | Action (Forward to) |
|----------|----------------|--------|----------------------|
| 10 | Path is | `/hrms` | Forward to → **etelios-hrms-tg** |
| 11 | Path pattern | `/hrms/*` | Forward to → **etelios-hrms-tg** |
| 20 | Path is | `/crm` | Forward to → **etelios-crm-tg** |
| 21 | Path pattern | `/crm/*` | Forward to → **etelios-crm-tg** |
| 30 | Path is | `/inventory` | Forward to → **etelios-inventory-tg** |
| 31 | Path pattern | `/inventory/*` | Forward to → **etelios-inventory-tg** |
| 40 | Path is | `/financial` | Forward to → **etelios-financial-tg** |
| 41 | Path pattern | `/financial/*` | Forward to → **etelios-financial-tg** |
| 50 | Path is | `/sales` | Forward to → **etelios-sales-tg** |
| 51 | Path pattern | `/sales/*` | Forward to → **etelios-sales-tg** |
| 60 | Path is | `/admin` | Forward to → **etelios-admin-tg** |
| 61 | Path pattern | `/admin/*` | Forward to → **etelios-admin-tg** |
| (default) | — | — | Forward to → **etelios-shell-tg** |

**Important:** Do **not** put multiple path patterns in one rule (e.g. `/hrms*` OR `/crm*` OR `/inventory*` in a single rule). That one rule can forward to only **one** target group, so all those paths would go to the same service. Use **one rule per path pattern**, each forwarding to its own target group.

**Alternative (simpler):** One “Path pattern” per rule. Use one rule per MFE:

| Priority | Path pattern | Forward to |
|----------|--------------|------------|
| 10 | `/hrms*` | etelios-hrms-tg |
| 20 | `/crm*` | etelios-crm-tg |
| 30 | `/inventory*` | etelios-inventory-tg |
| 40 | `/financial*` | etelios-financial-tg |
| 50 | `/sales*` | etelios-sales-tg |
| 60 | `/admin*` | etelios-admin-tg |
| Default | — | etelios-shell-tg |

#### Step 3: Health check path (per target group)

- **Shell target group:** Health check path = `/` or `/api/health` (as per your app).
- **HRMS target group:** Health check path = `/hrms` (HRMS app uses basePath `/hrms`).
- Same idea for others: **CRM** = `/crm`, **Inventory** = `/inventory`, etc.

Edit each target group → **Health checks** → **Path** = `/hrms`, `/crm`, etc.

#### Step 4: Parameter Store (already done)

You already have:

- `NEXT_PUBLIC_SHELL_URL` = `https://app.etelios.com`
- `NEXT_PUBLIC_HRMS_URL` = `https://app.etelios.com/hrms`
- (same for CRM, inventory, financial, sales, admin)

No change needed if these are set.

#### Step 5: Rebuild and deploy (optional)

If you only changed ALB rules, no rebuild needed. If you changed env or code, run CodeBuild and redeploy ECS.

#### Quick check

- Open `https://app.etelios.com` → Shell dashboard.
- Open `https://app.etelios.com/hrms` → HRMS app (no “Redirecting to HRMS...” loop).
- Open `https://app.etelios.com/crm` → CRM app.

If `/hrms` still shows Shell’s redirect page, re-check listener rules: **path rule for /hrms must have higher priority than the default rule**, and default must forward to Shell.

---

## 6. Final architecture (diagram)

```
User (browser)
    │
    │  https://app.etelios.com
    │  https://app.etelios.com/hrms
    │  https://app.etelios.com/crm
    │  ...
    ▼
DNS (app.etelios.com → ALB)
    │
    ▼
AWS Application Load Balancer (HTTPS:443, ACM cert)
    │
    ├─ Path /         → Target Group: shell   → ECS Shell
    ├─ Path /hrms*    → Target Group: hrms   → ECS HRMS MFE
    ├─ Path /crm*     → Target Group: crm    → ECS CRM MFE
    ├─ Path /inventory* → ...                → ECS Inventory MFE
    ├─ Path /financial* → ...               → ECS Financial MFE
    ├─ Path /sales*   → ...                  → ECS Sales MFE
    ├─ Path /admin*   → ...                  → ECS Admin MFE
    └─ (default)      → Target Group: shell  → ECS Shell
```

- **Single domain:** All traffic uses `https://app.etelios.com`; path decides which ECS service handles the request.
- **No ALB hostname in the URL bar:** Build env and runtime logic use the custom domain; server redirects use `getMicroserviceUrlForServer` with `Host` / `x-forwarded-proto` so redirects stay on `app.etelios.com`.
- **remoteEntry and cross-module links:** Resolved at runtime to `https://app.etelios.com/<module>` when the user is on the custom domain, even if env still had ALB URLs.

---

## 7. Pipeline / YAML se build — pura codebase check

Build **YAML / pipeline** se hi chal raha hai. Dono paths check kiye:

### 7.1 AWS (CodeBuild) — YAML / config

| File | Role |
|------|------|
| **buildspec.yml** | Actual build script: ECR login → `docker build` for all 7 images with `DOCKER_BUILD_ARGS` (NEXT_PUBLIC_SHELL_URL, NEXT_PUBLIC_HRMS_URL, …) → push → ECS force-new-deployment. |
| **infra/codebuild-project.yaml** | CodeBuild project: source = CodeCommit, **BuildSpec: buildspec.yml**. Env vars **Parameter Store** se aate hain: `/etelios/frontend/NEXT_PUBLIC_SHELL_URL`, `/etelios/frontend/NEXT_PUBLIC_HRMS_URL`, etc. |

**Important:**  
- **buildspec.yml** me sirf ye build-args pass hote hain: `NEXT_PUBLIC_SHELL_URL`, `NEXT_PUBLIC_CRM_URL`, `NEXT_PUBLIC_HRMS_URL`, `NEXT_PUBLIC_INVENTORY_URL`, `NEXT_PUBLIC_FINANCIAL_URL`, `NEXT_PUBLIC_SALES_URL`, `NEXT_PUBLIC_ADMIN_URL`, `NEXT_PUBLIC_API_BASE_URL`.  
- **NEXT_PUBLIC_*_MFE_URL** buildspec me **nahi** pass ho rahe; CodeBuild project me bhi Parameter Store me ye keys **nahi** hain. Shell ka `mfe-loader` in env vars ko use karta hai; agar set nahi to runtime pe empty/fallback. Redirects ke liye `NEXT_PUBLIC_HRMS_URL` etc. hi use hote hain — isliye **Parameter Store me sirf ye URL wale vars** `https://app.etelios.com` / `https://app.etelios.com/hrms` set karo.

**Kya karna hai (AWS):**  
1. **AWS Systems Manager → Parameter Store** me in parameters ko update karo (region: ap-south-1):  
   - `/etelios/frontend/NEXT_PUBLIC_SHELL_URL` = `https://app.etelios.com`  
   - `/etelios/frontend/NEXT_PUBLIC_HRMS_URL` = `https://app.etelios.com/hrms`  
   - `/etelios/frontend/NEXT_PUBLIC_CRM_URL` = `https://app.etelios.com/crm`  
   - (same: inventory, financial, sales, admin — `https://app.etelios.com/<module>`)  
2. **CodeBuild** se naya build chalao (same buildspec.yml; env Parameter Store se aayega).  
3. Deploy ke baad URL bar me **app.etelios.com** hi dikhega, ALB nahi.

**Done:** **NEXT_PUBLIC_*_MFE_URL** ab pipeline me include hain:  
- `infra/codebuild-project.yaml` me Parameter Store entries add kiye (NEXT_PUBLIC_HRMS_MFE_URL, etc.).  
- `buildspec.yml` me `DOCKER_BUILD_ARGS` me ye vars pass hote hain (shell build ke liye).  
- `packages/shell/Dockerfile.prod` me ARG/ENV for each MFE_URL add kiye.  
Parameter Store me same values as *_URL set karo (e.g. https://app.etelios.com/hrms). Ready-to-use file: `env.example.frontend-build.aws` — run: `ENV_FILE=env.example.frontend-build.aws ./scripts/aws-parameter-store-setup.sh`

### 7.2 Azure DevOps — YAML

| File | Role |
|------|------|
| **azure-pipelines.yml** | Trigger: main/develop; variable group **frontend-build-variables-prod**; matrix se 7 services parallel build → push ACR → deploy Azure Web App. |

**Important:**  
- Build-time URLs **Variable Group** se aate hain: `NEXT_PUBLIC_SHELL_URL`, `NEXT_PUBLIC_HRMS_URL`, etc. (YAML me `$(NEXT_PUBLIC_HRMS_URL)` etc.).  
- Variable group me bhi **app.etelios.com** use karna hai agar production me single domain chahiye (Azure App Service URLs ki jagah).

### 7.3 Scripts (Parameter Store / deploy)

| Script | Role |
|--------|------|
| **scripts/aws-parameter-store-setup.sh** | `env.example.frontend-build` padh ke Parameter Store me `/etelios/frontend/<KEY>` create/update karta hai. |
| **scripts/aws-deploy.sh** | Source zip → S3 → CodeBuild start. Build **buildspec.yml** follow karta hai. |
| **scripts/ecs-force-deploy-all.sh** | CodeBuild ke baad ECS services force new deployment. |

**Parameter Store set karte waqt:**  
- **Option A:** `ENV_FILE=env.example.frontend-build.aws ./scripts/aws-parameter-store-setup.sh` chalao (file me `https://app.etelios.com` / `https://app.etelios.com/hrms` etc. already hain).  
- **Option B:** `env.example.frontend-build` me AWS block use karke script chalao, **ya** Console se manually Parameter Store me values daalo.

### 7.4 Summary

- **Build YAML se hi hota hai:** AWS = **buildspec.yml** (CodeBuild), Azure = **azure-pipelines.yml**.  
- **Env vars:** AWS = **Parameter Store** (codebuild-project.yaml), Azure = **Variable Group**.  
- **URL bar fix:** Dono pipelines me build-time URLs **https://app.etelios.com** (aur `/hrms`, `/crm`, …) set karo; ALB URL mat use karo.  
- **buildspec.yml** me comment add kar diya hai ki single-domain ke liye Parameter Store me kya set karna hai.
