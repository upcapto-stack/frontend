# COMPLETE ETELIOS HRMS/ERP WIREFRAME GUIDE
## 87 Modules - 330+ API Endpoints - Complete UI Specifications

---

## TABLE OF CONTENTS

### PART 1: AUTHENTICATION & USER MANAGEMENT
1. [Authentication Module](#1-authentication-module)
2. [User Management Module](#2-user-management-module)
3. [Role & Permission Management](#3-role--permission-management)

### PART 2: HR CORE MODULES
4. [Employee Management](#4-employee-management)
5. [Attendance Management](#5-attendance-management)
6. [Payroll Management](#6-payroll-management)
7. [Asset Management](#7-asset-management)
8. [Document Management](#8-document-management)

### PART 3: CRM & CUSTOMER ENGAGEMENT
9. [Customer Management](#9-customer-management)
10. [Customer 360° View](#10-customer-360-view)
11. [Family Management](#11-family-management)
12. [Loyalty Management](#12-loyalty-management)
13. [Wallet Management](#13-wallet-management)

### PART 4: ENGAGEMENT & COMMUNICATION
14. [Campaign Management](#14-campaign-management)
15. [Template Management](#15-template-management)
16. [Automation Rules](#16-automation-rules)
17. [Message Logs](#17-message-logs)
18. [Task Management](#18-task-management)

### PART 5: PRESCRIPTION & OPTOMETRY
19. [Prescription Management](#19-prescription-management)
20. [Optometrist Management](#20-optometrist-management)
21. [Checkup Management](#21-checkup-management)
22. [RX Link Management](#22-rx-link-management)
23. [Contact Lens Plans](#23-contact-lens-plans)

---

# PART 1: AUTHENTICATION & USER MANAGEMENT

## 1. Authentication Module

### 1.1 Login Page
```
┌─────────────────────────────────────────────────────────────┐
│                    ETELIOS HRMS LOGIN                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [LOGO]              Etelios Smart HRMS                    │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Email or Employee ID                                │   │
│  │ [________________________]                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Password                                            │   │
│  │ [________________________] [👁]                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ☐ Remember me                                             │
│                                                             │
│  [          LOGIN          ]                               │
│                                                             │
│  Forgot Password? | Need Help?                             │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Recent Login Attempts                               │   │
│  │ • 192.168.1.100 - Chrome - Success (2 min ago)    │   │
│  │ • 192.168.1.101 - Mobile - Failed (5 min ago)     │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

Fields:
- emailOrEmployeeId: String (required)
- password: String (required, min 6 chars)
- rememberMe: Boolean
- captcha: String (after 3 failed attempts)
```

### 1.2 Registration Page (Admin Only)
```
┌─────────────────────────────────────────────────────────────┐
│                   CREATE NEW USER                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Basic Information                                           │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Employee ID     │ │ Full Name       │                   │
│ │ [_____________] │ │ [_____________] │                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Email           │ │ Phone Number    │                   │
│ │ [_____________] │ │ [_____________] │                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Password        │ │ Confirm Password│                   │
│ │ [_____________] │ │ [_____________] │                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ Role & Department                                           │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Role [v]        │ │ Department [v]  │                   │
│ │ ▼ Admin         │ │ ▼ HR            │                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Designation     │ │ Band Level [v]  │                   │
│ │ [_____________] │ │ ▼ B+            │                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ Employment Details                                          │
│ ┌─────────────────┐ ┌─────────────────┐                   │
│ │ Joining Date    │ │ Probation End   │                   │
│ │ [__/__/____]    │ │ [__/__/____]    │                   │
│ └─────────────────┘ └─────────────────┘                   │
│                                                             │
│ Store Assignment                                            │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Primary Store: [Select Store ▼]                    │   │
│ │ Additional Stores:                                  │   │
│ │ ☐ Store A  ☐ Store B  ☐ Store C                   │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ [Cancel] [Save Draft] [Create User]                        │
└─────────────────────────────────────────────────────────────┘

Fields:
- employee_id: String (auto-generated)
- name: String (required, max 100)
- email: String (required, unique)
- phone: String (required)
- password: String (required, min 6)
- role: Enum (admin, hr, manager, employee, etc.)
- department: Enum (SALES, TECH, ACCOUNTS, etc.)
- designation: String
- band_level: Enum (A, B, B+, C, D, E, F)
- hierarchy_level: Enum (STORE, AREA, REGIONAL, etc.)
- joining_date: Date
- probation_end_date: Date
- stores: Array of ObjectIds
- primary_store: ObjectId
- reporting_manager: ObjectId
```

### 1.3 Profile Management Page
```
┌─────────────────────────────────────────────────────────────┐
│                    USER PROFILE                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [Profile Photo]     John Doe                               │
│     [Upload]        ETELIOS-HR-001                         │
│                     HR Manager | Active                    │
│                                                             │
│ ┌─── Personal Information ─────────────────────────────┐   │
│ │                                                     │   │
│ │ ┌─────────────────┐ ┌─────────────────┐             │   │
│ │ │ Full Name       │ │ Date of Birth   │             │   │
│ │ │ [John Doe_____] │ │ [__/__/____]    │             │   │
│ │ └─────────────────┘ └─────────────────┘             │   │
│ │                                                     │   │
│ │ ┌─────────────────┐ ┌─────────────────┐             │   │
│ │ │ Email           │ │ Phone           │             │   │
│ │ │ [john@etelios_] │ │ [+91-98765____] │             │   │
│ │ └─────────────────┘ └─────────────────┘             │   │
│ │                                                     │   │
│ │ Address                                             │   │
│ │ ┌─────────────────────────────────────────────────┐ │   │
│ │ │ Street: [________________________]              │ │   │
│ │ │ City: [__________] State: [__________]          │ │   │
│ │ │ Pincode: [______] Country: [__________]         │ │   │
│ │ └─────────────────────────────────────────────────┘ │   │
│ │                                                     │   │
│ │ Emergency Contact                                   │   │
│ │ ┌─────────────────┐ ┌─────────────────┐             │   │
│ │ │ Name            │ │ Relationship    │             │   │
│ │ │ [_____________] │ │ [_____________] │             │   │
│ │ └─────────────────┘ └─────────────────┘             │   │
│ │ ┌─────────────────┐                                 │   │
│ │ │ Phone Number    │                                 │   │
│ │ │ [_____________] │                                 │   │
│ │ └─────────────────┘                                 │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─── Employment Information ───────────────────────────┐   │
│ │ Department: HR                                      │   │
│ │ Designation: HR Manager                             │   │
│ │ Band Level: B+                                      │   │
│ │ Joining Date: 01/01/2024                           │   │
│ │ Employment Duration: 285 days                       │   │
│ │ Reporting Manager: Alice Smith (ETELIOS-ADMIN-001)  │   │
│ │ Status: Active                                      │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ [Change Password] [Update Profile] [View Activity Log]     │
└─────────────────────────────────────────────────────────────┘
```

### 1.4 Change Password Page
```
┌─────────────────────────────────────────────────────────────┐
│                   CHANGE PASSWORD                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Security Requirements:                                      │
│ • Minimum 8 characters                                     │
│ • At least one uppercase letter                            │
│ • At least one number                                      │
│ • At least one special character                           │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Current Password                                    │   │
│ │ [________________________] [👁]                    │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ New Password                                        │   │
│ │ [________________________] [👁]                    │   │
│ │ Strength: ████████░░ Strong                        │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Confirm New Password                                │   │
│ │ [________________________] [👁]                    │   │
│ │ ✓ Passwords match                                   │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ☐ Log out from all other devices                          │
│                                                             │
│ [Cancel] [Change Password]                                 │
│                                                             │
│ Password History (Last 5 changes)                          │
│ • Changed on 15/09/2024 at 10:30 AM                       │
│ • Changed on 01/08/2024 at 02:15 PM                       │
└─────────────────────────────────────────────────────────────┘

Fields:
- currentPassword: String (required)
- newPassword: String (required, min 8, complexity rules)
- confirmPassword: String (required, must match)
- logoutAllDevices: Boolean
```

---

## 2. User Management Module

### 2.1 Users List Page
```
┌─────────────────────────────────────────────────────────────┐
│                    USER MANAGEMENT                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [+ Add User] [Import Users] [Export] [Bulk Actions ▼]      │
│                                                             │
│ Filters: ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│         │Role [v] ││Dept [v] ││Status[v]││Store[v] │  │
│         └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
│                                                             │
│ Search: [___________________] [🔍]                         │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │☐│Photo│Employee ID │Name        │Role    │Dept│Status │ │
│ ├─┼─────┼───────────┼────────────┼────────┼────┼───────┤ │
│ │☐│[👤]│ETELIOS-001 │John Doe    │Admin   │HR  │Active │ │
│ │☐│[👤]│ETELIOS-002 │Jane Smith  │Manager │SALES│Active│ │
│ │☐│[👤]│ETELIOS-003 │Bob Wilson  │Employee│TECH│Inactive│ │
│ │☐│[👤]│ETELIOS-004 │Alice Brown │HR      │HR  │Active │ │
│ │☐│[👤]│ETELIOS-005 │Mike Davis  │Sales   │SALES│Active│ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Showing 1-5 of 247 users                                   │
│ [Previous] [1] [2] [3] ... [50] [Next]                     │
│                                                             │
│ Quick Stats:                                                │
│ • Total Users: 247                                         │
│ • Active: 234                                              │
│ • Inactive: 13                                             │
│ • New This Month: 12                                       │
└─────────────────────────────────────────────────────────────┘

Query Parameters:
- page: Number (default 1)
- limit: Number (default 20)
- status: Enum (active, inactive, suspended, terminated)
- role: String
- department: String
- search: String
```

### 2.2 User Details Page
```
┌─────────────────────────────────────────────────────────────┐
│                    USER DETAILS                             │
├─────────────────────────────────────────────────────────────┤
│ [← Back] [Edit] [Deactivate] [Reset Password] [More ▼]     │
│                                                             │
│ ┌─── Basic Information ───┐ ┌─── Employment Details ───┐   │
│ │                         │ │                          │   │
│ │ [Profile Photo]         │ │ Employee ID: ETELIOS-001 │   │
│ │     John Doe            │ │ Role: Admin              │   │
│ │                         │ │ Department: HR           │   │
│ │ Email: john@etelios.com │ │ Band Level: A            │   │
│ │ Phone: +91-9876543210   │ │ Hierarchy: NATIONAL      │   │
│ │ Status: 🟢 Active       │ │ Joining: 01/01/2024     │   │
│ │ Last Login: 2 hours ago │ │ Duration: 285 days       │   │
│ │                         │ │ Manager: Alice Smith     │   │
│ └─────────────────────────┘ └──────────────────────────┘   │
│                                                             │
│ ┌─── Permissions & Access ─────────────────────────────┐   │
│ │                                                     │   │
│ │ Role-based Permissions:                             │   │
│ │ ✓ User Management      ✓ Attendance Management      │   │
│ │ ✓ Asset Management     ✓ Document Management        │   │
│ │ ✓ Report Generation    ✓ System Administration      │   │
│ │                                                     │   │
│ │ Custom Permissions:                                 │   │
│ │ ✓ read_users          ✓ write_users                │   │
│ │ ✓ create_users        ✓ delete_users               │   │
│ │ ✓ view_dashboard      ✓ manage_dashboard            │   │
│ │                                                     │   │
│ │ Store Access:                                       │   │
│ │ • Primary: Mumbai Central (MUM-001)                │   │
│ │ • Additional: Delhi CP (DEL-001), Pune FC (PUN-001)│   │
│ │                                                     │   │
│ │ Geofencing: ✓ Enabled (Radius: 100m)              │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─── Recent Activity ──────────────────────────────────┐   │
│ │ • Logged in from 192.168.1.100 (2 hours ago)       │   │
│ │ • Updated employee profile (Yesterday 3:30 PM)      │   │
│ │ • Created new user account (2 days ago)             │   │
│ │ • Generated attendance report (3 days ago)          │   │
│ │ • Changed password (1 week ago)                     │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─── Personal Information ─────────────────────────────┐   │
│ │ Date of Birth: 15/06/1985                           │   │
│ │ Address: 123 Main Street, Mumbai, MH 400001         │   │
│ │ Emergency Contact: Mary Doe (Wife) +91-9876543211   │   │
│ └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Role & Permission Management

### 3.1 Roles Management Page
```
┌─────────────────────────────────────────────────────────────┐
│                  ROLES & PERMISSIONS                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [+ Create Role] [Import Roles] [Permission Matrix]          │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ System Roles                                            │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │                                                         │ │
│ │ ┌─── SuperAdmin ─────────────────────────────────────┐  │ │
│ │ │ Users: 2 | Full System Access                      │  │ │
│ │ │ ✓ All Permissions | Cannot be deleted              │  │ │
│ │ │ [View Users] [Edit Permissions]                    │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ │                                                         │ │
│ │ ┌─── Admin ──────────────────────────────────────────┐  │ │
│ │ │ Users: 5 | Administrative Access                   │  │ │
│ │ │ ✓ User Management ✓ System Config ✓ Reports        │  │ │
│ │ │ [View Users] [Edit Permissions] [Duplicate]        │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ │                                                         │ │
│ │ ┌─── HR ─────────────────────────────────────────────┐  │ │
│ │ │ Users: 12 | Human Resources Management             │  │ │
│ │ │ ✓ Employee Mgmt ✓ Attendance ✓ Payroll ✓ Assets   │  │ │
│ │ │ [View Users] [Edit Permissions] [Duplicate]        │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ │                                                         │ │
│ │ ┌─── Manager ────────────────────────────────────────┐  │ │
│ │ │ Users: 25 | Team Management                        │  │ │
│ │ │ ✓ Team Oversight ✓ Approvals ✓ Reports            │  │ │
│ │ │ [View Users] [Edit Permissions] [Duplicate]        │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ │                                                         │ │
│ │ ┌─── Employee ───────────────────────────────────────┐  │ │
│ │ │ Users: 203 | Basic Access                          │  │ │
│ │ │ ✓ Self Service ✓ Attendance ✓ Profile Management   │  │ │
│ │ │ [View Users] [Edit Permissions] [Duplicate]        │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Custom Roles                                            │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │ ┌─── Store Manager ──────────────────────────────────┐  │ │
│ │ │ Users: 15 | Store Operations                       │  │ │
│ │ │ ✓ Store Management ✓ Local Reports ✓ Inventory     │  │ │
│ │ │ [View Users] [Edit] [Delete] [Duplicate]           │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ │                                                         │ │
│ │ ┌─── Sales Representative ───────────────────────────┐  │ │
│ │ │ Users: 45 | Customer & Sales Management            │  │ │
│ │ │ ✓ Customer Data ✓ Sales Orders ✓ Prescriptions     │  │ │
│ │ │ [View Users] [Edit] [Delete] [Duplicate]           │  │ │
│ │ └───────────────────────────────────────────────────────┘  │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Permission Matrix Page
```
┌─────────────────────────────────────────────────────────────┐
│                  PERMISSION MATRIX                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Role: [Admin ▼] [Apply Changes] [Reset] [Export Matrix]     │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │Permission Category    │Super│Admin│HR │Mgr│Emp│Store│Sales│ │
│ ├─────────────────────┼─────┼─────┼───┼───┼───┼─────┼─────┤ │
│ │User Management      │     │     │   │   │   │     │     │ │
│ │├ read_users         │  ✓  │  ✓  │ ✓ │ ✓ │ ✗ │  ✓  │  ✗  │ │
│ │├ write_users        │  ✓  │  ✓  │ ✓ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │├ create_users       │  ✓  │  ✓  │ ✓ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │├ delete_users       │  ✓  │  ✓  │ ✗ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │├ activate_users     │  ✓  │  ✓  │ ✓ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │└ deactivate_users   │  ✓  │  ✓  │ ✓ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │                     │     │     │   │   │   │     │     │ │
│ │Attendance Management│     │     │   │   │   │     │     │ │
│ │├ read_attendance    │  ✓  │  ✓  │ ✓ │ ✓ │ ✓ │  ✓  │  ✓  │ │
│ │├ write_attendance   │  ✓  │  ✓  │ ✓ │ ✓ │ ✗ │  ✓  │  ✗  │ │
│ │├ approve_attendance │  ✓  │  ✓  │ ✓ │ ✓ │ ✗ │  ✓  │  ✗  │ │
│ │├ create_attendance  │  ✓  │  ✓  │ ✓ │ ✓ │ ✓ │  ✓  │  ✓  │ │
│ │└ delete_attendance  │  ✓  │  ✓  │ ✓ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │                     │     │     │   │   │   │     │     │ │
│ │Asset Management     │     │     │   │   │   │     │     │ │
│ │├ read_assets        │  ✓  │  ✓  │ ✓ │ ✓ │ ✓ │  ✓  │  ✗  │ │
│ │├ write_assets       │  ✓  │  ✓  │ ✓ │ ✓ │ ✗ │  ✓  │  ✗  │ │
│ │├ assign_assets      │  ✓  │  ✓  │ ✓ │ ✓ │ ✗ │  ✓  │  ✗  │ │
│ │├ create_assets      │  ✓  │  ✓  │ ✓ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │└ delete_assets      │  ✓  │  ✓  │ ✗ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ │                     │     │     │   │   │   │     │     │ │
│ │Customer Management  │     │     │   │   │   │     │     │ │
│ │├ read_customers     │  ✓  │  ✓  │ ✗ │ ✓ │ ✗ │  ✓  │  ✓  │ │
│ │├ write_customers    │  ✓  │  ✓  │ ✗ │ ✓ │ ✗ │  ✓  │  ✓  │ │
│ │├ create_customers   │  ✓  │  ✓  │ ✗ │ ✓ │ ✗ │  ✓  │  ✓  │ │
│ │└ delete_customers   │  ✓  │  ✓  │ ✗ │ ✗ │ ✗ │  ✗  │  ✗  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Show All Categories] [Collapse All] [Bulk Edit]           │
└─────────────────────────────────────────────────────────────┘
```

---

# PART 2: HR CORE MODULES

## 4. Employee Management

### 4.1 Employee List Page
```
┌─────────────────────────────────────────────────────────────┐
│                  EMPLOYEE MANAGEMENT                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [+ Add Employee] [Import CSV] [Export] [Bulk Actions ▼]    │
│                                                             │
│ Quick Filters:                                              │
│ [All] [Active] [Probation] [On Leave] [Terminated]         │
│                                                             │
│ Advanced Filters:                                           │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐│
│ │Dept [v] ││Role [v] ││Band [v] ││Store[v] ││Mgr [v] ││
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘│
│                                                             │
│ Search: [Employee ID, Name, Email...] [🔍]                 │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │☐│Photo│Emp ID     │Name        │Role    │Dept │Status  │ │
│ ├─┼─────┼───────────┼────────────┼────────┼─────┼────────┤ │
│ │☐│[👤]│ETL-HR-001 │John Doe    │HR Mgr  │HR   │Active  │ │
│ │☐│[👤]│ETL-SL-002 │Jane Smith  │Sr Sales│SALES│Active  │ │
│ │☐│[👤]│ETL-TC-003 │Bob Wilson  │Tech    │TECH │Probation│ │
│ │☐│[👤]│ETL-AC-004 │Alice Brown │Accountant│ACC│Active  │ │
│ │☐│[👤]│ETL-SL-005 │Mike Davis  │Sales   │SALES│On Leave│ │
│ │☐│[👤]│ETL-DL-006 │Sarah Jones │Delivery│DEL  │Active  │ │
│ │☐│[👤]│ETL-LB-007 │Tom Wilson  │Lab Tech│LAB  │Active  │ │
│ │☐│[👤]│ETL-FR-008 │Lisa Garcia │Franchise│FR  │Active  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Showing 1-8 of 247 employees                               │
│ [Previous] [1] [2] [3] ... [31] [Next]                     │
│                                                             │
│ ┌─── Quick Stats ────────────────────────────────────────┐ │
│ │ Total Employees: 247    Active: 234    On Leave: 8     │ │
│ │ Probation: 12          Terminated: 5   New: 15         │ │
│ │ Avg Tenure: 2.3 years  Turnover: 8.5%  Growth: +12%   │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- employeeId: String (unique)
- code: String (unique)
- fullName: String
- fatherName: String
- dob: Date
- email: String (unique)
- phone: String
- designation: String
- roleFamily: Enum
- department: String
- status: Enum (ACTIVE, INACTIVE, TERMINATED, ON_LEAVE)
```

### 4.2 Employee Profile Page
```
┌─────────────────────────────────────────────────────────────┐
│                    EMPLOYEE PROFILE                         │
├─────────────────────────────────────────────────────────────┤
│ [← Back] [Edit] [Print] [Export] [More Actions ▼]          │
│                                                             │
│ ┌─── Personal Information ──────┐ ┌─── Employment ──────┐   │
│ │                               │ │                     │   │
│ │ [Profile Photo]               │ │ ID: ETL-HR-001      │   │
│ │     John Doe                  │ │ Code: JD2024001     │   │
│ │                               │ │ Role: HR Manager    │   │
│ │ Father: Robert Doe            │ │ Dept: HR            │   │
│ │ DOB: 15/06/1985 (39 years)   │ │ Band: B+            │   │
│ │ Email: john.doe@etelios.com   │ │ DOJ: 01/01/2024     │   │
│ │ Phone: +91-9876543210         │ │ Tenure: 285 days    │   │
│ │ Aadhar: XXXX-XXXX-1234       │ │ Status: Active      │   │
│ │                               │ │ Confirmation:       │   │
│ │ Current Address:              │ │ 01/04/2024          │   │
│ │ 123 Main Street               │ │                     │   │
│ │ Mumbai, MH 400001             │ │ UAN: 123456789012   │   │
│ │                               │ │ ESI: 1234567890     │   │
│ └───────────────────────────────┘ └─────────────────────┘   │
│                                                             │
│ ┌─── Reporting Structure ───────────────────────────────┐   │
│ │ Manager: Alice Smith (ETL-ADMIN-001) - Admin          │   │
│ │                                                       │   │
│ │ Direct Reports (3):                                   │   │
│ │ • Bob Wilson (ETL-HR-002) - HR Executive             │   │
│ │ • Carol Davis (ETL-HR-003) - HR Assistant            │   │
│ │ • David Brown (ETL-HR-004) - Recruiter               │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─── Work Location ─────────────────────────────────────┐   │
│ │ Primary Store: Mumbai Central (MUM-001)              │   │
│ │ Address: Phoenix Mall, Lower Parel, Mumbai 400013     │   │
│ │ Additional Access: Delhi CP, Pune FC                 │   │
│ │ Geofencing: Enabled (100m radius)                    │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─── Documents & Compliance ────────────────────────────┐   │
│ │ ✓ Aadhar Card        ✓ PAN Card         ✓ Resume     │   │
│ │ ✓ Address Proof      ✓ Bank Details     ✓ Photo      │   │
│ │ ✗ Educational Certs  ✓ Experience Certs ✗ Medical   │   │
│ │                                                       │   │
│ │ Missing: Educational Certificates, Medical Checkup    │   │
│ │ [Upload Documents] [Send Reminder]                    │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─── Recent Activity ───────────────────────────────────┐   │
│ │ • Clock In: Today 09:15 AM (Mumbai Central)          │   │
│ │ • Profile Updated: Yesterday 02:30 PM                │   │
│ │ • Document Uploaded: 2 days ago (Bank Details)       │   │
│ │ • Leave Applied: 3 days ago (Casual Leave - 1 day)   │   │
│ │ • Training Completed: 1 week ago (Safety Training)   │   │
│ └───────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 4.3 Add/Edit Employee Page
```
┌─────────────────────────────────────────────────────────────┐
│                    ADD NEW EMPLOYEE                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Step 1 of 4: Basic Information                             │
│ ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 25%           │
│                                                             │
│ ┌─── Personal Details ──────────────────────────────────┐  │
│ │                                                       │  │
│ │ [Upload Photo]                                        │  │
│ │                                                       │  │
│ │ ┌─────────────────┐ ┌─────────────────┐               │  │
│ │ │ Employee ID*    │ │ Employee Code*  │               │  │
│ │ │ [Auto Generate] │ │ [____________]  │               │  │
│ │ └─────────────────┘ └─────────────────┘               │  │
│ │                                                       │  │
│ │ ┌─────────────────┐ ┌─────────────────┐               │  │
│ │ │ Full Name*      │ │ Father's Name   │               │  │
│ │ │ [____________]  │ │ [____________]  │               │  │
│ │ └─────────────────┘ └─────────────────┘               │  │
│ │                                                       │  │
│ │ ┌─────────────────┐ ┌─────────────────┐               │  │
│ │ │ Date of Birth   │ │ Gender          │               │  │
│ │ │ [__/__/____]    │ │ [Male ▼]        │               │  │
│ │ └─────────────────┘ └─────────────────┘               │  │
│ │                                                       │  │
│ │ ┌─────────────────┐ ┌─────────────────┐               │  │
│ │ │ Email*          │ │ Phone Number*   │               │  │
│ │ │ [____________]  │ │ [+91-_________] │               │  │
│ │ └─────────────────┘ └─────────────────┘               │  │
│ │                                                       │  │
│ │ ┌─────────────────────────────────────────────────┐   │  │
│ │ │ Aadhar Number (Masked for Security)             │   │  │
│ │ │ [XXXX-XXXX-____]                               │   │  │
│ │ └─────────────────────────────────────────────────┘   │  │
│ │                                                       │  │
│ │ Current Address                                       │  │
│ │ ┌─────────────────────────────────────────────────┐   │  │
│ │ │ Address Line 1: [________________________]      │   │  │
│ │ │ Address Line 2: [________________________]      │   │  │
│ │ │ City: [__________] State: [__________]          │   │  │
│ │ │ Pincode: [______] Country: [India_____]         │   │  │
│ │ └─────────────────────────────────────────────────┘   │  │
│ └───────────────────────────────────────────────────────┘  │
│                                                             │
│ [Cancel] [Save Draft] [Next: Employment Details →]         │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Attendance Management

### 5.1 Attendance Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                 ATTENDANCE DASHBOARD                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Today: Monday, October 14, 2024                            │
│                                                             │
│ ┌─── Today's Summary ────────────────────────────────────┐  │
│ │ Present: 234/247 (94.7%)    Absent: 8    Late: 15     │  │
│ │ On Leave: 5                 Half Day: 3   Early: 2     │  │
│ │ Avg Check-in: 09:12 AM     Avg Check-out: 06:45 PM    │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                             │
│ ┌─── Quick Actions ──────────────────────────────────────┐  │
│ │ [Mark Attendance] [Bulk Import] [Generate Report]      │  │
│ │ [Export Data] [Send Reminders] [View Analytics]        │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                             │
│ Filters: ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│         │Date [v] ││Dept [v] ││Status[v]││Store[v] │   │
│         └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
│                                                             │
│ Search: [Employee ID, Name...] [🔍]                        │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │Emp │Name      │In Time │Out Time│Hours │Status │Location│ │
│ ├────┼──────────┼────────┼────────┼──────┼───────┼────────┤ │
│ │001 │John Doe  │09:15 AM│06:30 PM│9.25h │Present│MUM-001 │ │
│ │002 │Jane Smith│09:45 AM│--:-- --│--h   │Present│DEL-001 │ │
│ │003 │Bob Wilson│--:-- --│--:-- --│--h   │Absent │------- │ │
│ │004 │Alice B.  │09:30 AM│06:45 PM│9.25h │Present│PUN-001 │ │
│ │005 │Mike Davis│10:15 AM│--:-- --│--h   │Late   │MUM-002 │ │
│ │006 │Sarah J.  │09:00 AM│05:30 PM│8.5h  │Early  │BLR-001 │ │
│ │007 │Tom Wilson│--:-- --│--:-- --│--h   │Leave  │------- │ │
│ │008 │Lisa G.   │09:20 AM│--:-- --│--h   │Present│CHN-001 │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Showing 1-8 of 247 records for Oct 14, 2024                │
│ [Previous] [1] [2] [3] ... [31] [Next]                     │
│                                                             │
│ ┌─── Alerts & Notifications ─────────────────────────────┐  │
│ │ 🔴 15 employees are late today                          │  │
│ │ 🟡 8 employees haven't marked attendance                │  │
│ │ 🟢 2 employees completed overtime (>9 hours)            │  │
│ │ ℹ️ 3 leave requests pending approval                    │  │
│ └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Clock In/Out Interface (Mobile Optimized)
```
┌─────────────────────────────────────────────────────────────┐
│                    ATTENDANCE MARKING                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Welcome, John Doe                                           │
│ Employee ID: ETELIOS-HR-001                                │
│                                                             │
│ ┌─── Current Status ─────────────────────────────────────┐  │
│ │                                                        │  │
│ │ 🟢 Checked In                                          │  │
│ │ Time: 09:15:23 AM                                      │  │
│ │ Location: Mumbai Central Store                         │  │
│ │ Working Hours: 6h 45m                                  │  │
│ │                                                        │  │
│ │ Last Activity: 2 minutes ago                           │  │
│ │                                                        │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                             │
│ ┌─── Location Verification ──────────────────────────────┐  │
│ │                                                        │  │
│ │ Current Location: ✓ Verified                           │  │
│ │ 📍 Mumbai Central Store (Within 50m)                  │  │
│ │ Lat: 19.0176, Long: 72.8562                          │  │
│ │ Accuracy: ±8 meters                                    │  │
│ │                                                        │  │
│ │ [📍 Refresh Location]                                  │  │
│ │                                                        │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                             │
│ ┌─── Selfie Verification ────────────────────────────────┐  │
│ │                                                        │  │
│ │ [📸 Camera Preview]                                    │  │
│ │                                                        │  │
│ │ • Ensure good lighting                                 │  │
│ │ • Look directly at camera                              │  │
│ │ • Remove sunglasses/mask if possible                   │  │
│ │                                                        │  │
│ │ [📸 Take Photo] [🔄 Retake]                           │  │
│ │                                                        │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                             │
│ ┌─── Notes (Optional) ────────────────────────────────────┐ │
│ │ [_____________________________________________]         │ │
│ │ e.g., "Working from client site today"                 │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [🚪 CLOCK OUT] [📊 View History] [❓ Help]                 │
│                                                             │
│ ┌─── Today's Summary ─────────────────────────────────────┐ │
│ │ Check In: 09:15:23 AM                                  │ │
│ │ Break Time: 45 minutes                                 │ │
│ │ Productive Hours: 6h 45m                               │ │
│ │ Overtime: 0h 0m                                        │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- latitude: Number (required)
- longitude: Number (required) 
- notes: String (optional)
- selfie: File (image upload)
- accuracy: Number (GPS accuracy)
- location_verified: Boolean
```

### 5.3 Attendance History Page
```
┌─────────────────────────────────────────────────────────────┐
│                  ATTENDANCE HISTORY                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Employee: John Doe (ETELIOS-HR-001)                        │
│                                                             │
│ Date Range: [01/10/2024] to [14/10/2024] [Apply]           │
│                                                             │
│ ┌─── Summary for Selected Period ────────────────────────┐  │
│ │ Total Days: 14    Present: 12    Absent: 1    Leave: 1 │  │
│ │ Avg Hours: 9.2h   Total Hours: 110.4h   Overtime: 8.4h│  │
│ │ Late Count: 3     Early Exits: 1    On Time: 8        │  │
│ │ Attendance %: 85.7%                                    │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                             │
│ [Export PDF] [Export Excel] [Print] [Email Report]         │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │Date      │In Time │Out Time│Hours │Break│Status │Notes  │ │
│ ├──────────┼────────┼────────┼──────┼─────┼───────┼───────┤ │
│ │14/10/2024│09:15 AM│--:-- --│6.75h │45m  │Present│       │ │
│ │13/10/2024│09:30 AM│06:45 PM│9.25h │45m  │Present│       │ │
│ │12/10/2024│--:-- --│--:-- --│--h   │--   │Absent │Sick   │ │
│ │11/10/2024│09:00 AM│06:30 PM│9.5h  │45m  │Present│       │ │
│ │10/10/2024│10:15 AM│06:45 PM│8.5h  │45m  │Late   │Traffic│ │
│ │09/10/2024│09:15 AM│06:00 PM│8.75h │45m  │Present│       │ │
│ │08/10/2024│09:20 AM│07:15 PM│9.92h │45m  │Present│OT     │ │
│ │07/10/2024│09:10 AM│06:30 PM│9.33h │45m  │Present│       │ │
│ │06/10/2024│--:-- --│--:-- --│--h   │--   │Sunday │       │ │
│ │05/10/2024│--:-- --│--:-- --│--h   │--   │Saturday│      │ │
│ │04/10/2024│09:25 AM│06:45 PM│9.33h │45m  │Present│       │ │
│ │03/10/2024│09:05 AM│05:45 PM│8.67h │45m  │Early  │Appt   │ │
│ │02/10/2024│--:-- --│--:-- --│--h   │--   │Leave  │CL     │ │
│ │01/10/2024│09:15 AM│06:30 PM│9.25h │45m  │Present│       │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Monthly Trends ──────────────────────────────────────┐ │
│ │                                                         │ │
│ │ [Attendance Chart - Line Graph]                         │ │
│ │ Y-axis: Hours Worked                                    │ │
│ │ X-axis: Date                                           │ │
│ │                                                         │ │
│ │ 10h ┤                                                   │ │
│ │  9h ┤ ●─●─●───●─●─●─●                                  │ │
│ │  8h ┤       ●                                          │ │
│ │  7h ┤                                                   │ │
│ │  6h ┤                                                   │ │
│ │     └─────────────────────────────────────────────────  │ │
│ │     1  3  5  7  9 11 13 15 17 19 21 23 25 27 29 31    │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

This is Part 1 of the complete wireframe guide. The document will continue with detailed wireframes for all 87 modules. Would you like me to continue with the next sections covering more modules?

