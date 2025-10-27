# LensTrack HRMS - Complete Frontend Wireframe & Development Guide

## 🚀 Project Overview
A comprehensive HRMS system for optical retail business with role-based access, gamification, analytics, and complete employee lifecycle management.

## 🎯 Core Features Implementation

### Authentication & Authorization
- Dual login system (Email/Employee ID)
- Role-based access control (SuperAdmin, Admin, HR, Manager, Employee)
- Department-specific permissions
- JWT token management

### Employee Management System
- Complete employee lifecycle (Onboarding → Active → Offboarding)
- Hierarchical organization structure
- Employee profiles with performance tracking
- Asset management and document vault

### Advanced Attendance System
- Geofencing-based check-in/out for sales staff
- Multiple attendance modes (Manual, QR, Location-based)
- Real-time attendance tracking with analytics
- Leave management with approval workflows

### Gamification & Rewards System
- Sales performance leaderboards
- Achievement badges and reward points
- Performance-based incentives
- Team competitions and challenges

### Comprehensive Dashboard System
- Role-specific dashboards with customizable widgets
- Real-time analytics and KPIs
- Performance metrics and trends
- Interactive charts and visualizations

### Payroll Management
- Automated payroll processing with statutory compliance
- Salary breakdowns and pay slips
- Incentive calculations for sales staff
- Tax deductions and compliance reports

### Document Management
- Digital document vault with e-signing
- Contract management and renewals
- Compliance document tracking
- Secure file storage and access controls

## 🏗 Application Architecture

```
src/
├── components/
│   ├── Auth/
│   │   ├── LoginForm.jsx
│   │   ├── DualLoginTabs.jsx
│   │   └── ProtectedRoute.jsx
│   ├── Dashboard/
│   │   ├── DashboardContainer.jsx
│   │   ├── WidgetGrid.jsx
│   │   ├── AnalyticsCards.jsx
│   │   └── RoleBasedDashboard.jsx
│   ├── Employee/
│   │   ├── EmployeeList.jsx
│   │   ├── EmployeeProfile.jsx
│   │   ├── OnboardingWizard.jsx
│   │   └── PerformanceTracker.jsx
│   ├── Attendance/
│   │   ├── AttendanceTracker.jsx
│   │   ├── GeofencingCheck.jsx
│   │   ├── LeaveCalendar.jsx
│   │   └── AttendanceAnalytics.jsx
│   ├── Gamification/
│   │   ├── Leaderboard.jsx
│   │   ├── BadgeSystem.jsx
│   │   ├── RewardsCenter.jsx
│   │   └── ChallengeHub.jsx
│   ├── Payroll/
│   │   ├── PayrollDashboard.jsx
│   │   ├── SalaryBreakdown.jsx
│   │   ├── IncentiveCalculator.jsx
│   │   └── ComplianceReports.jsx
│   ├── Documents/
│   │   ├── DocumentVault.jsx
│   │   ├── ContractManager.jsx
│   │   ├── ESignature.jsx
│   │   └── ComplianceTracker.jsx
│   └── Common/
│       ├── Sidebar.jsx
│       ├── Header.jsx
│       ├── Notifications.jsx
│       └── PermissionGuard.jsx
├── hooks/
│   ├── useAuth.js
│   ├── usePermissions.js
│   ├── useGeofencing.js
│   ├── useGameification.js
│   └── usePayroll.js
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── employeeService.js
│   ├── attendanceService.js
│   ├── payrollService.js
│   └── gamificationService.js
├── context/
│   ├── AuthContext.jsx
│   ├── PermissionContext.jsx
│   └── GameContext.jsx
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   ├── validators.js
│   └── formatters.js
└── styles/
    ├── globals.css
    └── themes/
```

## 📱 Complete Page Flow & Wireframes (Pages 1-100)

### Pages 1-5: Authentication Flow

#### Page 1: Login Screen
```
┌─────────────────────────────────────────┐
│ LENSTRACK HRMS                          │
├─────────────────────────────────────────┤
│ [Email Login] [Employee ID Login]       │
│                                         │
│ Email/Employee ID: [________________]   │
│ Password: [________________]            │
│                                         │
│ [Remember Me] [Forgot Password?]       │
│                                         │
│ [LOGIN BUTTON]                          │
│                                         │
│ → Role Detection & Redirect             │
└─────────────────────────────────────────┘
```

