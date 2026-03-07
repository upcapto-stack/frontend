# Parameter Store access via IAM

Frontend build ke liye `/etelios/frontend/*` parameters read/update karne ke liye IAM user ko SSM permissions chahiye.

---

## 1. Policy (already in repo)

Repo me ye policy hai: **`scripts/aws-iam-ssm-parameter-store-policy.json`**

Ye sirf `/etelios/frontend/*` parameters pe allow karta hai:
- `ssm:GetParameter`, `GetParameters`, `GetParametersByPath`
- `ssm:PutParameter` (create/update)
- `ssm:DeleteParameter`, `ssm:DescribeParameters`  
Region: `ap-south-1`, account: `383234048604`.

---

## 2. IAM user ko access dene ke tareeke

Tumhare user ka naam (jaise error me aaya): **`etelios-yuvraj`**.  
**Admin** (jiske paas IAM edit permission hai) neeche se koi ek tareeka use kare.

### Option A: Custom managed policy bana ke attach karna (recommended)

1. **AWS Console** → **IAM** → **Policies** → **Create policy**.
2. **JSON** tab pe jao → repo wali file ka content paste karo (`scripts/aws-iam-ssm-parameter-store-policy.json`).
3. **Next** → Policy name: `EteliosFrontendParameterStore` (ya koi bhi) → **Create policy**.
4. **IAM** → **Users** → **etelios-yuvraj** → **Add permissions** → **Attach policies directly** → `EteliosFrontendParameterStore` select karo → **Add permissions**.

Ab is user ko `/etelios/frontend/*` parameters read/update karne ki permission mil jayegi.

### Option B: CLI se (admin run kare)

```bash
# 1. Custom policy banao (ek baar)
aws iam create-policy \
  --policy-name EteliosFrontendParameterStore \
  --policy-document file://scripts/aws-iam-ssm-parameter-store-policy.json \
  --description "SSM Parameter Store for /etelios/frontend/*"

# Output me PolicyArn aayega, e.g. arn:aws:iam::383234048604:policy/EteliosFrontendParameterStore

# 2. User ko attach karo (replace USER_NAME and POLICY_ARN)
aws iam attach-user-policy \
  --user-name etelios-yuvraj \
  --policy-arn arn:aws:iam::383234048604:policy/EteliosFrontendParameterStore
```

### Option C: Inline policy (sirf is user ke liye)

1. **IAM** → **Users** → **etelios-yuvraj** → **Permissions** tab → **Add permissions** → **Create inline policy**.
2. **JSON** tab → `scripts/aws-iam-ssm-parameter-store-policy.json` ka content paste karo → **Review** → Name: `EteliosParameterStoreInline` → **Create policy**.

---

## 3. Verify

Jab permission mil jaye, ye chalana chahiye (apne region ke saath):

```bash
# Read
aws ssm get-parameter --name /etelios/frontend/NEXT_PUBLIC_API_BASE_URL --region ap-south-1 --query 'Parameter.Value' --output text

# Update (sahi backend URL)
aws ssm put-parameter \
  --name /etelios/frontend/NEXT_PUBLIC_API_BASE_URL \
  --value "https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com" \
  --type String --overwrite --region ap-south-1
```

---

## 4. Tumhe kya karna hai

- **Tumhare paas IAM edit permission nahi hai** to ye doc **admin / DevOps** ko bhejo. Unhe **Option A** ya **Option B** se `etelios-yuvraj` user ko policy attach karni hai.
- **Tumhare paas IAM admin hai** to khud **Option A** ya CLI (**Option B**) use karo.

Policy attach hone ke baad same AWS credentials se Parameter Store read/update kaam karega.
