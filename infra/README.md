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

### 1. CodeBuild project me current value (build-time URL)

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
