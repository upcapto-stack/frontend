# Mock Data Credentials for All Roles

This document contains mock login credentials for testing all role-based dashboards and features in the Etelios ERP system.

## 🔐 Login Credentials

### **Super Admin**
- **Email**: `superadmin@etelios.com`
- **Password**: `admin123`
- **Role**: `superadmin`
- **Permissions**: Full system access, executive dashboard, all modules

### **Admin**
- **Email**: `admin@etelios.com`
- **Password**: `admin123`
- **Role**: `admin`
- **Permissions**: Administrative access, admin dashboard, user management, system settings

### **Manager**
- **Email**: `manager@etelios.com`
- **Password**: `manager123`
- **Role**: `manager`
- **Permissions**: Management dashboard, team oversight, sales analytics, inventory management

### **HR Manager**
- **Email**: `hr@etelios.com`
- **Password**: `hr123`
- **Role**: `hr`
- **Permissions**: HR dashboard, employee management, attendance, payroll, performance

### **Sales Manager**
- **Email**: `sales@etelios.com`
- **Password**: `sales123`
- **Role**: `sales`
- **Permissions**: Sales dashboard, customer management, order processing, sales analytics

### **Employee**
- **Email**: `employee@etelios.com`
- **Password**: `employee123`
- **Role**: `employee`
- **Permissions**: Employee dashboard, personal attendance, profile management

## 🏢 Store-Specific Credentials

### **Store Manager - New York**
- **Email**: `store.ny@etelios.com`
- **Password**: `store123`
- **Role**: `manager`
- **Store**: New York Branch
- **Permissions**: Store-specific management, local inventory, staff oversight

### **Store Manager - Los Angeles**
- **Email**: `store.la@etelios.com`
- **Password**: `store123`
- **Role**: `manager`
- **Store**: Los Angeles Branch
- **Permissions**: Store-specific management, local inventory, staff oversight

### **Store Manager - Chicago**
- **Email**: `store.chicago@etelios.com`
- **Password**: `store123`
- **Role**: `manager`
- **Store**: Chicago Branch
- **Permissions**: Store-specific management, local inventory, staff oversight

## 👥 Department-Specific Credentials

### **Finance Manager**
- **Email**: `finance@etelios.com`
- **Password**: `finance123`
- **Role**: `admin`
- **Department**: Finance
- **Permissions**: Financial reports, budget management, accounting, TDS management

### **Inventory Manager**
- **Email**: `inventory@etelios.com`
- **Password**: `inventory123`
- **Role**: `manager`
- **Department**: Inventory
- **Permissions**: Stock management, transfers, alerts, aging reports

### **Customer Service**
- **Email**: `support@etelios.com`
- **Password**: `support123`
- **Role**: `employee`
- **Department**: Customer Service
- **Permissions**: Customer management, order support, CRM access

## 🎯 Role-Based Dashboard Access

### **Super Admin Dashboard**
- Executive overview with all KPIs
- Revenue analytics and financial metrics
- Sales performance across all stores
- Inventory alerts and stock management
- Customer engagement metrics
- System status and health monitoring

### **Admin Dashboard**
- Administrative overview
- User management and permissions
- System configuration
- Store performance metrics
- Financial summaries
- Audit logs and system health

### **Manager Dashboard**
- Store/team performance metrics
- Sales analytics and targets
- Inventory management
- Staff performance
- Customer insights
- Operational reports

### **HR Dashboard**
- Employee management
- Attendance tracking
- Payroll summaries
- Performance reviews
- Leave management
- Recruitment metrics

### **Sales Dashboard**
- Sales performance metrics
- Customer analytics
- Order management
- Revenue tracking
- Target progress
- Gamification features

### **Employee Dashboard**
- Personal attendance
- Profile management
- Leave requests
- Performance metrics
- Notifications
- Personal goals

## 📊 Mock Data Overview

### **Customers**
- **Total**: 1,250+ customers
- **Active**: 980 customers
- **VIP**: 45 customers
- **New this month**: 120 customers

### **Products**
- **Total SKUs**: 2,500+ products
- **Categories**: 15 categories
- **Brands**: 25 brands
- **Low stock items**: 45 items

### **Orders**
- **Total Orders**: 3,200+ orders
- **This Month**: 450 orders
- **Pending**: 25 orders
- **Completed**: 3,100+ orders

### **Revenue**
- **Total Revenue**: $2.5M+
- **This Month**: $180K
- **Average Order Value**: $780
- **Growth Rate**: 15% YoY

### **Inventory**
- **Total Value**: $1.8M
- **Stock Items**: 2,500+
- **Low Stock**: 45 items
- **Out of Stock**: 8 items

## 🧪 Testing Scenarios

### **Login Testing**
1. Use any credential above to test role-based access
2. Verify dashboard content changes based on role
3. Test permission-based feature access
4. Validate navigation menu items

### **Dashboard Testing**
1. **Super Admin**: Test all widgets and features
2. **Admin**: Test administrative functions
3. **Manager**: Test management features
4. **HR**: Test HR-specific modules
5. **Sales**: Test sales and CRM features
6. **Employee**: Test employee self-service

### **Feature Testing**
1. **Attendance**: Clock in/out functionality
2. **CRM**: Customer management and loyalty
3. **Sales**: Order creation and processing
4. **Inventory**: Stock management and transfers
5. **Financial**: Reports and analytics
6. **HR**: Employee management and payroll

## 🔧 Quick Role Switching

For development and testing, you can quickly switch between roles using the test page:

1. Navigate to `/test-roles`
2. Select desired role from dropdown
3. Click "Switch Role" to simulate login
4. Dashboard will update automatically

## 📱 Mobile Testing

All credentials work on mobile devices. Test responsive design with:
- Mobile dashboard layouts
- Touch-friendly interfaces
- Mobile-specific features
- Offline functionality

## 🚀 Performance Testing

Use these credentials to test:
- Dashboard loading times
- Real-time data updates
- WebSocket connections
- API response times
- Error handling

## 📋 Notes

- All passwords are case-sensitive
- Mock data is refreshed on page reload
- WebSocket connections are simulated
- Real-time updates work in development mode
- All features are fully functional with mock data

## 🔒 Security Note

These are development/testing credentials only. In production, use proper authentication and authorization systems.

---

**Last Updated**: January 2024
**Version**: 1.0
**Environment**: Development/Testing