#### Page 2: Forgot Password
```
┌─────────────────────────────────────────┐
│ Password Recovery                       │
├─────────────────────────────────────────┤
│ Enter your email or Employee ID:        │
│                                         │
│ Email/ID: [________________________]    │
│                                         │
│ [Send Reset Link]                       │
│                                         │
│ [← Back to Login]                       │
└─────────────────────────────────────────┘
```

#### Page 3: Password Reset
```
┌─────────────────────────────────────────┐
│ Set New Password                        │
├─────────────────────────────────────────┤
│ New Password: [________________]        │
│ Confirm Password: [________________]     │
│                                         │
│ Password Requirements:                   │
│ • At least 8 characters                 │
│ • One uppercase letter                  │
│ • One number                            │
│ • One special character                 │
│                                         │
│ [Update Password]                       │
└─────────────────────────────────────────┘
```

#### Page 4: First-Time Setup (New Users)
```
┌─────────────────────────────────────────┐
│ Welcome to LensTrack!                  │
├─────────────────────────────────────────┤
│ Step 1/5: Basic Information            │
│                                         │
│ Full Name: [________________]           │
│ Phone: [________________]               │
│ Emergency Contact: [____________]       │
│ Date of Birth: [____/____/____]         │
│ Blood Group: [___]                      │
│                                         │
│ [Skip] [Next: Profile Photo]           │
└─────────────────────────────────────────┘
```

#### Page 5: Complete Profile Setup
```
┌─────────────────────────────────────────┐
│ Complete Your Profile                   │
├─────────────────────────────────────────┤
│ Step 5/5: Final Details                 │
│                                         │
│ Profile Complete! ✓                     │
│ Department Assigned: SALES              │
│ Employee ID: LENS-SALES-025             │
│ Reporting Manager: Rajesh Kumar         │
│                                         │
│ Next Steps:                             │
│ • Upload required documents             │
│ • Complete mandatory training           │
│ • Set up direct deposit                 │
│                                         │
│ [Complete Setup] [Skip for Now]        │
└─────────────────────────────────────────┘
```

### Pages 6-15: Dashboard System

#### Page 6: SuperAdmin Dashboard
```
┌─────────────────────────────────────────┐
│ [≡] LensTrack HRMS [🔔 ] Admin [⚙]     │
├─────────────────────────────────────────┤
│                                         │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│ │Total    │ │Active   │ │System  │     │
│ │Users    │ │Users    │ │Health  │     │
│ │ 152     │ │ 143     │ │ 98.5%  │     │
│ └─────────┘ └─────────┘ └─────────┘     │
│                                         │
│ ┌─────────────────────────────────┐     │
│ │ SYSTEM OVERVIEW                 │     │
│ │ [Real-time System Metrics]      │     │
│ │ CPU: 45% | RAM: 62% | DB: OK    │     │
│ └─────────────────────────────────┘     │
│                                         │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│ │Security │ │Backup   │ │Updates  │     │
│ │Alerts   │ │Status   │ │Available│     │
│ │ 3       │ │ OK      │ │ 2       │     │
│ └─────────┘ └─────────┘ └─────────┘     │
│                                         │
│ Recent Admin Activities:               │
│ • User permissions updated              │
│ • System backup completed              │
│ • Security scan passed                 │
└─────────────────────────────────────────┘
```

#### Page 7: HR Dashboard
```
┌─────────────────────────────────────────┐
│ 👥 HR Control Center                    │
├─────────────────────────────────────────┤
│                                         │
│ ┌────────┐ ┌────────┐ ┌────────┐       │
│ │Employee│ │Pending │ │Payroll │       │
│ │Requests│ │Leaves  │ │Status  │       │
│ │ 12     │ │ 5      │ │ Ready  │       │
│ └────────┘ └────────┘ └────────┘       │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ ATTENDANCE OVERVIEW                 │ │
│ │ [Interactive Calendar View]         │ │
│ │ Green=Present, Red=Absent           │ │
│ │ Today: 147/152 (96.7%)              │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│ │New Hire │ │Document │ │Compliance│   │
│ │Pipeline │ │Pending  │ │Status   │   │
│ │ 3       │ │ 8       │ │ 98.2%   │   │
│ └─────────┘ └─────────┘ └─────────┘   │
│                                         │
│ Quick Actions:                          │
│ [Process Payroll] [Approve Leaves]      │
│ [Generate Reports] [Manage Users]      │
└─────────────────────────────────────────┘
```

