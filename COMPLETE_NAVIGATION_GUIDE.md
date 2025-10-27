# 🗺️ ETELIOS FRONTEND - COMPLETE NAVIGATION GUIDE

**How to Access Every Module in Your System**

---

## 🚀 **GETTING STARTED**

### **Start the Development Server:**
```bash
cd packages/shell
npm run dev
```

**Main Application URL:** `http://localhost:3000`

---

## 🔐 **AUTHENTICATION SYSTEM**

### **Login & Registration:**
- **Login:** `http://localhost:3000/login`
- **Register:** `http://localhost:3000/register`
- **Forgot Password:** `http://localhost:3000/forgot-password`
- **Reset Password:** `http://localhost:3000/reset-password`
- **Profile:** `http://localhost:3000/profile`

---

## 🏢 **CORE BUSINESS MODULES**

### **1. 📦 CATALOG MANAGEMENT**
**URL:** `http://localhost:3000/catalog/products`
**Features:**
- Product listing with grid/list view
- Advanced search & filtering
- SKU management
- Category organization
- Bulk operations

### **2. 📋 ORDERS MANAGEMENT**
**URL:** `http://localhost:3000/orders`
**Features:**
- Order listing with status tracking
- Multi-status management
- Payment status tracking
- Order details drawer
- Refund management

### **3. 📦 INVENTORY MANAGEMENT**
**URL:** `http://localhost:3000/inventory/stock`
**Features:**
- Stock tracking
- Multi-warehouse support
- Stock transfers
- GRN (Goods Receipt Note)
- Low stock alerts

### **4. 👥 CRM & CUSTOMER MANAGEMENT**
**URL:** `http://localhost:3000/crm/customers`
**Features:**
- Customer 360 view
- Customer segmentation
- Lifetime value tracking
- Contact management

### **5. 🎁 LOYALTY & WALLET SYSTEM**
**URL:** `http://localhost:3000/crm/loyalty`
**Features:**
- Points management
- Tier system
- Gift cards
- Rewards catalog

### **6. 💰 FINANCE & GST MANAGEMENT**
**URL:** `http://localhost:3000/finance/invoices`
**Features:**
- E-invoice generation
- GSTR-1/2/3B reports
- GST compliance
- Invoice management

### **7. 👨‍💼 HR & ATTENDANCE MANAGEMENT**
**URL:** `http://localhost:3000/hr/attendance`
**Features:**
- Attendance tracking
- Leave management
- Geo-fence attendance
- Roster management

### **8. 🛒 PROCUREMENT MANAGEMENT**
**URL:** `http://localhost:3000/procurement/purchase-orders`
**Features:**
- Purchase order creation
- Vendor management
- 3-way matching
- GRN processing

---

## 🏪 **POS SYSTEM**

### **1. 💳 POS TERMINAL**
**URL:** `http://localhost:3000/pos`
**Features:**
- Offline-first architecture
- Barcode scanning
- Multi-payment support
- Receipt printing

### **2. 🕐 SHIFT MANAGEMENT**
**URL:** `http://localhost:3000/pos/shift-management`
**Features:**
- Open/close shifts
- Cash drawer management
- Shift reports

---

## 🌐 **E-COMMERCE PLATFORM**

### **1. 🏠 STOREFRONT HOMEPAGE**
**URL:** `http://localhost:3000/storefront`
**Features:**
- Hero banners
- Featured products
- Category navigation

### **2. 📋 PRODUCT LISTING PAGE**
**URL:** `http://localhost:3000/storefront/products`
**Features:**
- Advanced filters
- Sorting options
- Faceted search

### **3. 📄 PRODUCT DETAIL PAGE**
**URL:** `http://localhost:3000/storefront/products/[id]`
**Features:**
- Variant selector
- Product images
- Reviews system

### **4. 🛒 CART & CHECKOUT**
**URL:** `http://localhost:3000/storefront/cart`
**Features:**
- Shopping cart
- Payment gateway
- Order confirmation

