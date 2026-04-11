# Etelios frontend – AWS infra (Phase 2.5)

## ECS cluster only (minimal permission)

From repo root:

```bash
./scripts/aws-ecs-cluster-create.sh
```

Creates ECS cluster `etelios-frontend` in `ap-south-1`. Needs `ecs:CreateCluster`, `ecs:DescribeClusters`.

---

## Full stack (cluster + ALB + 7 services)

`ecs-frontend-stack.yaml` creates: task execution role, ALB, 7 target groups, **7 task definitions + 7 services** (shell, crm, hrms, inventory, financial, sales, admin). Uses existing cluster when `UseExistingCluster=true`.

**Permissions:** User needs ECS, ELB, EC2 (security groups), CloudWatch Logs, IAM (task role). Use `scripts/aws-iam-ecs-fullstack-policy.json` (attach as managed policy `EteliosECSFullStack`).

**Run (with permissions above):**

```bash
cd /path/to/hrms-frontend
# Params file has VpcId, SubnetIds, UseExistingCluster=true, ExistingClusterName=etelios-frontend
aws cloudformation create-stack --stack-name etelios-frontend \
  --template-body file://infra/ecs-frontend-stack.yaml \
  --parameters file://infra/ecs-stack-params.json \
  --capabilities CAPABILITY_NAMED_IAM --region ap-south-1
```

After stack create: **Outputs** tab me `AlbDnsName` milega. ECR images already set in template (latest). Update Parameter Store URLs and redeploy if needed.

---

## HTTPS listener (443) – SSL certificate (BigRock → ACM → ALB)

Stack me by default sirf **HTTP:80** listener hai. **HTTPS:443** add karna ho to Console se add karo aur **ACM certificate** attach karo.

### 1. Certificate ACM me import karo (ap-south-1)

ALB **ap-south-1** me hai, isliye certificate bhi **ap-south-1** me import karna zaroori hai:

```bash
# BigRock se reissue ke baad certificate.pem + chain.pem scripts/ssl/ me rakho, phir:
./scripts/import-cert-to-aws.sh --region ap-south-1
```

### 2. ALB pe HTTPS listener add karo (Console)

1. **EC2** → **Load balancing** → **Load Balancers** → **etelios-frontend-alb** (region: **ap-south-1**).
2. **Listeners** tab → **Add listener**.
3. **Listener** section:
   - **Protocol:** HTTPS  
   - **Port:** 443  
   - **Default SSL certificate:** **From ACM** select karo → dropdown me apna **\*.etelios.com** wala certificate choose karo (jo abhi import kiya).
4. **Default action:**
   - **Pre-routing action:** No pre-routing action  
   - **Routing action:** Forward to target groups  
   - **Target group:** **etelios-shell-tg**  
   - **Protocol (to target group):** HTTP  
   - **Weight:** 1 (100%)
5. **Add listener** save karo.

Ab HTTPS:443 pe traffic ALB terminate karega aur `etelios-shell-tg` ko HTTP forward karega (codebase ke hisaab se shell port 3000, HTTP).

---

## Backend URL – AWS mein kaunsa URL use ho raha hai check karna

Frontend ka **backend API URL** (`NEXT_PUBLIC_API_BASE_URL`) **build time** pe set hota hai (CodeBuild env se Docker image ke andar bake hota hai). Runtime pe ECS task definition me env nahi diya gaya, isliye jo URL **last build** me tha wahi running app use karti hai.

### 0. Production me abhi kaunsa URL chal raha hai (deployment ke baad test)

**Script (recommended):** Repo root se chalao — ALB CloudFormation se nikalta hai, `/api/health` hit hota hai, `backendBaseUrl` + Parameter Store value print hoti hai:

```bash
./scripts/check-frontend-backend-url.sh
```

**Manual:** Running frontend (Shell) ke **health endpoint** me backend URL aata hai — jo URL **is build** me bake hua tha wahi dikhega:

```bash
# Apne ALB/frontend URL pe (production):
curl -s https://YOUR-FRONTEND-ALB-URL/api/health | jq .backendBaseUrl
# ya browser: https://YOUR-FRONTEND-URL/api/health  → JSON me "backendBaseUrl" dekho
```

Agar `backendBaseUrl` "(not set)" hai to build me `NEXT_PUBLIC_API_BASE_URL` set nahi tha. Agar koi URL dikhe to wahi production me use ho raha hai. Purane image me health response me `backendBaseUrl` field nahi hota — nayi build + deploy ke baad script se verify karo.

### 1. Backend URL kahan set hai (source of truth)

**NEXT_PUBLIC_API_BASE_URL** CodeBuild me **PARAMETER_STORE** se aata hai — parameter name:

**`/etelios/frontend/NEXT_PUBLIC_API_BASE_URL`**

Har build me CodeBuild isi SSM parameter ki value use karta hai. Isi ko update karo to **agli build** me naya backend URL bake hoga.

### 2. AWS Console me khol ke dekhna / update karna (Parameter Store)

