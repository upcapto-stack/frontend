# 🧪 Azure Deployment Test Checklist

## URL: https://etelios-frontend-appservice-eedgc2bmb7h5fzfy.centralindia-01.azurewebsites.net/tenant-admin

---

## ✅ Test Checklist

### 1. **Login & Authentication**
- [ ] Login page load ho raha hai
- [ ] Mock login kaam kar raha hai (Super Admin/Admin/HR/Manager/Employee)
- [ ] Login ke baad dashboard redirect ho raha hai

### 2. **Deduction Module - Sidebar Check**
- [ ] Login ke baad sidebar open karein
- [ ] **HR Management** section mein check karein:
  - [ ] "Deductions" link dikh raha hai (Payroll ke baad)
  - [ ] Icon: MinusCircle (minus sign in circle)
  - [ ] Click karne par `/payroll/deductions/manage` page open ho raha hai

### 3. **Deduction Module - Page Check**
- [ ] Deductions page load ho raha hai
- [ ] "Add Deduction" button dikh raha hai
- [ ] Store/Location dropdown kaam kar raha hai
- [ ] Employee selection kaam kar raha hai
- [ ] Form submit ho raha hai

### 4. **AI Chatbot - Visibility Check**
- [ ] Dashboard ke **bottom-right corner** mein chat button dikh raha hai
- [ ] Chat button pe gradient background (blue to purple) hai
- [ ] Click karne par chat window open ho raha hai
- [ ] Chat window mein:
  - [ ] Header dikh raha hai ("AI Assistant")
  - [ ] Message input field hai
  - [ ] Send button kaam kar raha hai

### 5. **AI Chatbot - Functionality Check**
- [ ] Message type karne par send ho raha hai
- [ ] API endpoint `/api/chat` call ho raha hai (Browser DevTools → Network tab check karein)
- [ ] Response aa raha hai (agar backend connected hai)

---

## 🔍 Browser DevTools Checks

### Console Errors
1. Browser DevTools open karein (F12)
2. Console tab check karein:
   - [ ] Koi import errors nahi hain
   - [ ] `@shared/components/AIChatbot` resolve ho raha hai
   - [ ] Koi module not found errors nahi hain

### Network Tab
1. Network tab open karein
2. Check karein:
   - [ ] `/api/chat` endpoint call ho raha hai (chatbot ke liye)
   - [ ] `/api/payroll/salary/deductions` endpoint call ho raha hai (deductions ke liye)
   - [ ] Koi 404 errors nahi hain

---

## 🐛 Common Issues & Solutions

### Issue 1: Deductions Link Nahi Dikha
**Possible Causes:**
- Build time pe code update nahi hua
- Sidebar component cache ho gaya

**Solution:**
- Azure App Service restart karein
- Hard refresh karein (Ctrl+Shift+R / Cmd+Shift+R)

### Issue 2: Chatbot Nahi Dikha
**Possible Causes:**
- Import path issue
- Component build nahi hua

**Solution:**
- Browser console check karein for errors
- Verify `@shared/components/AIChatbot` import resolve ho raha hai
- Check if `packages/shared/src/components/AIChatbot.tsx` exists

### Issue 3: Import Errors
**Possible Causes:**
- Webpack alias configuration issue
- Build time pe path resolve nahi hua

**Solution:**
- `next.config.js` mein `@etelios/shared` alias check karein
- Rebuild karein

---

## 📝 Test Results Template

```
Date: ___________
Tester: ___________
URL: https://etelios-frontend-appservice-eedgc2bmb7h5fzfy.centralindia-01.azurewebsites.net/tenant-admin

✅ Login: PASS / FAIL
✅ Deductions Sidebar Link: PASS / FAIL
✅ Deductions Page: PASS / FAIL
✅ Chatbot Button: PASS / FAIL
✅ Chatbot Window: PASS / FAIL
✅ Chatbot API: PASS / FAIL

Issues Found:
1. _______________________
2. _______________________

Screenshots: [Attach if any issues]
```

---

## 🚀 Quick Test Steps

1. **Open URL**: https://etelios-frontend-appservice-eedgc2bmb7h5fzfy.centralindia-01.azurewebsites.net/tenant-admin
2. **Login**: Mock login use karein (Super Admin)
3. **Check Sidebar**: HR Management → Deductions link
4. **Check Chatbot**: Bottom-right corner mein chat button
5. **Test Both**: Click karke functionality verify karein

---

## 📞 Support

Agar koi issue aaye:
1. Browser console errors screenshot lo
2. Network tab errors check karein
3. Azure App Service logs check karein

