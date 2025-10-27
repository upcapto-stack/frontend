# 🚀 Quick Dashboard Links - HRMS Frontend

## 🔗 **IMMEDIATE ACCESS LINKS**

### **🏠 Main Dashboards**
- **Super Admin:** http://localhost:3000/dashboard/superadmin
- **Admin:** http://localhost:3000/dashboard/admin
- **HR:** http://localhost:3000/dashboard/hr
- **Manager:** http://localhost:3000/dashboard/manager
- **Employee:** http://localhost:3000/dashboard/employee
- **Sales Manager:** http://localhost:3000/dashboard/sales-manager
- **Mobile:** http://localhost:3000/dashboard/mobile

### **👥 Employee Management**
- **Employee Directory:** http://localhost:3000/employees
- **Create Employee:** http://localhost:3000/employees/create
- **Employee Master:** http://localhost:3000/employees/master
- **Employee Directory:** http://localhost:3000/employees/directory
- **Performance:** http://localhost:3000/employees/performance

### **🔧 Admin Management**
- **Admin Employees:** http://localhost:3000/admin/employees
- **Employee Settings:** http://localhost:3000/admin/employee-settings
- **Roles:** http://localhost:3000/admin/roles
- **Departments:** http://localhost:3000/admin/departments
- **Stores:** http://localhost:3000/admin/stores
- **Permissions:** http://localhost:3000/admin/permissions

### **⏰ Attendance Management**
- **Attendance Dashboard:** http://localhost:3000/attendance
- **Clock In:** http://localhost:3000/attendance/clock-in
- **Clock Out:** http://localhost:3000/attendance/clock-out
- **Attendance History:** http://localhost:3000/attendance/history
- **Leave Management:** http://localhost:3000/leaves
- **Apply Leave:** http://localhost:3000/leaves/apply

### **💰 Payroll Management**
- **Payroll Dashboard:** http://localhost:3000/payroll
- **Payroll Process:** http://localhost:3000/payroll/process
- **Payroll Reports:** http://localhost:3000/payroll/reports
- **Payslip:** http://localhost:3000/payslip

### **💳 Financial Management**
- **Financial Dashboard:** http://localhost:3000/financial
- **Chart of Accounts:** http://localhost:3000/financial/chart-of-accounts
- **Journal Entries:** http://localhost:3000/financial/journal-entries
- **Expense Management:** http://localhost:3000/financial/expenses
- **P&L Statements:** http://localhost:3000/financial/pl-statements

### **📄 Document Management**
- **Documents:** http://localhost:3000/documents
- **Document Upload:** http://localhost:3000/documents/upload
- **Document Vault:** http://localhost:3000/documents/vault
- **E-Signing:** http://localhost:3000/documents/e-signing

### **🏢 Asset Management**
- **Assets:** http://localhost:3000/assets

### **📊 Analytics & Reports**
- **Reports:** http://localhost:3000/reports
- **Advanced Reports:** http://localhost:3000/reports/advanced
- **Live Analytics:** http://localhost:3000/analytics/live

### **⚙️ Settings & Configuration**
- **Settings:** http://localhost:3000/settings
- **Dashboard Config:** http://localhost:3000/dashboard/configure
- **Notifications:** http://localhost:3000/notifications/center
- **Quick Actions:** http://localhost:3000/quick-actions

### **🎮 Gamification**
- **Gamification:** http://localhost:3000/gamification
- **Leaderboard:** http://localhost:3000/gamification/leaderboard
- **Badges:** http://localhost:3000/gamification/badges
- **Rewards:** http://localhost:3000/gamification/rewards
- **Challenges:** http://localhost:3000/gamification/challenges

### **🌍 Geofencing**
- **Geofencing:** http://localhost:3000/geofencing

### **🔄 Transfers**
- **Transfers:** http://localhost:3000/transfers

### **📱 Mobile Features**
- **Mobile Features:** http://localhost:3000/mobile/features
- **Mobile Optimize:** http://localhost:3000/mobile/optimize

### **📞 Help & Support**
- **Help:** http://localhost:3000/help

---

## 🎯 **ROLE-BASED QUICK ACCESS**

### **For Super Admin:**
```
http://localhost:3000/dashboard/superadmin
http://localhost:3000/admin/employees
http://localhost:3000/admin/permissions
http://localhost:3000/analytics/live
```

### **For Admin:**
```
http://localhost:3000/dashboard/admin
http://localhost:3000/employees
http://localhost:3000/attendance
http://localhost:3000/payroll
```

### **For HR:**
```
http://localhost:3000/dashboard/hr
http://localhost:3000/employees/create
http://localhost:3000/attendance/analytics
http://localhost:3000/payroll/process
```

### **For Manager:**
```
http://localhost:3000/dashboard/manager
http://localhost:3000/employees
http://localhost:3000/attendance
http://localhost:3000/performance
```

### **For Employee:**
```
http://localhost:3000/dashboard/employee
http://localhost:3000/attendance/clock-in
http://localhost:3000/leaves/apply
http://localhost:3000/payslip
```

### **For Sales Manager:**
```
http://localhost:3000/dashboard/sales-manager
http://localhost:3000/sales/targets
http://localhost:3000/sales/team
http://localhost:3000/sales/performance
```

---

## 🔧 **TROUBLESHOOTING**

### **If you get 500 Internal Server Error:**
1. Check if server is running: `npm run dev`
2. Clear cache: `rm -rf .next && npm run dev`
3. Check console for errors
4. Restart the development server

### **If you get Access Denied:**
- The permission system is currently set to allow all roles for testing
- All routes should be accessible

### **If routes don't load:**
- Ensure the development server is running on port 3000
- Check that all files are properly created
- Verify the Next.js build is successful

---

## 📱 **MOBILE ACCESS**

All routes are mobile-responsive and can be accessed on mobile devices:
- Use the same URLs on mobile browsers
- Mobile-optimized dashboards available
- Touch-friendly interfaces

---

*Server Status: ✅ Running*
*Last Updated: $(date)*
*All Routes Tested: ✅ Working*
