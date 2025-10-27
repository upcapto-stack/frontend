# Role-Based Dashboard Testing Guide

This guide provides comprehensive instructions for testing all role-based dashboards and features in the Etelios ERP system.

## 🚀 Quick Start

### **Access Test Page**
Navigate to `/test-roles` to access the role testing dashboard where you can:
- Switch between all available roles
- View role-specific dashboards
- Test permissions and access controls
- Run automated role tests

### **Direct Role Access**
Use these direct links to test specific role dashboards:
- **Super Admin**: `/dashboard/executive`
- **Admin**: `/dashboard/admin`
- **Manager**: `/dashboard/manager`
- **HR**: `/dashboard/hr`
- **Sales**: `/dashboard/sales`
- **Employee**: `/dashboard/employee`

## 👥 Available Roles & Credentials

### **1. Super Admin**
- **Email**: `superadmin@etelios.com`
- **Password**: `admin123`
- **Dashboard**: Executive Dashboard
- **Features**: Full system access, all KPIs, revenue analytics, system monitoring

### **2. Admin**
- **Email**: `admin@etelios.com`
- **Password**: `admin123`
- **Dashboard**: Admin Dashboard
- **Features**: User management, system settings, administrative reports

### **3. Manager**
- **Email**: `manager@etelios.com`
- **Password**: `manager123`
- **Dashboard**: Manager Dashboard
- **Features**: Team management, sales analytics, inventory oversight

### **4. HR Manager**
- **Email**: `hr@etelios.com`
- **Password**: `hr123`
- **Dashboard**: HR Dashboard
- **Features**: Employee management, attendance, payroll, performance

### **5. Sales Manager**
- **Email**: `sales@etelios.com`
- **Password**: `sales123`
- **Dashboard**: Sales Dashboard
- **Features**: Sales analytics, customer management, order processing

### **6. Employee**
- **Email**: `employee@etelios.com`
- **Password**: `employee123`
- **Dashboard**: Employee Dashboard
- **Features**: Personal attendance, profile management, notifications

## 🎯 Dashboard Features by Role

### **Super Admin Dashboard**
- **Revenue Analytics**: Real-time revenue tracking with charts
- **Sales Performance**: Multi-store sales comparison
- **Inventory Alerts**: Low stock notifications and reorder suggestions
- **Customer Engagement**: New vs returning customer metrics
- **System Status**: Server health and performance monitoring
- **Financial Summary**: P&L, cash flow, and financial KPIs

### **Admin Dashboard**
- **User Management**: Active users and permissions overview
- **System Health**: Server status and performance metrics
- **Audit Logs**: Recent system activities and changes
- **Store Performance**: Multi-location performance comparison
- **Financial Overview**: High-level financial metrics
- **Configuration**: System settings and preferences

### **Manager Dashboard**
- **Team Performance**: Staff productivity and attendance
- **Sales Analytics**: Store-specific sales metrics
- **Inventory Management**: Stock levels and movement
- **Customer Insights**: Customer behavior and preferences
- **Operational Reports**: Daily/weekly operational metrics
- **Target Tracking**: Sales and performance targets

### **HR Dashboard**
- **Employee Overview**: Staff count, attendance, and status
- **Attendance Tracking**: Clock in/out monitoring and reports
- **Payroll Summary**: Salary calculations and payment status
- **Performance Reviews**: Employee performance metrics
- **Leave Management**: Leave requests and approvals
- **Recruitment**: Hiring pipeline and candidate tracking

### **Sales Dashboard**
- **Sales Performance**: Revenue, targets, and growth metrics
- **Customer Analytics**: Customer behavior and segmentation
- **Order Management**: Order processing and fulfillment
- **CRM Integration**: Customer relationship management
- **Gamification**: Sales challenges and leaderboards
- **Product Performance**: Best-selling products and categories

### **Employee Dashboard**
- **Personal Attendance**: Clock in/out functionality
- **Profile Management**: Personal information and preferences
- **Leave Requests**: Submit and track leave applications
- **Notifications**: System alerts and updates
- **Personal Goals**: Individual targets and achievements
- **Team Updates**: Team announcements and news

## 🧪 Testing Scenarios

### **1. Role-Based Access Control**
- [ ] Login with each role and verify dashboard content
- [ ] Test navigation menu items based on permissions
- [ ] Verify feature access restrictions
- [ ] Test data visibility based on role

### **2. Dashboard Widgets**
- [ ] Verify all widgets load correctly for each role
- [ ] Test real-time data updates
- [ ] Check responsive design on different screen sizes
- [ ] Test widget interactions and drill-downs