1. **AWS Console** → **Systems Manager** (search me "Systems Manager").
2. Left sidebar → **Parameter Store** → **Parameters**.
3. List me **`/etelios/frontend/NEXT_PUBLIC_API_BASE_URL`** dhoondo — **Value** column me jo URL hai wahi **next build** me use hoga (aur abhi production me bhi yahi chal raha hoga, agar last build ke baad change nahi kiya).
4. URL **change** karna ho to parameter pe click → **Edit** → **Value** me naya backend URL daalo → Save.

Direct link (ap-south-1):  
[https://ap-south-1.console.aws.amazon.com/systems-manager/parameters?region=ap-south-1](https://ap-south-1.console.aws.amazon.com/systems-manager/parameters?region=ap-south-1) — phir `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL` search karo.

### 3. CLI se backend URL dekhna

```bash
aws ssm get-parameter --name /etelios/frontend/NEXT_PUBLIC_API_BASE_URL --region ap-south-1 --query 'Parameter.Value' --output text
```

### 4. CodeBuild env (sirf confirm ke liye)

CodeBuild project me `NEXT_PUBLIC_API_BASE_URL` ka **type** = **PARAMETER_STORE**, **value** = `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL`. Matlab build time pe actual URL SSM se fetch hota hai; CodeBuild edit me sirf parameter name dikhega, actual URL Parameter Store me hai.

### 5. URL update karna

- **Parameter Store** (recommended): AWS Console → Systems Manager → Parameter Store → `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL` → Edit → Value me naya backend URL daalo → Save. Phir **nayi CodeBuild** chalao; nayi image me naya URL bake hoga. ECS pe phir `./scripts/ecs-force-deploy-all.sh` se redeploy karo.
- **CLI**: `aws ssm put-parameter --name /etelios/frontend/NEXT_PUBLIC_API_BASE_URL --value "https://your-backend-url" --type String --overwrite --region ap-south-1`

**Note:** ECS task definitions me `NEXT_PUBLIC_*` env vars nahi hain; sab build-time me CodeBuild SSM se `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL` read karke bake karta hai.

---

## 503 – Backend unavailable (/api/auth/login ya koi API 503 de raha hai)

Frontend **Shell** sab API calls (login, attendance, etc.) **backend** ko proxy karta hai. Jo URL **build time** pe `NEXT_PUBLIC_API_BASE_URL` me bake hota hai, usi pe `fetch()` hota hai. Agar woh call fail hoti hai to frontend **503 (Service Unavailable)** return karta hai.

### Possible causes

| Cause | Kya check karein |
|-------|-------------------|
| **1. Backend URL galat / purana** | CodeBuild/Parameter Store me jo URL hai wo sahi hai? Backend ab kisi aur URL pe ho to naya URL set karke **nayi build** + ECS redeploy. |
| **2. Backend service down** | K8s/backend pods running? Ingress/ALB healthy? Backend URL ko browser/curl se open karke dekho: `curl -s -o /dev/null -w "%{http_code}" http://<BACKEND_URL>/api/health` (ya auth wala path). |
| **3. ECS → Backend reach nahi ho pa raha** | ECS tasks aur backend same VPC me hon ya security group / NACL ECS se backend tak traffic allow kare. Private IP / internal hostname ho to ECS ko us network se reach hona chahiye. |
| **4. Backend 503 de raha hai** | Backend overload, crash, ya unhealthy; backend logs / K8s events check karo. |
| **5. Timeout / DNS** | Backend hostname ECS se resolve ho raha hai? Connection timeout to nahi (login route 30s timeout use karta hai)? |

### Debug steps

1. **Confirm baked URL**  
   Running image me kaunsa URL use ho raha hai ye build env se pata chalega (CodeBuild env vars ya Parameter Store). Naya URL dene ke baad **nayi build** zaroor chalao, tabhi naya URL image me aata hai.

2. **Backend reachability from ECS**  
   ECS Exec se kisi task me ghus kar backend URL curl se test karo (same network perspective):
   ```bash
   aws ecs execute-command --cluster etelios-frontend --task <TASK_ID> --container shell --command "wget -q -O- --timeout=5 http://<BACKEND_HOST>/api/health || echo FAIL" --interactive --region ap-south-1
   ```
   Replace `<BACKEND_HOST>` with the host from `NEXT_PUBLIC_API_BASE_URL` (e.g. `k8s-ingressn-...elb.amazonaws.com`).

3. **CloudWatch logs**  
   Shell service ke logs me login attempt pe `🔍 Trying to login user at backend endpoint:` aur `Backend response status:` dikhenge. Connection error ya backend ka status code wahi se confirm ho sakta hai.

4. **URL revert / fix**  
   Agar backend URL change karke 503 aaya hai to:
   - CodeBuild project me `NEXT_PUBLIC_API_BASE_URL` ko sahi (working) backend URL pe set karo (Console ya Parameter Store).
   - **Nayi build** chalao, phir `./scripts/ecs-force-deploy-all.sh` se ECS redeploy karo taaki nayi image run ho.

---

## CodeBuild — ek push par ek build

Push se EventBridge rule already `etelios-frontend-build` start karti hai. **Push ke baad manual `aws codebuild start-build` mat chalao** — warna do parallel builds dikhengi. Detail: [CODEBUILD_TRIGGERS.md](./CODEBUILD_TRIGGERS.md).
