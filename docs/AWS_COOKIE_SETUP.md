# AWS me Cookie (JWT) setup – kaha kya add karna hai

Login ke baad JWT **HttpOnly cookie** me set hota hai taaki same domain pe sab paths (Shell, HRMS, etc.) ko auth mile. AWS pe cookie sahi kaam kare iske liye ye configure karo.

---

## 1. Kaunse env vars (Cookie ke liye)

| Variable | Value | Use |
|----------|--------|-----|
| `NEXT_PUBLIC_COOKIE_DOMAIN` | `etelios.com` | Cookie domain. **Dot prefix code khud lagata hai** (e.g. `.etelios.com`). Isse `app.etelios.com` pe set cookie subdomain share ho sakti hai. Optional; na do to cookie sirf current origin pe rahegi. |
| `NEXT_PUBLIC_COOKIE_SECURE` | `true` | Production me **true** rakhna – cookie sirf HTTPS pe bheji jayegi. |
| `NEXT_PUBLIC_COOKIE_SAME_SITE` | `Lax` (optional) | `Lax` / `Strict` / `None`. Default code me `Lax` hai; change karna ho to set karo. |

---

## 2. Kaha add karna hai (AWS)

### Option A: Parameter Store (recommended – script se)

1. **Env file** me values daalo:  
   `env.example.frontend-build.aws` (ya jo file tum use karte ho) me already ye lines add kiye gaye hain:
   ```bash
   NEXT_PUBLIC_COOKIE_DOMAIN=etelios.com
   NEXT_PUBLIC_COOKIE_SECURE=true
   ```
2. **Parameter Store create/update** (repo root se):
   ```bash
   ENV_FILE=env.example.frontend-build.aws ./scripts/aws-parameter-store-setup.sh
   ```
   Ye script har line se `/etelios/frontend/<KEY>` SSM parameter bana deta hai. Cookie wale keys bhi isi se create/update ho jayenge.

### Option B: AWS Console se manually

1. **AWS Console** → **Systems Manager** → **Parameter Store** (region: e.g. `ap-south-1`).
2. **Create parameter** (ya existing edit karo):

| Parameter name | Type | Value |
|----------------|------|--------|
| `/etelios/frontend/NEXT_PUBLIC_COOKIE_DOMAIN` | String | `etelios.com` |
| `/etelios/frontend/NEXT_PUBLIC_COOKIE_SECURE` | String | `true` |

### Option C: CLI se

```bash
aws ssm put-parameter --name /etelios/frontend/NEXT_PUBLIC_COOKIE_DOMAIN --value "etelios.com" --type String --overwrite --region ap-south-1
aws ssm put-parameter --name /etelios/frontend/NEXT_PUBLIC_COOKIE_SECURE --value "true" --type String --overwrite --region ap-south-1
```

---

## 3. CodeBuild ko in parameters ka use karwana

**CodeBuild project** me ye env vars **PARAMETER_STORE** se aate hain (already add kiye gaye hain `infra/codebuild-project.yaml` me):

- `NEXT_PUBLIC_COOKIE_DOMAIN` → `/etelios/frontend/NEXT_PUBLIC_COOKIE_DOMAIN`
- `NEXT_PUBLIC_COOKIE_SECURE` → `/etelios/frontend/NEXT_PUBLIC_COOKIE_SECURE`

Matlab build time pe CodeBuild in parameters ki value use karega; image me ye values bake ho jayengi. **Parameter Store me value set karke nayi build chalao** – ECS redeploy pe nayi image me cookie config aa jayegi.

---

## 4. Code me kahan use hota hai

- **Shell login** (`packages/shell/app/api/auth/login/route.ts`):  
  `access_token` aur `refresh_token` **HttpOnly** cookie set karta hai; `NEXT_PUBLIC_COOKIE_DOMAIN` / `NEXT_PUBLIC_COOKIE_SECURE` yahi se read hote hain.
- **HRMS middleware** (`packages/hrms-mfe/middleware.ts`):  
  URL se token milne par cookie set karta hai (same options).
- **HRMS sync-token** (`packages/hrms-mfe/app/api/auth/sync-token/route.ts`):  
  Cookie set karte waqt `NEXT_PUBLIC_COOKIE_SECURE` use hota hai.

---

## 5. Checklist

- [ ] Parameter Store me `/etelios/frontend/NEXT_PUBLIC_COOKIE_DOMAIN` = `etelios.com` (bina dot)
- [ ] Parameter Store me `/etelios/frontend/NEXT_PUBLIC_COOKIE_SECURE` = `true`
- [ ] CodeBuild me ye dono **PARAMETER_STORE** se linked hain (`infra/codebuild-project.yaml`)
- [ ] Nayi build chalao, phir ECS redeploy – cookie settings build me bake ho jayengi

**Note:** Single domain (e.g. `app.etelios.com`) path-based routing pe sab MFE same origin pe hote hain, to cookie domain optional hai; lekin agar subdomain bhi use karoge to `NEXT_PUBLIC_COOKIE_DOMAIN=etelios.com` set karna best hai.