### **3. Feature Testing**
- [ ] **Attendance**: Clock in/out functionality
- [ ] **CRM**: Customer management and loyalty
- [ ] **Sales**: Order creation and processing
- [ ] **Inventory**: Stock management and transfers
- [ ] **Financial**: Reports and analytics
- [ ] **HR**: Employee management and payroll

### **4. Permission Testing**
- [ ] Test access to restricted features
- [ ] Verify data filtering based on role
- [ ] Test action permissions (create, edit, delete)
- [ ] Check report access and data visibility

## 📊 Mock Data Overview

### **Users**
- **Total Users**: 12 mock users across all roles
- **Active Users**: 12 users (100% active)
- **Roles**: 6 different role types
- **Stores**: 4 store locations
- **Departments**: 6 departments

### **Customers**
- **Total Customers**: 1,250+ customers
- **Active Customers**: 980 customers
- **VIP Customers**: 45 customers
- **New This Month**: 120 customers

### **Products**
- **Total SKUs**: 2,500+ products
- **Categories**: 15 product categories
- **Brands**: 25 brands
- **Low Stock Items**: 45 items

### **Orders**
- **Total Orders**: 3,200+ orders
- **This Month**: 450 orders
- **Pending Orders**: 25 orders
- **Completed Orders**: 3,100+ orders

### **Revenue**
- **Total Revenue**: $2.5M+
- **This Month**: $180K
- **Average Order Value**: $780
- **Growth Rate**: 15% YoY

### **Inventory**
- **Total Value**: $1.8M
- **Stock Items**: 2,500+
- **Low Stock Items**: 45 items
- **Out of Stock**: 8 items

## 🔧 Development Tools

### **Role Switching**
```javascript
// Quick role switch in browser console
import { quickRoleSwitch } from '@/utils/roleTester'
quickRoleSwitch('superadmin')
```

### **Permission Testing**
```javascript
// Check user permissions
import { hasUserPermission } from '@/utils/roleTester'
hasUserPermission('user_management')
```

### **Current User**
```javascript
// Get current user data
import { getCurrentUser } from '@/utils/roleTester'
const user = getCurrentUser()
```

## 📱 Mobile Testing

### **Responsive Design**
- Test all dashboards on mobile devices
- Verify touch-friendly interfaces
- Check mobile-specific features
- Test offline functionality

### **Mobile Features**
- Touch gestures for navigation
- Mobile-optimized forms
- Push notifications
- Offline data access

## 🚨 Error Testing

### **Authentication Errors**
- Invalid credentials
- Expired sessions
- Permission denied
- Network errors

### **Data Errors**
- Missing data handling
- API failures
- Loading states
- Error boundaries

## 📈 Performance Testing

### **Dashboard Loading**
- Initial page load times
- Widget rendering performance
- Data fetching efficiency
- Caching effectiveness

### **Real-time Updates**
- WebSocket connection stability
- Data update frequency
- Connection recovery
- Offline handling

## 🔍 Debugging

### **Console Logs**
- Role switching logs
- Permission checks
- API calls
- Error messages

### **Network Tab**
- API request/response
- WebSocket connections
- Data loading
- Error responses

## 📋 Testing Checklist

### **Pre-Testing Setup**
- [ ] Clear browser cache and localStorage
- [ ] Ensure all dependencies are installed
- [ ] Verify API endpoints are working
- [ ] Check WebSocket connections

### **Role Testing**
- [ ] Test all 6 roles
- [ ] Verify dashboard content for each role
- [ ] Check permission-based access
- [ ] Test role switching functionality

### **Feature Testing**
- [ ] Test all major features
- [ ] Verify data accuracy
- [ ] Check error handling
- [ ] Test responsive design

### **Performance Testing**
- [ ] Check loading times
- [ ] Test real-time updates
- [ ] Verify offline functionality
- [ ] Test mobile performance

## 🎉 Success Criteria

### **Functional Requirements**
- ✅ All roles can log in successfully
- ✅ Dashboards display correct content for each role
- ✅ Permissions are enforced correctly
- ✅ All features work as expected

### **Performance Requirements**
- ✅ Dashboards load within 3 seconds
- ✅ Real-time updates work smoothly
- ✅ Mobile experience is responsive
- ✅ Error handling is graceful

### **User Experience**
- ✅ Navigation is intuitive
- ✅ Data is presented clearly
- ✅ Actions are easy to perform
- ✅ Feedback is immediate and helpful

---

**Last Updated**: January 2024  
**Version**: 1.0  
**Environment**: Development/Testing