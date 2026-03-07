# AWS pe deploy – short steps

## Option 1: Pipeline – git push se build + deploy (recommended)

**Ek baar setup** ke baad sirf `git push aws main` karo; build aur ECS deploy apne aap chalenge.

### One-time setup

1. **CodeCommit repo**  
   AWS me repo `etelios-frontend` hona chahiye (same account, region `ap-south-1`). Agar nahi hai to Console se create karo: **CodeCommit** → Create repository → `etelios-frontend`.

2. **CodeBuild project** CodeCommit se connect karo (already in `infra/codebuild-project.yaml`):
   - Source: **CodeCommit** – repo `etelios-frontend`
   - Stack update: `infra/codebuild-project.yaml` deploy karo (Source = CodeCommit wala version).

3. **CodeBuild role ko ECS permission do**  
   Build ke baad ECS force deploy chale, iske liye CodeBuild service role par ye policy attach karo (inline ya managed policy):
   - File: `infra/codebuild-ecs-deploy-policy.json`  
   - Role: `codebuild-etelios-frontend-service-role`  
   Console: IAM → Roles → us role → Add permissions → Create inline policy → JSON → paste.

4. **Webhook (optional but recommended)**  
   Push par auto build: CodeBuild → **etelios-frontend-build** → Edit → **Webhook** → "Build when a push is made to the repository" enable karo. Branch: `main` (ya jo default branch ho).

5. **Local git remote**  
   Apne machine pe CodeCommit ko remote add karo (HTTPS ya SSH, credentials CodeCommit ke hisaab se):
   ```bash
   git remote add aws https://git-codecommit.ap-south-1.amazonaws.com/v1/repos/etelios-frontend
   # ya SSH: git remote add aws ssh://git@git-codecommit.ap-south-1.amazonaws.com/v1/repos/etelios-frontend
   ```

### Har deploy ke liye

```bash
git add -A
git commit -m "your message"
git push aws main
```

- Webhook on hai to **CodeBuild khud trigger** hoga, 7 images build + ECR push, phir **buildspec** ke `post_build` me **ECS force deploy** chalega.  
- Webhook off hai to push ke baad Console me CodeBuild → **Start build** chala lo.

---

## Option 2: Script se (zip → S3 → CodeBuild → optional ECS)

Jab repo push nahi karna ho (e.g. local-only test), zip upload karke build:

```bash
# Build only
./scripts/aws-deploy.sh

# Build + ECS force deploy
./scripts/aws-deploy.sh --deploy
```

**Zaroori:** AWS CLI, S3 upload + CodeBuild start permission, bucket `etelios-codebuild-source-383234048604`.

---

## Option 3: Sirf ECS force deploy

Agar build pehle se ho chuka hai aur ECR me nayi images hain:

```bash
./scripts/ecs-force-deploy-all.sh
```

---

## Env / Parameter Store

CodeBuild ko **NEXT_PUBLIC_*** build time pe chahiye (Parameter Store ya project env vars).  
`NEXT_PUBLIC_API_BASE_URL` = backend API (e.g. K8s ALB).  
Ref: `infra/codebuild-project.yaml`, `buildspec.yml`.
