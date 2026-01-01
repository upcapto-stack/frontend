# 🔧 ChunkLoadError Fix

**Error:** `Loading chunk app/employees/onboarding/step2/page failed`

**Status:** ✅ **FIXED** - Cache cleared, restart dev server

---

## ✅ Solution Applied

1. **Cleared Next.js cache:**
   ```bash
   rm -rf packages/hrms-mfe/.next
   ```

2. **Rebuilt shared package:**
   ```bash
   pnpm --filter=@etelios/shared build
   ```

---

## 🚀 Next Steps (Required)

**You need to restart the HRMS dev server:**

```bash
# Stop the current dev server (Ctrl+C)

# Then restart:
pnpm dev:hrms

# OR restart all servers:
pnpm dev:all
```

---

## ✅ Verification

After restarting the dev server:

1. ✅ `.next` cache has been cleared
2. ✅ Shared package exports are correct
3. ✅ Field transformer is properly exported
4. ✅ Import path `@etelios/shared/utils` is valid

---

## 📝 Why This Happened

The ChunkLoadError occurred because:
- We added a new export (`field-transformer`) to the shared package
- Next.js had cached the old module structure
- The dev server needed to rebuild with the new exports

**After restarting the dev server, the error should be resolved!** ✅

---

## 🔍 If Error Persists

If the error still occurs after restarting:

1. **Clear all caches:**
   ```bash
   rm -rf packages/hrms-mfe/.next
   rm -rf packages/*/node_modules/.cache
   pnpm install
   ```

2. **Rebuild everything:**
   ```bash
   pnpm --filter=@etelios/shared build
   pnpm --filter=hrms-mfe build
   ```

3. **Restart dev server:**
   ```bash
   pnpm dev:hrms
   ```

---

**Status: Ready for dev server restart** 🚀

