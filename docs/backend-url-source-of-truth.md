# Backend URL – kaun sa source use hota hai, galat URL kaise aa sakta hai

## CodeBuild me "Parameter Store" dikhe + galat URL (eteliosp) kyu?

**Repo me ye galat URL kahin nahi hai.** Saare yml/json me sirf **ingressn** wala URL hai (buildspec.yml, codebuild-project.yaml, codebuild-project-input.json).

CodeBuild me **Parameter Store dikh raha hai** iska matlab: project me `NEXT_PUBLIC_API_BASE_URL` ka **type = PARAMETER_STORE** hai. Is case me CodeBuild **repo/buildspec ki value use nahi karta** — build ke waqt **AWS Parameter Store** se value fetch karta hai: parameter name `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL`.  
**Galat URL isi Parameter Store ki value hai** (kisi ne pehle AWS Console / CLI se wahan set kiya hoga). Repo me kuch change karoge to build pe koi asar nahi padega jab tak CodeBuild isi parameter se read karega.

**Fix (dono me se ek):**
1. **Parameter Store update karo (recommended):** AWS Console → Systems Manager → Parameter Store → `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL` → Edit → Value = `https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com` → Save. Phir nayi build = sahi URL.
2. **CodeBuild project se Parameter Store hatao:** CodeBuild → Edit project → Environment → `NEXT_PUBLIC_API_BASE_URL` ka type **PLAINTEXT** karo, value = `https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com`. Ab build repo/default use karegi.

---

## Short answer: tumne update nahi kiya, phir bhi galat URL kyu dikha?

Backend URL **build time** pe image ke andar fix ho jata hai. Jo bhi value **us build** ke waqt CodeBuild ko milti hai, wahi image me bake ho jati hai.

- **Tumne** sirf **deploy** kiya (ECS force deploy) = ECR se jo image pehle se thi wahi pull hui.
- **Galat URL** isliye aa raha tha kyunki **wo image kisi aur / purani build se bani thi** jab backend URL kuch aur set tha.

Matlab: update tumne nahi kiya; pehle (kisi ne ya kisi process ne) CodeBuild project ya Parameter Store me jo URL daala tha, usi se wo image bani thi. Tumne bas wahi purani image ECS pe deploy ki.

---

## URL kahaan se aata hai (priority)

1. **CodeBuild project – Environment variables (AWS Console)**  
   Agar project me `NEXT_PUBLIC_API_BASE_URL` set hai (PLAINTEXT ya PARAMETER_STORE), to build ke waqt **yahi** use hota hai.

2. **Parameter Store**  
   Agar CodeBuild me `NEXT_PUBLIC_API_BASE_URL` ka type **PARAMETER_STORE** hai (value = `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL`), to build ke waqt **Parameter Store ki value** use hoti hai.

3. **buildspec.yml default**  
   `export NEXT_PUBLIC_API_BASE_URL="${NEXT_PUBLIC_API_BASE_URL:-http://k8s-ingressn-...}"`  
   Ye tab use hota hai jab CodeBuild env me koi value na ho (empty).

---

## Repo me kya set hai

- **buildspec.yml:** default = `https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com`
- **infra/codebuild-project.yaml:** PLAINTEXT = same (http) URL
- **scripts/codebuild-project-input.json:** PLAINTEXT = same (http) URL

Yani **repo me to sahi host (ingressn) hi hai.**  
Phir bhi running app me **k8s-eteliosp-eteliosi** (dusra ALB) isliye dikh sakta hai kyunki:

1. **AWS me CodeBuild project** kabhi **Console se edit** hua tha aur wahan `NEXT_PUBLIC_API_BASE_URL` = eteliosp URL set kar diya gaya tha, **ya**
2. **Parameter Store** me `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL` = eteliosp URL set tha aur project me is var ko PARAMETER_STORE se read kiya ja raha tha, **ya**
3. **ECR ki image** kisi **purani build** ki thi jab project/parameter me wo galat URL tha.

---

## Ab sahi URL kaise use karein

1. **Parameter Store** (recommended):  
   `/etelios/frontend/NEXT_PUBLIC_API_BASE_URL` = `https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com`  
   Aur CodeBuild project me is var ka type **PARAMETER_STORE** ho (value = parameter name).  
   Phir **nayi build** chalao → nayi image me sahi URL bake hoga.

2. **CodeBuild project (Console):**  
   `NEXT_PUBLIC_API_BASE_URL` = `https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com` (PLAINTEXT).  
   Phir **nayi build** chalao.

3. **ECS:**  
   Build complete hone ke baad `./scripts/ecs-force-deploy-all.sh` chalao.  
   Phir `./scripts/check-frontend-backend-url.sh` se verify karo.

---

## Summary

| Question | Answer |
|----------|--------|
| Maine update nahi kiya, to URL kaise change hua? | Tumne update nahi kiya. Jo image run ho rahi thi wo **purani build** ki thi jab backend URL kisi aur source (CodeBuild env / Parameter Store) se set tha. |
| Source of truth? | Build time pe: CodeBuild env (Console) > Parameter Store (agar var PARAMETER_STORE type hai) > buildspec default. |
| Repo me galat URL hai? | Nahi – repo me to sahi host (ingressn) hi hai. AWS me project/parameter kabhi alag set ho chuka hoga. |
