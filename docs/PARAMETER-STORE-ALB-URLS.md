# Parameter Store me ALB URLs kahan add karne hain

Ab deployment complete hai, ALB URL ye hai:

**ALB base URL:** `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com`

---

## Kahan change karna hai

**AWS Console** → **Systems Manager** → **Parameter Store** (region: **ap-south-1**)

Wahan pehle se parameters `/etelios/frontend/...` ke naam se honge. In **7 parameters** ki **value** ye set karo:

| Parameter Store name (full path) | Value (yahi paste karo) |
|----------------------------------|-------------------------|
| `/etelios/frontend/NEXT_PUBLIC_SHELL_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com` |
| `/etelios/frontend/NEXT_PUBLIC_CRM_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/crm` |
| `/etelios/frontend/NEXT_PUBLIC_HRMS_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/hrms` |
| `/etelios/frontend/NEXT_PUBLIC_INVENTORY_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/inventory` |
| `/etelios/frontend/NEXT_PUBLIC_FINANCIAL_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/financial` |
| `/etelios/frontend/NEXT_PUBLIC_SALES_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/sales` |
| `/etelios/frontend/NEXT_PUBLIC_ADMIN_URL` | `http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/admin` |

**NEXT_PUBLIC_API_BASE_URL** aur **NEXT_PUBLIC_WS_URL** = backend API / WebSocket URLs (jo tumhare backend team ya .env.local me hain) — wahi daalo, ALB wala nahi.

- **Dashboard stats (Total Employee, Stores, etc.)** HRMS dashboard pe tabhi aate hain jab **NEXT_PUBLIC_API_BASE_URL** Parameter Store me set ho. CodeBuild is value ko build time me use karta hai; agar missing/empty ho to production pe stats 0 dikhenge. Value = backend API base (e.g. k8s HR ALB: `http://k8s-eteliosp-eteliosi-...ap-south-1.elb.amazonaws.com`), **aur ye URL ECS tasks se reachable hona chahiye** (same VPC / security group).
- Optional: ECS task definition me **API_BASE_URL** (runtime env) add karo to backend URL rebuild ke bina change ho sake.

---

## Step-by-step (Console me)

1. Browser me jao: **AWS Console** → search me "Parameter Store" likho → **Systems Manager** → left side **Parameter Store**.
2. Region top-right me **ap-south-1** choose karo.
3. List me `/etelios/frontend/NEXT_PUBLIC_SHELL_URL` dikhega → us par **click** karo.
4. **Edit** button dabao → **Value** me upar wali table se value copy-paste karo → **Save**.
5. Baaki 6 bhi same tarah: parameter open karo → Edit → value paste → Save.

---

## Isse kya hoga

Ye values **build time** me CodeBuild use karta hai (NEXT_PUBLIC_* env). Abhi jo ECS pe containers chal rahe hain unme purani/placeholder values bake hain. **Jab next time CodeBuild run karoge** (naya build), tab in nayi URLs ke saath image banegi. Phir ECS service update karke nayi image deploy karni hogi, tab app in ALB URLs ko use karega.

**Important:** MFE URLs **path ke saath** honi chahiye (e.g. `.../hrms`, `.../crm`). Isse har MFE ka `basePath`/`assetPrefix` build time pe set hota hai, aur `/_next/static/...` ki jagah `/hrms/_next/static/...` load hoti hai — isse ALB sahi MFE container ko request bhejta hai aur "MIME type text/plain" / 404 errors nahi aate.

Agar turant bina naya build kiye **sirf test** karna ho to browser me direct ALB URL kholo:  
`http://etelios-frontend-alb-557163772.ap-south-1.elb.amazonaws.com/` — Shell open hona chahiye.