---

## 👤 **CUSTOMER PORTAL**

### **1. 💳 CUSTOMER WALLET**
**URL:** `http://localhost:3000/customer/wallet`
**Features:**
- Points balance
- Transaction history
- Rewards redemption

### **2. 📦 CUSTOMER ORDERS**
**URL:** `http://localhost:3000/customer/orders`
**Features:**
- Order tracking
- Return requests
- Order history

---

## 🔬 **OPTICAL PACK**

### **1. 📋 RX CAPTURE**
**URL:** `http://localhost:3000/optical/rx-capture`
**Features:**
- SPH/CYL/AXIS validation
- PD measurement
- Prescription validation

### **2. 🔍 LENS OPTIONS WIZARD**
**URL:** `http://localhost:3000/optical/lens-wizard`
**Features:**
- Material selection
- Coating options
- Tint selection

### **3. 🧪 LIMS INTEGRATION**
**URL:** `http://localhost:3000/optical/lims`
**Features:**
- Lab order management
- Order tracking

---

## 🥬 **GROCERY PACK**

### **1. 📦 BATCH/EXPIRY MANAGEMENT**
**URL:** `http://localhost:3000/grocery/batch-expiry`
**Features:**
- FIFO/FEFO compliance
- Expiry alerts
- Batch tracking

### **2. ⚖️ WEIGHTED ITEMS**
**URL:** `http://localhost:3000/grocery/weighted-items`
**Features:**
- Tare weight management
- Label printing
- F&V handling

---

## 🍽️ **QSR PACK**

### **1. 🍳 KITCHEN DISPLAY SYSTEM**
**URL:** `http://localhost:3000/qsr/kitchen-display`
**Features:**
- KOT (Kitchen Order Ticket)
- Order routing
- Timer management

### **2. 🪑 TABLE SERVICE MANAGEMENT**
**URL:** `http://localhost:3000/qsr/table-service`
**Features:**
- Table layout
- Occupancy tracking
- Service management

### **3. 🍔 COMBOS & MODIFIERS**
**URL:** `http://localhost:3000/qsr/combos`
**Features:**
- Combo builder
- Modifier management

---

## 🎨 **WHITE-LABEL SYSTEM**

### **1. 🎨 THEME CUSTOMIZER**
**URL:** `http://localhost:3000/admin/theme-customizer`
**Features:**
- Color picker
- Font selection
- Layout customization

### **2. 🌐 DOMAIN MAPPING**
**URL:** `http://localhost:3000/admin/domain-mapping`
**Features:**
- Custom domains
- SSL management

---

## 📊 **DASHBOARD MODULES**

### **1. 👑 SUPER ADMIN DASHBOARD**
**URL:** `http://localhost:3000/admin-god`
**Features:**
- System overview
- Tenant management
- Global analytics
- System health monitoring

### **2. 🏢 ADMIN DASHBOARD**
**URL:** `http://localhost:3000/dashboard/admin`
**Features:**
- Employee management
- Department oversight
- Performance metrics
- Quick actions

### **3. 👨‍💼 MANAGER DASHBOARD**
**URL:** `http://localhost:3000/dashboard/manager`
**Features:**
- Team management
- Project tracking
- Performance reviews
- Task management

### **4. 👨‍💻 HR DASHBOARD**
**URL:** `http://localhost:3000/dashboard/hr`
**Features:**
- Employee records
- Attendance tracking
- Leave management
- Payroll overview

### **5. 👷 EMPLOYEE DASHBOARD**
**URL:** `http://localhost:3000/dashboard/employee`
**Features:**
- Personal metrics
- Task tracking
- Leave requests
- Performance reviews

### **6. 💰 FINANCE DASHBOARD**
**URL:** `http://localhost:3000/dashboard/finance`
**Features:**
- Financial metrics
- Invoice management
- Payment tracking
- Revenue analytics