#### Page 8: Sales Manager Dashboard
```
┌─────────────────────────────────────────┐
│ 🎯 Sales Management Center              │
├─────────────────────────────────────────┤
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ TEAM PERFORMANCE                   │ │
│ │ Team Target: ₹25L | Achieved: ₹22L │ │
│ │ Progress: [████████░░] 88%          │ │
│ │ Days Left: 12                       │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │Top       │ │Team      │ │Attendance│ │
│ │Performer │ │Avg       │ │Today     │ │
│ │Rajesh K. │ │ 92%      │ │ 18/20    │ │
│ └──────────┘ └──────────┘ └──────────┘ │
│                                         │
│ TEAM LEADERBOARD:                       │
│ ┌─────────────────────────────────────┐ │
│ │ 1. Rajesh Kumar ₹3.2L (128%)       │ │
│ │ 2. Priya Sharma ₹2.8L (112%)       │ │
│ │ 3. Amit Patel ₹2.5L (100%)          │ │
│ │ 4. Neha Singh ₹2.3L (92%)          │ │
│ │ 5. Ravi Kumar ₹2.1L (84%)          │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [Team Analytics] [Individual Reviews]   │
└─────────────────────────────────────────┘
```

#### Page 9: Employee Dashboard
```
┌─────────────────────────────────────────┐
│ 👤 Welcome, John Doe                   │
├─────────────────────────────────────────┤
│ LENS-SALES-001 | Sales Executive        │
│ Mumbai Store | Today: Dec 15, 2024     │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ TODAY'S SUMMARY                     │ │
│ │ Check-in: 09:15 AM ✓                │ │
│ │ Hours Worked: 6h 45m                │ │
│ │ Breaks Taken: 45m                   │ │
│ │ Sales Today: ₹8,200 / ₹8,500        │ │
│ │ Performance: 96% ↑                   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │Monthly  │ │Leave     │ │Reward    │ │
│ │Progress │ │Balance   │ │Points    │ │
│ │₹2.2L/2.5L│ │ 8 days  │ │ 2,450    │ │
│ └──────────┘ └──────────┘ └──────────┘ │
│                                         │
│ Recent Activities:                      │
│ • Perfect attendance streak: 5 days    │
│ • Customer rating improved: 4.7/5       │
│ • Badge earned: Sales Champion         │
│                                         │
│ [View Payslip] [Apply Leave] [Games]   │
└─────────────────────────────────────────┘
```

#### Page 10: Mobile Dashboard
```
┌─────────────────────────────────────────┐
│ 📱 Mobile App View                      │
├─────────────────────────────────────────┤
│ [☰] LensTrack 🔔 3 👤                  │
├─────────────────────────────────────────┤
│                                         │
│ Welcome back, John!                    │
│ 📍 Mumbai Store • 10:30 AM             │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ QUICK ACTIONS                       │ │
│ │                                     │ │
│ │ ┌──────────┐ ┌──────────┐           │ │
│ │ │ CHECK-IN │ │APPLY     │           │ │
│ │ │ 📍       │ │LEAVE     │           │ │
│ │ │ Location │ │ 🏖       │           │ │
│ │ │ Required │ │          │           │ │
│ │ └──────────┘ └──────────┘           │ │
│ │                                     │ │
│ │ ┌──────────┐ ┌──────────┐           │ │
│ │ │ MY      │ │PAYROLL   │           │ │
│ │ │PERFORMANCE│ │ SLIP    │           │ │
│ │ │ 📊       │ │ 💰       │           │ │
│ │ │ 88%      │ │ ₹28,962  │           │ │
│ │ └──────────┘ └──────────┘           │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Today's Stats:                          │
│ Working Hours: 6h 45m                   │
│ Sales Target: ₹8,500 (₹6,200 done)     │
│ Gamification: 2,450 points | Level 12  │
│                                         │
│ [View Dashboard] [Leaderboard] [More]  │
└─────────────────────────────────────────┘
```

### Pages 11-15: Advanced Dashboard Features

