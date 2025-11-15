# 🔴 CRITICAL: Pipeline Build Arguments Ignored

## 🚨 EXACT ISSUE FOUND

**Pipeline Logs Line 12:**
```
##[warning]The arguments input is not supported when the command is buildAndPush. Ignoring the input.
```

**Problem:** 
- Pipeline mein `command: buildAndPush` use ho raha hai
- `arguments` input `buildAndPush` command ke saath **support nahi hota**
- Result: **Sab build arguments ignore ho rahe hain!**

---

## 📋 CURRENT PIPELINE CONFIGURATION

**File:** `azure-pipelines.yml`

**Lines 86-101:**
```yaml
- task: Docker@2
  displayName: Build and push $(serviceName) image
  inputs:
    command: buildAndPush  # ❌ PROBLEM: Arguments not supported with this command
    repository: $(imageRepository)
    dockerfile: '$(Build.SourcesDirectory)/$(servicePath)/Dockerfile.prod'
    containerRegistry: $(dockerRegistryServiceConnection)
    buildContext: '$(Build.SourcesDirectory)'
    arguments: |  # ❌ IGNORED - Not supported with buildAndPush
      --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
      --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)
      --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)
      # ... etc
```

---

## 🔧 SOLUTION

### Option 1: Use Separate Build and Push Steps (RECOMMENDED)

Replace single `buildAndPush` step with two separate steps:

```yaml
- task: Docker@2
  displayName: Build $(serviceName) image
  inputs:
    command: build  # ✅ Use 'build' instead of 'buildAndPush'
    repository: $(imageRepository)
    dockerfile: '$(Build.SourcesDirectory)/$(servicePath)/Dockerfile.prod'
    containerRegistry: $(dockerRegistryServiceConnection)
    buildContext: '$(Build.SourcesDirectory)'
    arguments: |  # ✅ Now arguments will work!
      --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
      --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)
      --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)
      --build-arg NEXT_PUBLIC_INVENTORY_URL=$(NEXT_PUBLIC_INVENTORY_URL)
      --build-arg NEXT_PUBLIC_FINANCIAL_URL=$(NEXT_PUBLIC_FINANCIAL_URL)
      --build-arg NEXT_PUBLIC_SALES_URL=$(NEXT_PUBLIC_SALES_URL)
      --build-arg NEXT_PUBLIC_ADMIN_URL=$(NEXT_PUBLIC_ADMIN_URL)
    tags: |
      $(tag)
      latest
      v$(Build.BuildId)

- task: Docker@2
  displayName: Push $(serviceName) image
  inputs:
    command: push  # ✅ Separate push step
    repository: $(imageRepository)
    containerRegistry: $(dockerRegistryServiceConnection)
    tags: |
      $(tag)
      latest
      v$(Build.BuildId)
```

---

### Option 2: Use Docker Command Directly

```yaml
- task: Docker@2
  displayName: Build and push $(serviceName) image
  inputs:
    command: custom  # ✅ Use 'custom' command
    customCommand: |
      build --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL) \
            --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL) \
            --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL) \
            --build-arg NEXT_PUBLIC_INVENTORY_URL=$(NEXT_PUBLIC_INVENTORY_URL) \
            --build-arg NEXT_PUBLIC_FINANCIAL_URL=$(NEXT_PUBLIC_FINANCIAL_URL) \
            --build-arg NEXT_PUBLIC_SALES_URL=$(NEXT_PUBLIC_SALES_URL) \
            --build-arg NEXT_PUBLIC_ADMIN_URL=$(NEXT_PUBLIC_ADMIN_URL) \
            -f $(Build.SourcesDirectory)/$(servicePath)/Dockerfile.prod \
            -t $(containerRegistry)/$(imageRepository):$(tag) \
            -t $(containerRegistry)/$(imageRepository):latest \
            -t $(containerRegistry)/$(imageRepository):v$(Build.BuildId) \
            $(Build.SourcesDirectory) && \
      push $(containerRegistry)/$(imageRepository):$(tag) && \
      push $(containerRegistry)/$(imageRepository):latest && \
      push $(containerRegistry)/$(imageRepository):v$(Build.BuildId)
    containerRegistry: $(dockerRegistryServiceConnection)
```

**Note:** Option 2 is more complex. Option 1 is recommended.

---

## 📊 WHY THIS HAPPENS

### Azure DevOps Docker@2 Task Behavior:

1. **`command: buildAndPush`** → Single command jo build + push karta hai
   - **Limitation:** `arguments` input support nahi karta
   - **Reason:** Internal implementation mein arguments handle nahi karta

2. **`command: build`** → Separate build command
   - **Support:** `arguments` input fully supported
   - **Then:** Separate `push` step required

3. **`command: custom`** → Custom Docker commands
   - **Support:** Full control, but more complex

---

## ✅ VERIFICATION AFTER FIX

### Check Build Logs:

After fix, build logs mein ye dikhna chahiye:

```
##[command]docker build --build-arg NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net ...
```

Agar arguments pass ho rahe hain, to logs mein dikhenge.

### Check Docker Build Output:

```
Step 35/36 : RUN pnpm run build
...
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
```

---

## 🎯 SUMMARY

**Root Cause:**
- `command: buildAndPush` use ho raha hai
- `arguments` input is command ke saath support nahi hota
- Azure DevOps warning de raha hai: "Ignoring the input"
- Result: Build arguments pass nahi ho rahe
- Next.js bundle mein `undefined` embed ho raha hai
- Code mein localhost fallback use ho raha hai

**Solution:**
- `command: build` use karo (separate push step ke saath)
- Ya `command: custom` use karo
- Build arguments ab properly pass honge

**Action Required:**
1. Pipeline file update karo
2. Pipeline re-run karo
3. Build logs verify karo
4. Production mein test karo

---

**Report End**



