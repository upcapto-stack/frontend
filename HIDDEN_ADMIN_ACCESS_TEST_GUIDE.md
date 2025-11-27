# 🔐 Hidden Admin Access Feature - Test Guide

## ✅ Feature Overview

Hidden admin access feature जो किसी भी page से Super Admin Dashboard तक quick access देता है।

## 🧪 Testing Steps

### Prerequisites
1. Server running होना चाहिए:
   ```bash
   pnpm dev:shell
   # या
   pnpm dev:all
   ```

2. Browser में open करें: `http://localhost:3000`

### Test Case 1: Desktop - Spacebar Hold

1. **किसी भी page पर जाएं** (e.g., `/dashboard`, `/auth/login`, etc.)
2. **Spacebar को 5 सेकंड तक hold करें**
   - Top-right corner में progress bar दिखना चाहिए
   - Progress bar 0% से 100% तक जाना चाहिए
   - Timer "0s" से "5s" तक count करना चाहिए
3. **5 सेकंड पूरे होने पर:**
   - Passkey dialog automatically खुलना चाहिए
   - Dialog में "🔐 Admin Access" title दिखना चाहिए
4. **Passkey enter करें:**
   - Type: `kadarkhan@`
   - Click "Access" button
5. **Expected Result:**
   - Admin MFE के Super Admin Dashboard पर redirect होना चाहिए
   - URL: `http://localhost:3006/super-admin` (development में)

### Test Case 2: Wrong Passkey

1. Spacebar hold करें (5 seconds)
2. Dialog में wrong passkey enter करें (e.g., `wrong@passkey`)
3. Click "Access"
4. **Expected Result:**
   - Error message: "Invalid passkey. Please try again."
   - Input field clear होना चाहिए
   - Dialog बंद नहीं होना चाहिए

### Test Case 3: Cancel Dialog

1. Spacebar hold करें (5 seconds)
2. Dialog open होने पर "Cancel" button click करें
3. **Expected Result:**
   - Dialog बंद होना चाहिए
   - Page पर कोई change नहीं होना चाहिए

### Test Case 4: Early Release

1. Spacebar को hold करना start करें
2. **5 सेकंड से पहले release करें**
3. **Expected Result:**
   - Progress bar reset होना चाहिए
   - Dialog नहीं खुलना चाहिए
   - Normal page scrolling काम करना चाहिए

### Test Case 5: Input Field Exclusion

1. किसी भी input field में focus करें
2. Spacebar press करें
3. **Expected Result:**
   - Feature trigger नहीं होना चाहिए
   - Normal spacebar behavior (space character) काम करना चाहिए

### Test Case 6: Mobile - Touch Long Press

1. Mobile device या browser dev tools में mobile view enable करें
2. किसी भी page पर empty space को **5 सेकंड तक long press करें**
3. **Expected Result:**
   - Progress indicator दिखना चाहिए (अगर possible हो)
   - Dialog खुलना चाहिए
   - Passkey enter करने पर redirect होना चाहिए

### Test Case 7: Multiple Pages

Feature सभी pages पर काम करना चाहिए:
- ✅ `/` (Home)
- ✅ `/auth/login`
- ✅ `/dashboard`
- ✅ `/super-admin` (अगर accessible हो)
- ✅ Any other page

### Test Case 8: Multiple Microservices

Feature सभी microservices में काम करना चाहिए:
- ✅ Shell (`http://localhost:3000`)
- ✅ Admin MFE (`http://localhost:3006`)
- ✅ HRMS MFE (`http://localhost:3002`)
- ✅ CRM MFE (`http://localhost:3001`)
- ✅ Financial MFE (`http://localhost:3004`)
- ✅ Inventory MFE (`http://localhost:3003`)
- ✅ Sales MFE (`http://localhost:3005`)

## 🐛 Troubleshooting

### Issue: Progress bar नहीं दिख रहा
- **Check:** Browser console में errors check करें
- **Solution:** Component properly import हो रहा है या नहीं verify करें

### Issue: Dialog नहीं खुल रहा
- **Check:** `showPasskeyDialog` state properly update हो रहा है या नहीं
- **Solution:** React DevTools में component state check करें

### Issue: Redirect नहीं हो रहा
- **Check:** `NEXT_PUBLIC_ADMIN_MFE_URL` environment variable set है या नहीं
- **Solution:** Development में fallback URL (`http://localhost:3006`) use होगा

### Issue: Spacebar scrolling block हो रहा है
- **Check:** Input fields में spacebar काम कर रहा है या नहीं
- **Solution:** Input field detection properly काम कर रहा है verify करें

## 📝 Test Checklist

- [ ] Desktop spacebar hold (5 seconds)
- [ ] Progress indicator display
- [ ] Dialog opens after 5 seconds
- [ ] Correct passkey (`kadarkhan@`) works
- [ ] Wrong passkey shows error
- [ ] Cancel button works
- [ ] Early release resets progress
- [ ] Input fields excluded
- [ ] Mobile touch long press
- [ ] Works on all pages
- [ ] Works across all microservices
- [ ] Redirect to correct URL

## 🎯 Success Criteria

✅ Feature successfully tested अगर:
1. Spacebar hold करने पर progress bar दिखता है
2. 5 seconds बाद dialog automatically खुलता है
3. Correct passkey enter करने पर Super Admin Dashboard पर redirect होता है
4. Wrong passkey पर error message दिखता है
5. Input fields में normal spacebar behavior काम करता है
6. सभी pages और microservices में feature काम करता है

## 📸 Expected UI Elements

1. **Progress Indicator:**
   - Position: Top-right corner
   - Style: Black background with white text
   - Content: Progress bar + timer (0s-5s)

2. **Passkey Dialog:**
   - Title: "🔐 Admin Access"
   - Description: "Enter passkey to access Super Admin Dashboard"
   - Input: Password field (hidden text)
   - Buttons: "Cancel" (gray) and "Access" (blue)
   - Error message: Red text below input (if wrong passkey)

## 🚀 Quick Test Command

```bash
# Terminal 1: Start shell
pnpm dev:shell

# Terminal 2: Start admin MFE (optional, for redirect testing)
pnpm dev:admin

# Browser: Open http://localhost:3000
# Test: Hold spacebar for 5 seconds
```

---

**Note:** यह feature सभी pages पर globally available है क्योंकि यह root layout में add किया गया है।