### **7. 🏢 TENANT ADMIN DASHBOARD**
**URL:** `http://localhost:3000/tenant-admin`
**Features:**
- Tenant-specific dashboard
- User management
- Module management
- Analytics

---

## 📈 **ANALYTICS MODULES (25 MODULES)**

### **Core Analytics:**
- **Dashboard:** `http://localhost:3000/analytics/dashboard`
- **Reports:** `http://localhost:3000/analytics/reports`
- **Metrics:** `http://localhost:3000/analytics/metrics`
- **KPI:** `http://localhost:3000/analytics/kpi`
- **Statistics:** `http://localhost:3000/analytics/statistics`

### **Advanced Analytics:**
- **BI:** `http://localhost:3000/analytics/bi`
- **Predictive:** `http://localhost:3000/analytics/predictive`
- **Real-time:** `http://localhost:3000/analytics/real-time`
- **Data Mining:** `http://localhost:3000/analytics/mining`
- **ETL:** `http://localhost:3000/analytics/etl`

### **Data Management:**
- **Data Quality:** `http://localhost:3000/analytics/quality`
- **Data Governance:** `http://localhost:3000/analytics/governance`
- **Data Lineage:** `http://localhost:3000/analytics/lineage`
- **MDM:** `http://localhost:3000/analytics/mdm`
- **Privacy:** `http://localhost:3000/analytics/privacy`

### **Visualization:**
- **Visualization:** `http://localhost:3000/analytics/visualization`
- **Dashboard Builder:** `http://localhost:3000/analytics/dashboard-builder`
- **Report Builder:** `http://localhost:3000/analytics/report-builder`
- **Trends:** `http://localhost:3000/analytics/trends`
- **Insights:** `http://localhost:3000/analytics/insights`

### **Integration:**
- **Integration:** `http://localhost:3000/analytics/integration`
- **Export:** `http://localhost:3000/analytics/export`
- **Scheduling:** `http://localhost:3000/analytics/scheduling`
- **Alerting:** `http://localhost:3000/analytics/alerting`
- **Benchmarking:** `http://localhost:3000/analytics/benchmarking`

---

## 🔧 **ADMIN MANAGEMENT**

### **1. 👥 USER MANAGEMENT**
**URL:** `http://localhost:3000/admin/users`
**Features:**
- User administration
- Role management
- Permission control

### **2. 🏢 TENANT MANAGEMENT**
**URL:** `http://localhost:3000/admin/tenants`
**Features:**
- Multi-tenant administration
- Tenant settings
- Billing management

### **3. 🎨 THEME MANAGEMENT**
**URL:** `http://localhost:3000/admin/theme-manager`
**Features:**
- Global theme control
- Custom themes
- Brand management

### **4. 📊 SUPER ADMIN**
**URL:** `http://localhost:3000/admin/super-admin`
**Features:**
- System administration
- Global settings
- System monitoring

### **5. 📈 ADMIN ANALYTICS**
**URL:** `http://localhost:3000/admin/analytics`
**Features:**
- System analytics
- Performance metrics
- Usage statistics

---

## 🧪 **TESTING & DEVELOPMENT**

### **1. 🧪 UNIT TESTS**
**Command:** `npm test`
**Location:** `/__tests__/components/DataGrid.test.tsx`

### **2. 🎭 E2E TESTS**
**Command:** `npm run test:e2e`
**Location:** `/e2e/critical-flows.spec.ts`

### **3. 📚 STORYBOOK**
**URL:** `http://localhost:6006`
**Command:** `npm run storybook`

---

## 🚀 **QUICK ACCESS COMMANDS**

### **Start Development Server:**
```bash
cd packages/shell
npm run dev
```

### **Build for Production:**
```bash
cd packages/shell
npm run build
```

### **Run Tests:**
```bash
cd packages/shell
npm test
npm run test:e2e
```

### **Start Storybook:**
```bash
cd packages/shell
npm run storybook
```

---