#### Page 11: Dashboard Widget Configuration
```
┌─────────────────────────────────────────┐
│ ⚙ Dashboard Configuration              │
├─────────────────────────────────────────┤
│ [My Dashboards] [Templates] [Settings]  │
│                                         │
│ Current: HR Manager Dashboard           │
│ Layout: Grid (4x6)                      │
│                                         │
│ AVAILABLE WIDGETS:                      │
│ ┌─────────────────────────────────────┐ │
│ │ 📊 ANALYTICS                        │ │
│ │ • Attendance Summary                │ │
│ │ • Performance Metrics               │ │
│ │ • Sales Analytics                   │ │
│ │ • Payroll Summary                   │ │
│ │                                     │ │
│ │ 📈 CHARTS                           │ │
│ │ • Line Chart                        │ │
│ │ • Bar Chart                         │ │
│ │ • Pie Chart                         │ │
│ │ • Gauge Chart                       │ │
│ │                                     │ │
│ │ 📋 DATA TABLES                      │ │
│ │ • Employee List                     │ │
│ │ • Recent Activities                │ │
│ │ • Pending Approvals                │ │
│ │ • System Alerts                    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [Drag & Drop to Add Widgets]           │
│ [Save Layout] [Reset to Default]       │
└─────────────────────────────────────────┘
```

