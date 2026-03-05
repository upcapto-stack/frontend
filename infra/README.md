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

## Backend URL – AWS mein kaunsa URL use ho raha hai check karna

Frontend ka **backend API URL** (`NEXT_PUBLIC_API_BASE_URL`) **build time** pe set hota hai (CodeBuild env se Docker image ke andar bake hota hai). Runtime pe ECS task definition me env nahi diya gaya, isliye jo URL **last build** me tha wahi running app use karti hai.

### 0. Production me abhi kaunsa URL chal raha hai (sabse seedha)

Running frontend (Shell) ke **health endpoint** me backend URL aata hai — jo URL **is build** me bake hua tha wahi dikhega:

```bash
# Apne ALB/frontend URL pe (production):
curl -s https://YOUR-FRONTEND-ALB-URL/api/health | jq .backendBaseUrl
# ya browser: https://YOUR-FRONTEND-URL/api/health  → JSON me "backendBaseUrl" dekho
```

Agar `backendBaseUrl` "(not set)" hai to build me `NEXT_PUBLIC_API_BASE_URL` set nahi tha. Agar koi URL dikhe to wahi production me use ho raha hai.

### 1. CodeBuild project me current value (agli build me kya use hoga)

Jo URL **agli build** me use hoga, woh CodeBuild project ke environment variables me hai:

```bash
aws codebuild batch-get-projects --names etelios-frontend-build --region ap-south-1 \
  --query 'projects[0].environment.environmentVariables' --output table
```

Sirf backend URL dekhne ke liye:

```bash
aws codebuild batch-get-projects --names etelios-frontend-build --region ap-south-1 \
  --query 'projects[0].environment.environmentVariables[?name==`NEXT_PUBLIC_API_BASE_URL`].value' --output text
```

### 2. Parameter Store (agar backend URL yahan move kiya ho)

Abhi `NEXT_PUBLIC_API_BASE_URL` CodeBuild me **PLAINTEXT** hai (Parameter Store nahi). Agar aap ise SSM me shift karte ho to:

```bash
aws ssm get-parameter --name /etelios/frontend/NEXT_PUBLIC_API_BASE_URL --region ap-south-1 --query 'Parameter.Value' --output text
```

### 3. URL update karna

- **CodeBuild**: AWS Console → CodeBuild → `etelios-frontend-build` → Edit → Environment → `NEXT_PUBLIC_API_BASE_URL` change karo. Save ke baad **nayi build** chalao; nayi image me naya URL bake hoga.
- **Template se**: `infra/codebuild-project.yaml` me line ~79 pe `NEXT_PUBLIC_API_BASE_URL` ki value change karke stack update karo, phir nayi build.

**Note:** ECS task definitions (infra/ecs-frontend-stack.yaml) me `NEXT_PUBLIC_*` env vars nahi hain; sab build-time CodeBuild env se aata hai.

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
