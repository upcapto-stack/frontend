# 🧪 TESTING GUIDE - Micro Frontend Architecture

## Testing Your Micro Frontends

---

## ✅ **Testing Checklist**

### **Phase 1: Individual Micro Frontend Testing**

Test each micro frontend independently to ensure they work in isolation.

#### 1. Test Shell Application (Port 3000)
```bash
pnpm dev:shell

# Or
cd packages/shell
pnpm dev
```

**Expected Result:**
- Shell starts on http://localhost:3000
- You should see a Next.js page
- No errors in console

#### 2. Test CRM Micro Frontend (Port 3001)
```bash
pnpm dev:crm

# Or
cd packages/crm-mfe
pnpm dev
```

**Expected Result:**
- CRM starts on http://localhost:3001
- You should see a Next.js page
- No errors in console

#### 3. Test HRMS Micro Frontend (Port 3002)
```bash
pnpm dev:hrms

# Or
cd packages/hrms-mfe
pnpm dev
```

**Expected Result:**
- HRMS starts on http://localhost:3002
- You should see a Next.js page
- No errors in console

#### 4. Test Other Micro Frontends
```bash
# Inventory (Port 3003)
pnpm dev:inventory

# Financial (Port 3004)
pnpm dev:financial

# Sales (Port 3005)
pnpm dev:sales

# Admin (Port 3006)
pnpm dev:admin
```

---

### **Phase 2: Integration Testing**

Test all micro frontends running together.

#### Start All Micro Frontends
```bash
pnpm dev
```

**Expected Result:**
- All 7 applications start successfully
- Shell runs on Port 3000
- 6 Micro frontends run on Ports 3001-3006
- No port conflicts
- All applications accessible in browser

#### Browser Testing
Open these URLs in your browser:

| Application | URL | Expected |
|------------|-----|----------|
| Shell | http://localhost:3000 | Loads successfully |
| CRM | http://localhost:3001 | Loads successfully |
| HRMS | http://localhost:3002 | Loads successfully |
| Inventory | http://localhost:3003 | Loads successfully |
| Financial | http://localhost:3004 | Loads successfully |
| Sales | http://localhost:3005 | Loads successfully |
| Admin | http://localhost:3006 | Loads successfully |

---

### **Phase 3: Module Federation Testing**

Test that the Shell can load remote micro frontends.

#### Prerequisites
- All micro frontends must be running
- Module Federation configuration must be correct

#### Test Steps

1. **Start all applications:**
```bash
pnpm dev
```

2. **Open Shell in browser:**
```
http://localhost:3000
```

3. **Check Browser Console:**
- Look for Module Federation logs
- Check for any loading errors
- Verify remote entries are accessible

4. **Test Remote Loading:**
The Shell should be able to dynamically import components from:
- `crm@http://localhost:3001/_next/static/chunks/remoteEntry.js`
- `hrms@http://localhost:3002/_next/static/chunks/remoteEntry.js`
- And other micro frontends...

---

### **Phase 4: Build Testing**

Test production builds.

#### Build All Packages
```bash
pnpm build
```

**Expected Result:**
- All packages build successfully
- No TypeScript errors
- No build failures
- .next folders created in each package

#### Build Individual Package
```bash
# Build shell
pnpm build:shell

# Build specific micro frontend
turbo run build --filter=crm-mfe
```

---

### **Phase 5: Production Testing**

Test production mode locally.

#### Start Production Servers
```bash
# After building
pnpm start
```

**Expected Result:**
- All applications start in production mode
- Performance optimizations applied
- All features work correctly

---

## 🐛 **Common Issues & Solutions**

### Issue 1: Port Already in Use
```bash
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9

# Or change port in package.json
```

### Issue 2: Module Not Found
```bash
Error: Cannot find module '@etelios/shared'
```

**Solution:**
```bash
# Reinstall dependencies
pnpm install

# Or rebuild workspace
pnpm clean
pnpm install
```

### Issue 3: Module Federation Error
```bash
Error: Module federation remote failed to load
```

**Solution:**
1. Ensure all micro frontends are running
2. Check next.config.js configurations
3. Verify remote entry points are accessible
4. Check browser console for detailed errors

### Issue 4: Build Failures
```bash
Error: Build failed with errors
```

**Solution:**
```bash
# Clean and rebuild
turbo run clean
rm -rf .turbo
pnpm build
```

---

## ✅ **Testing Verification**

### Checklist for Complete Testing

#### Individual Testing
- [ ] Shell application starts on Port 3000
- [ ] CRM starts on Port 3001
- [ ] HRMS starts on Port 3002
- [ ] Inventory starts on Port 3003
- [ ] Financial starts on Port 3004
- [ ] Sales starts on Port 3005
- [ ] Admin starts on Port 3006

#### Integration Testing
- [ ] All applications start simultaneously
- [ ] No port conflicts
- [ ] All URLs accessible in browser
- [ ] No console errors

#### Module Federation Testing
- [ ] Shell can access remote modules
- [ ] Remote entry points are accessible
- [ ] Dynamic imports work correctly
- [ ] No federation errors in console

#### Build Testing
- [ ] All packages build successfully
- [ ] No TypeScript errors
- [ ] No build failures
- [ ] Production bundles created

#### Production Testing
- [ ] Production mode works
- [ ] All features functional
- [ ] Performance is acceptable
- [ ] No runtime errors

---

## 📊 **Performance Testing**

### Load Time Testing
```bash
# Check build performance
turbo run build --summarize
```

### Bundle Size Analysis
```bash
cd packages/shell
ANALYZE=true pnpm build
```

---

## 🎯 **What Success Looks Like**

### ✅ **Successful Setup Indicators:**

1. **All applications start without errors**
2. **All ports are accessible (3000-3006)**
3. **Module Federation loads remotes correctly**
4. **Build completes successfully**
5. **Production mode works**
6. **No console errors**
7. **All features accessible**

---

## 📝 **Test Report Template**

```
# Micro Frontend Test Report

Date: [Date]
Tested By: [Your Name]

## Individual Testing
- [ ] Shell (3000): PASS/FAIL
- [ ] CRM (3001): PASS/FAIL
- [ ] HRMS (3002): PASS/FAIL
- [ ] Inventory (3003): PASS/FAIL
- [ ] Financial (3004): PASS/FAIL
- [ ] Sales (3005): PASS/FAIL
- [ ] Admin (3006): PASS/FAIL

## Integration Testing
- [ ] All start together: PASS/FAIL
- [ ] No port conflicts: PASS/FAIL
- [ ] All URLs accessible: PASS/FAIL

## Module Federation
- [ ] Remote loading works: PASS/FAIL
- [ ] No federation errors: PASS/FAIL

## Build Testing
- [ ] Build successful: PASS/FAIL
- [ ] No errors: PASS/FAIL

## Production Testing
- [ ] Production mode works: PASS/FAIL
- [ ] All features work: PASS/FAIL

## Issues Found:
[List any issues]

## Notes:
[Additional observations]
```

---

## 🚀 **Next Steps After Testing**

Once all tests pass:

1. **Document any issues** found during testing
2. **Fix any errors** or warnings
3. **Optimize performance** if needed
4. **Set up CI/CD** pipeline
5. **Deploy to staging** environment
6. **Final testing** in staging
7. **Deploy to production**

---

## 📞 **Need Help?**

If tests fail:
- Check `ACTION_PLAN.md` for troubleshooting
- Review Module Federation configuration
- Verify all dependencies are installed
- Check browser console for detailed errors
- Review terminal output for error messages

---

**Happy Testing! 🧪**