#### Page 12: Real-Time Analytics Dashboard
```
┌─────────────────────────────────────────┐
│ 📈 Live Analytics Dashboard            │
├─────────────────────────────────────────┤
│ Last Updated: Live • Auto-refresh: ON   │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ REAL-TIME METRICS                   │ │
│ │                                     │ │
│ │ Active Users: 143 ●                 │ │
│ │ Today's Sales: ₹4.2L ↑ 15%         │ │
│ │ Attendance Rate: 96.7% ↑ 2%        │ │
│ │ System Load: 67% ↓ 8%              │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ LIVE ACTIVITY FEED                 │ │
│ │ 10:45 - John Doe checked in         │ │
│ │ 10:43 - Sales target achieved       │ │
│ │ 10:41 - Leave approved: Priya S.    │ │
│ │ 10:40 - Document uploaded           │ │
│ │ 10:38 - Performance badge earned    │ │
│ │ 10:35 - Payroll processed           │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ GEOGRAPHIC DISTRIBUTION             │ │
│ │ [Interactive Map with Store Pins]  │ │
│ │ Mumbai: 45 users                    │ │
│ │ Delhi: 38 users                      │ │
│ │ Pune: 32 users                       │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

#### Page 13: Performance Dashboard
```
┌─────────────────────────────────────────┐
│ 🎯 Performance Management Dashboard     │
├─────────────────────────────────────────┤
│ [Individual] [Team] [Department] [All]  │
│ Period: [Last 30 Days ▼] [Compare ▼]   │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ PERFORMANCE OVERVIEW                │ │
│ │                                     │ │
│ │ Overall Score: 87.5% ↑ 3.2%        │ │
│ │ Top Performer: Rajesh Kumar (95.2%) │ │
│ │ Improvement Needed: 8 employees     │ │
│ │ Goals Achieved: 78% of quarterly   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ PERFORMANCE BY CATEGORY:               │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │Sales     │ │Quality   │ │Attendance│ │
│ │Target    │ │Score     │ │Rate      │ │
│ │ 92%      │ │ 4.6/5    │ │ 96.7%    │ │
│ └──────────┘ └──────────┘ └──────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ IMPROVEMENT TRENDS                   │ │
│ │ [Line Chart: 6-month performance]    │ │
│ │ Steady upward trend visible         │ │
│ │ Peak performance in Q4               │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [Set Goals] [Schedule Reviews] [Export]│
└─────────────────────────────────────────┘
```

#### Page 14: Notification Center
```
┌─────────────────────────────────────────┐
│ 🔔 Notifications & Alerts               │
├─────────────────────────────────────────┤
│ [All] [Unread] [System] [Personal]      │
│                                         │
│ Unread: 8 | Total: 147                 │
│                                         │
│ TODAY:                                  │
│ ┌─────────────────────────────────────┐ │
│ │ 🔴 URGENT: Payroll Approval Needed  │ │
│ │ 32 employees pending approval       │ │
│ │ Due: Today 6:00 PM                  │ │
│ │ [Review Now] [Dismiss]              │ │
│ │─────────────────────────────────────│ │
│ │ 🟡 Leave Request from Priya Sharma  │ │
│ │ Casual leave: Dec 20-22            │ │
│ │ Reason: Personal work               │ │
│ │ [Approve] [Reject] [View]           │ │
│ │─────────────────────────────────────│ │
│ │ 🔵 System Maintenance Scheduled     │ │
│ │ Maintenance window: Dec 18 2AM      │ │
│ │ Duration: 2 hours                   │ │
│ │ [View Details] [Dismiss]            │ │
│ │─────────────────────────────────────│ │
│ │ ✅ Badge Earned: Perfect Week       │ │
│ │ Congratulations! 200 XP added        │ │
│ │ [View Badge] [Share Achievement]    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [Mark All Read] [Notification Settings]│
└─────────────────────────────────────────┘
```

#### Page 15: Quick Actions Panel
```
┌─────────────────────────────────────────┐
│ ⚡ Quick Actions                        │
├─────────────────────────────────────────┤
│ Most used actions based on your role    │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ HR QUICK ACTIONS                    │ │
│ │                                     │ │
│ │ [👥 Add New Employee]             │ │
│ │ [💰 Process Payroll]                │ │
│ │ [📋 Approve Leaves]                 │ │
│ │ [📊 Generate Report]                │ │
│ │ [🔐 Manage Permissions]            │ │
│ │ [📄 Upload Document]                │ │
│ │ [⚙ System Settings]                │ │
│ │ [🔔 Send Notification]              │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ RECENT ACTIONS:                         │
│ • Employee onboarded: LENS-SALES-025   │
│ • Payroll approved: November 2024      │
│ • Leave approved: Priya Sharma         │
│ • Document uploaded: Contract #123     │
│                                         │
│ SCHEDULED TASKS:                        │
│ • Monthly payroll: Dec 30, 2024       │
│ • Performance reviews: Jan 15, 2025    │
│ • Compliance audit: Jan 30, 2025       │
│                                         │
│ [Customize Actions] [View All Tasks]   │
└─────────────────────────────────────────┘
```

## 🎮 Gamification System

### Leaderboards & Rewards
- Sales performance leaderboards
- Achievement badges and reward points
- Performance-based incentives
- Team competitions and challenges
- Badge system with XP points
- Level progression system

### Rewards Center
- Point redemption system
- Achievement gallery
- Team challenges
- Performance streaks
- Recognition system

## 📊 Analytics & Reporting

### Performance Analytics
- Individual performance tracking
- Team performance metrics
- Department-wise analytics
- Goal setting and tracking
- Performance trends and insights

### Payroll Analytics
- Salary breakdowns
- Incentive calculations
- Tax compliance reports
- Payroll processing status
- Financial summaries

### Attendance Analytics
- Real-time attendance tracking
- Geofencing compliance
- Leave management analytics
- Attendance patterns
- Compliance reports

## 🔐 Security & Permissions

### Role-Based Access Control
- SuperAdmin: Full system access
- Admin: Department management
- HR: Employee and payroll management
- Manager: Team management
- Employee: Self-service features

### Permission Management
- Granular permission system
- Department-specific access
- Feature-based permissions
- Approval workflows
- Audit trails

## 📱 Mobile Responsiveness

### Mobile-First Design
- Responsive layouts
- Touch-friendly interfaces
- Mobile-optimized forms
- Progressive Web App features
- Offline capabilities

### Mobile-Specific Features
- GPS-based attendance
- Push notifications
- Mobile camera integration
- Biometric authentication
- Offline data sync

## 🚀 Development Guidelines

### Technology Stack
- React 18+ with TypeScript
- Next.js 14+ with App Router
- Tailwind CSS for styling
- Redux Toolkit for state management
- React Query for data fetching
- React Hook Form with Zod validation

### Performance Optimization
- Code splitting and lazy loading
- Image optimization
- Bundle size optimization
- Caching strategies
- SEO optimization

### Testing Strategy
- Unit tests with Jest
- Integration tests with React Testing Library
- E2E tests with Playwright
- Performance testing
- Accessibility testing

## 📋 Implementation Checklist

### Phase 1: Core Features
- [ ] Authentication system
- [ ] Basic dashboard
- [ ] Employee management
- [ ] Attendance system
- [ ] Basic reporting

### Phase 2: Advanced Features
- [ ] Gamification system
- [ ] Advanced analytics
- [ ] Document management
- [ ] Payroll system
- [ ] Mobile optimization

### Phase 3: Enterprise Features
- [ ] Advanced security
- [ ] Compliance reporting
- [ ] Integration APIs
- [ ] Performance optimization
- [ ] Scalability features

## 🎯 Success Metrics

### User Engagement
- Daily active users
- Feature adoption rates
- User satisfaction scores
- Performance metrics
- System reliability

### Business Impact
- Productivity improvements
- Cost savings
- Compliance achievements
- Employee satisfaction
- ROI measurements

This comprehensive wireframe provides a complete roadmap for developing the LensTrack HRMS system with all the features, pages, and functionality outlined in the original document.
