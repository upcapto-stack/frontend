# Cross microservice URLs aur SSL / custom domain

Jab Shell **custom domain + HTTPS** pe chal raha ho (e.g. `https://aap.etelios.com`) lekin HRMS / dusre MFEs pe jaate hi URL **ALB** pe switch ho jata hai (e.g. `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/hrms`), to ye **build-time env** ki wajah se hota hai.

---

## Problem kya hai?

- User **aap.etelios.com** se Shell kholta hai (HTTPS + custom domain).
- HRMS pe click karte hi redirect **ALB URL** pe ho jata hai (http, raw hostname).
- SSL / custom domain dono lose ho jate hain.

**Reason:** Shell (aur MFEs) me `NEXT_PUBLIC_HRMS_URL`, `NEXT_PUBLIC_SHELL_URL` etc. **build time** me bake ho jate hain. Agar deployment me ye values **ALB URL** (http) set hain, to redirect hamesha ALB pe jayega.

---

## Fix 1: Parameter Store / build env (recommended)

Production me **custom domain + HTTPS** use karo; ALB URL env me mat do.

### AWS Parameter Store (CodeBuild use karta hai)

CodeBuild in parameters se value leta hai:

- `/etelios/frontend/NEXT_PUBLIC_SHELL_URL`
- `/etelios/frontend/NEXT_PUBLIC_HRMS_URL`
- `/etelios/frontend/NEXT_PUBLIC_CRM_URL`
- … (baaki MFEs ke liye bhi)

**Sahi value (ek hi ALB, path-based routing):**

Agar sab MFEs **same ALB** pe same domain pe chal rahe hain (e.g. shell at `/`, hrms at `/hrms`):

| Parameter | Value |
|-----------|--------|
| `NEXT_PUBLIC_SHELL_URL` | `https://aap.etelios.com` |
| `NEXT_PUBLIC_HRMS_URL` | `https://aap.etelios.com` |
| `NEXT_PUBLIC_CRM_URL` | `https://aap.etelios.com` |
| … (same for other MFEs) | `https://aap.etelios.com` |

Path shell / HRMS redirect logic khud add karta hai (e.g. `/hrms`, `/crm`). Bas **origin** sahi hona chahiye: **https** + **aap.etelios.com**.

**Galat (ye mat use karo prod me):**

- `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com`
- `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/hrms`

### Steps

1. **AWS Systems Manager** → **Parameter Store** → in parameters ko update karo:
   - Value = `https://aap.etelios.com` (bina trailing slash).
2. **CodeBuild** se frontend **dobara build** karo (Shell + jo MFEs use karte hain in URLs).
3. **Deploy** karo.

Iske baad Shell se HRMS (ya koi bhi MFE) pe jaate waqt URL **https://aap.etelios.com/hrms** jaisa rahega, ALB hostname bar nahi aayega.

---

## Fix 2: Client-side fallback (code)

Agar kabhi Parameter Store / env me galti se ALB URL reh jaye, to bhi **browser** me ek fallback hai:  
agar user **already** custom domain + HTTPS pe hai (e.g. aap.etelios.com) aur configured URL ALB (elb.amazonaws.com) hai, to redirect **current origin + path** use hota hai.  
Isse URL bar me custom domain aur HTTPS dono preserve rehte hain.

Ye logic `packages/shell/lib/microservice-urls.ts` me hai (ALB hostname + custom-domain check).

---

## Checklist

| # | Kaam | Done? |
|---|------|--------|
| 1 | ALB pe HTTPS:443 listener + ACM cert (*.etelios.com) | ☐ |
| 2 | DNS: aap.etelios.com → ALB | ☐ |
| 3 | Parameter Store: NEXT_PUBLIC_SHELL_URL = https://aap.etelios.com | ☐ |
| 4 | Parameter Store: NEXT_PUBLIC_HRMS_URL = https://aap.etelios.com (same for other MFEs) | ☐ |
| 5 | Rebuild + deploy Shell (aur MFEs jahan ye env use hota hai) | ☐ |

---

## Reference

- MFE URLs: `packages/shell/lib/microservice-urls.ts`, `packages/shell/lib/hrms-redirect.tsx`
- Build env: `env.example.frontend-build`, `infra/codebuild-project.yaml`
- HTTPS ALB: `docs/HTTPS_ALB_SETUP.md`, `docs/HTTPS_ALB_MANUAL_STEPS.md`