## 🎯 **NAVIGATION TIPS**

### **1. 🔍 Smart Search (Cmd+K)**
- Press `Cmd+K` (Mac) or `Ctrl+K` (Windows) to open global search
- Search for any module, page, or feature
- Quick navigation to any part of the system

### **2. 📱 Responsive Design**
- All modules work on mobile, tablet, and desktop
- Responsive navigation and layouts
- Touch-friendly interfaces

### **3. 🎨 Theme Customization**
- Access theme customizer at `/admin/theme-customizer`
- Customize colors, fonts, and layouts
- Preview changes in real-time

### **4. 🔐 Role-Based Access**
- Different dashboards for different roles
- Admin, Manager, HR, Employee, Finance dashboards
- Role-specific features and permissions

---

## 🏆 **COMPLETE MODULE LIST**

### **✅ ALL 41 MODULES ACCESSIBLE:**

1. **Catalog Management** - `/catalog/products`
2. **Orders Management** - `/orders`
3. **Inventory Management** - `/inventory/stock`
4. **CRM Customers** - `/crm/customers`
5. **Loyalty & Wallet** - `/crm/loyalty`
6. **Finance & GST** - `/finance/invoices`
7. **HR & Attendance** - `/hr/attendance`
8. **Procurement** - `/procurement/purchase-orders`
9. **POS Terminal** - `/pos`
10. **Shift Management** - `/pos/shift-management`
11. **Storefront Homepage** - `/storefront`
12. **Product Listing** - `/storefront/products`
13. **Product Detail** - `/storefront/products/[id]`
14. **Cart & Checkout** - `/storefront/cart`
15. **Customer Wallet** - `/customer/wallet`
16. **Customer Orders** - `/customer/orders`
17. **Rx Capture** - `/optical/rx-capture`
18. **Lens Wizard** - `/optical/lens-wizard`
19. **LIMS Integration** - `/optical/lims`
20. **Batch/Expiry** - `/grocery/batch-expiry`
21. **Weighted Items** - `/grocery/weighted-items`
22. **Kitchen Display** - `/qsr/kitchen-display`
23. **Table Service** - `/qsr/table-service`
24. **Combos & Modifiers** - `/qsr/combos`
25. **Theme Customizer** - `/admin/theme-customizer`
26. **Domain Mapping** - `/admin/domain-mapping`
27. **Super Admin** - `/admin-god`
28. **Admin Dashboard** - `/dashboard/admin`
29. **Manager Dashboard** - `/dashboard/manager`
30. **HR Dashboard** - `/dashboard/hr`
31. **Employee Dashboard** - `/dashboard/employee`
32. **Finance Dashboard** - `/dashboard/finance`
33. **Tenant Admin** - `/tenant-admin`
34. **Analytics Dashboard** - `/analytics/dashboard`
35. **Analytics Reports** - `/analytics/reports`
36. **Analytics Metrics** - `/analytics/metrics`
37. **Analytics KPI** - `/analytics/kpi`
38. **Analytics Statistics** - `/analytics/statistics`
39. **Analytics BI** - `/analytics/bi`
40. **Analytics Predictive** - `/analytics/predictive`
41. **Analytics Real-time** - `/analytics/real-time`

---

## 🎊 **YOU'RE ALL SET!**

### **🚀 Ready to Explore:**
1. **Start the server:** `npm run dev`
2. **Open browser:** `http://localhost:3000`
3. **Login with credentials**
4. **Navigate to any module using the URLs above**
5. **Use Cmd+K for quick search**

### **🎯 Pro Tips:**
- Bookmark your favorite modules
- Use the sidebar navigation
- Try the responsive design on different devices
- Explore the theme customizer
- Test the smart search functionality

**🎉 Enjoy exploring your complete multi-vertical retail OS!** 🚀💰🎊

---

*Built with ❤️ and ☕ by the Etelios Team*  
*October 11, 2025*  
*Status: READY TO EXPLORE* ✅
