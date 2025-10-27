# ETELIOS HRMS/ERP WIREFRAME GUIDE - PART 2
## Payroll, Asset Management, Document Management & CRM Modules

---

# PART 2: HR CORE MODULES (Continued)

## 6. Payroll Management

### 6.1 Payroll Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                   PAYROLL DASHBOARD                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Current Cycle: October 2024 | Status: 🟡 In Progress      │
│                                                             │
│ ┌─── Payroll Summary ────────────────────────────────────┐  │
│ │ Total Employees: 247      Processed: 189 (76.5%)      │  │
│ │ Pending: 58              On Hold: 3    Errors: 2      │  │
│ │ Total Gross: ₹1,24,50,000 Net Pay: ₹98,75,000        │  │
│ │ Total Deductions: ₹25,75,000     Tax: ₹15,45,000     │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                             │
│ ┌─── Quick Actions ──────────────────────────────────────┐  │
│ │ [Process Payroll] [Generate Payslips] [Bank File]      │  │
│ │ [Tax Reports] [Compliance] [Bulk Updates] [Approve]    │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                             │
│ Filters: ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│         │Month[v] ││Dept [v] ││Status[v]││Grade[v] │   │
│         └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │Emp │Name      │Basic  │Gross  │Deduct │Net    │Status │ │
│ ├────┼──────────┼───────┼───────┼───────┼───────┼───────┤ │
│ │001 │John Doe  │50,000 │65,000 │12,500 │52,500 │✓ Done │ │
│ │002 │Jane Smith│45,000 │58,500 │11,200 │47,300 │✓ Done │ │
│ │003 │Bob Wilson│35,000 │42,000 │8,400  │33,600 │⏳ Pend│ │
│ │004 │Alice B.  │40,000 │52,000 │10,000 │42,000 │✓ Done │ │
│ │005 │Mike Davis│38,000 │48,000 │9,200  │38,800 │⏳ Pend│ │
│ │006 │Sarah J.  │32,000 │38,400 │7,300  │31,100 │✓ Done │ │
│ │007 │Tom Wilson│55,000 │71,500 │14,800 │56,700 │❌ Hold│ │
│ │008 │Lisa G.   │42,000 │54,600 │10,500 │44,100 │✓ Done │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Payroll Calendar ───────────────────────────────────┐  │
│ │ October 2024                                           │  │
│ │ ┌───┬───┬───┬───┬───┬───┬───┐                          │  │
│ │ │ S │ M │ T │ W │ T │ F │ S │                          │  │
│ │ ├───┼───┼───┼───┼───┼───┼───┤                          │  │
│ │ │   │   │ 1 │ 2 │ 3 │ 4 │ 5 │                          │  │
│ │ │ 6 │ 7 │ 8 │ 9 │10 │11 │12 │                          │  │
│ │ │13 │14 │15 │16 │17 │18 │19 │                          │  │
│ │ │20 │21 │22 │23 │24 │25 │26 │                          │  │
│ │ │27 │28 │29 │30 │31 │   │   │                          │  │
│ │ └───┴───┴───┴───┴───┴───┴───┘                          │  │
│ │                                                         │  │
│ │ 🟢 1st: Attendance Cutoff    🟡 25th: Salary Processing │  │
│ │ 🔵 28th: Bank Transfer       🟣 30th: Payslip Release   │  │
│ └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Employee Salary Structure
```
┌─────────────────────────────────────────────────────────────┐
│                 SALARY STRUCTURE                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Employee: John Doe (ETELIOS-HR-001)                        │
│ Designation: HR Manager | Grade: B+ | Effective: 01/01/2024│
│                                                             │
│ ┌─── Earnings ────────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Basic Salary                           ₹50,000 (76.9%)  │ │
│ │ House Rent Allowance (HRA)             ₹8,000 (12.3%)  │ │
│ │ Transport Allowance                     ₹2,000 (3.1%)   │ │
│ │ Medical Allowance                       ₹1,500 (2.3%)   │ │
│ │ Special Allowance                       ₹3,500 (5.4%)   │ │
│ │                                                         │ │
│ │ ─────────────────────────────────────────────────────   │ │
│ │ GROSS SALARY                           ₹65,000          │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Deductions ──────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Employee Provident Fund (EPF)           ₹6,000 (12%)    │ │
│ │ Employee State Insurance (ESI)          ₹500 (0.75%)    │ │
│ │ Professional Tax                        ₹200            │ │
│ │ Income Tax (TDS)                        ₹5,800          │ │
│ │                                                         │ │
│ │ ─────────────────────────────────────────────────────   │ │
│ │ TOTAL DEDUCTIONS                       ₹12,500          │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Employer Contributions ──────────────────────────────┐ │
│ │                                                         │ │
│ │ Employer PF Contribution               ₹6,000 (12%)     │ │
│ │ Employer ESI Contribution              ₹1,687 (3.25%)   │ │
│ │ Gratuity Provision                     ₹2,708 (4.81%)   │ │
│ │                                                         │ │
│ │ ─────────────────────────────────────────────────────   │ │
│ │ TOTAL EMPLOYER COST                    ₹75,395          │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Net Calculation ─────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Gross Salary                           ₹65,000          │ │
│ │ Less: Total Deductions                (₹12,500)         │ │
│ │                                                         │ │
│ │ ═════════════════════════════════════════════════════   │ │
│ │ NET SALARY                             ₹52,500          │ │
│ │ ═════════════════════════════════════════════════════   │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Edit Structure] [View History] [Generate CTC Letter]      │
│                                                             │
│ ┌─── Revision History ────────────────────────────────────┐ │
│ │ • 01/01/2024: Initial Structure (₹65,000 Gross)        │ │
│ │ • 01/07/2023: Previous Structure (₹58,000 Gross)       │ │
│ │ • 01/01/2023: Joining Structure (₹52,000 Gross)        │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- basic_salary: Number
- hra: Number (calculated or fixed)
- transport_allowance: Number
- medical_allowance: Number
- special_allowance: Number
- epf_employee: Number (12% of basic)
- esi_employee: Number (0.75% of gross)
- professional_tax: Number
- income_tax: Number
- effective_date: Date
```

### 6.3 Payslip Generation
```
┌─────────────────────────────────────────────────────────────┐
│                      PAYSLIP                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ETELIOS OPTICAL PVT LTD                                    │
│ 123 Business Park, Mumbai - 400001                         │
│ PAN: AABCE1234F | TAN: MUMB12345E                         │
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│                                                             │
│ SALARY SLIP FOR THE MONTH OF OCTOBER 2024                  │
│                                                             │
│ Employee Details:                                           │
│ Name: John Doe                    Emp ID: ETELIOS-HR-001   │
│ Designation: HR Manager           Department: HR            │
│ Date of Joining: 01/01/2024       PAN: ABCDE1234F         │
│ Bank A/c: 1234567890             UAN: 123456789012        │
│                                                             │
│ ┌─────────────────────┬─────────────────────┬─────────────┐ │
│ │     EARNINGS        │     AMOUNT (₹)      │   YTD (₹)   │ │
│ ├─────────────────────┼─────────────────────┼─────────────┤ │
│ │ Basic Salary        │        50,000       │   5,00,000  │ │
│ │ House Rent Allow.   │         8,000       │    80,000   │ │
│ │ Transport Allow.    │         2,000       │    20,000   │ │
│ │ Medical Allowance   │         1,500       │    15,000   │ │
│ │ Special Allowance   │         3,500       │    35,000   │ │
│ │ Overtime            │           500       │     2,500   │ │
│ │ Incentive           │         2,000       │    15,000   │ │
│ ├─────────────────────┼─────────────────────┼─────────────┤ │
│ │ GROSS EARNINGS      │        67,500       │   6,67,500  │ │
│ └─────────────────────┴─────────────────────┴─────────────┘ │
│                                                             │
│ ┌─────────────────────┬─────────────────────┬─────────────┐ │
│ │    DEDUCTIONS       │     AMOUNT (₹)      │   YTD (₹)   │ │
│ ├─────────────────────┼─────────────────────┼─────────────┤ │
│ │ Provident Fund      │         6,000       │    60,000   │ │
│ │ ESI                 │           506       │     5,063   │ │
│ │ Professional Tax    │           200       │     2,000   │ │
│ │ Income Tax (TDS)    │         6,200       │    45,500   │ │
│ │ Loan EMI            │         2,500       │    25,000   │ │
│ │ Late Fine           │           100       │       300   │ │
│ ├─────────────────────┼─────────────────────┼─────────────┤ │
│ │ TOTAL DEDUCTIONS    │        15,506       │   1,37,863  │ │
│ └─────────────────────┴─────────────────────┴─────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ NET SALARY PAYABLE                      ₹51,994         │ │
│ │ (Rupees Fifty One Thousand Nine Hundred Ninety Four)   │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Attendance Summary ──────────────────────────────────┐ │
│ │ Total Days: 31    Present: 22    Absent: 1    Leave: 8 │ │
│ │ Overtime Hours: 5  Late Days: 2   Early Exit: 0        │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Leave Balance ───────────────────────────────────────┐ │
│ │ Casual Leave: 8/12    Sick Leave: 10/12    Earned: 15  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ This is a system generated payslip and does not require    │
│ signature. Generated on: 01/11/2024 10:30 AM               │
│                                                             │
│ [Download PDF] [Email] [Print] [Reprocess]                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 7. Asset Management

### 7.1 Asset Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                   ASSET MANAGEMENT                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [+ Add Asset] [Import Assets] [Generate QR] [Reports ▼]    │
│                                                             │
│ ┌─── Asset Overview ──────────────────────────────────────┐ │
│ │ Total Assets: 1,247    Active: 1,156    Disposed: 91   │ │
│ │ Under Maintenance: 15  Lost/Stolen: 8   Value: ₹2.4Cr  │ │
│ │ Due for AMC: 23       Warranty Expiry: 45              │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Quick Stats by Category ─────────────────────────────┐ │
│ │ 💻 IT Equipment: 456    🪑 Furniture: 234              │ │
│ │ 🚗 Vehicles: 28        🏢 Office Equipment: 189        │ │
│ │ 📱 Mobile Devices: 125  🔧 Tools & Equipment: 215     │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Filters: ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│         │Type [v] ││Status[v]││Store[v] ││User [v] │   │
│         └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
│                                                             │
│ Search: [Asset ID, Name, Serial Number...] [🔍]            │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │Asset ID │Name         │Category│Assigned To│Status │Value│ │
│ ├─────────┼─────────────┼────────┼───────────┼───────┼─────┤ │
│ │AST-001  │Dell Laptop  │IT      │John Doe   │Active │45K  │ │
│ │AST-002  │Office Chair │Furn    │Jane Smith │Active │8K   │ │
│ │AST-003  │Honda City   │Vehicle │Unassigned │Active │12L  │ │
│ │AST-004  │iPhone 13    │Mobile  │Bob Wilson │Lost   │65K  │ │
│ │AST-005  │Printer HP   │Office  │Store-MUM  │Maint  │25K  │ │
│ │AST-006  │Projector    │IT      │Conference │Active │85K  │ │
│ │AST-007  │Desk Table   │Furn    │Alice Brown│Active │12K  │ │
│ │AST-008  │Bike Activa  │Vehicle │Mike Davis │Active │85K  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Showing 1-8 of 1,247 assets                                │
│ [Previous] [1] [2] [3] ... [156] [Next]                    │
│                                                             │
│ ┌─── Alerts & Reminders ──────────────────────────────────┐ │
│ │ 🔴 8 assets overdue for maintenance                     │ │
│ │ 🟡 15 warranties expiring this month                    │ │
│ │ 🟠 5 assets not returned after employee exit           │ │
│ │ ℹ️ 12 new assets pending verification                   │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 7.2 Asset Details Page
```
┌─────────────────────────────────────────────────────────────┐
│                    ASSET DETAILS                            │
├─────────────────────────────────────────────────────────────┤
│ [← Back] [Edit] [Transfer] [Maintenance] [More ▼]          │
│                                                             │
│ ┌─── Basic Information ──────┐ ┌─── Current Status ──────┐  │
│ │                            │ │                         │  │
│ │ [Asset Photo]              │ │ Status: 🟢 Active       │  │
│ │                            │ │ Condition: Good         │  │
│ │ Asset ID: AST-001          │ │ Location: Mumbai Store  │  │
│ │ Name: Dell Inspiron 15     │ │ Assigned To: John Doe   │  │
│ │ Category: IT Equipment     │ │ Assignment Date:        │  │
│ │ Sub-Category: Laptop       │ │ 15/01/2024              │  │
│ │ Brand: Dell                │ │                         │  │
│ │ Model: Inspiron 15 3000    │ │ Last Updated:           │  │
│ │ Serial: DL123456789        │ │ 10/10/2024 by Admin    │  │
│ │                            │ │                         │  │
│ └────────────────────────────┘ └─────────────────────────┘  │
│                                                             │
│ ┌─── Purchase Information ────────────────────────────────┐ │
│ │                                                         │ │
│ │ Purchase Date: 10/12/2023    Purchase Order: PO-2023-456│ │
│ │ Vendor: Dell India Pvt Ltd   Invoice No: DEL-INV-789   │ │
│ │ Purchase Price: ₹45,000      Current Value: ₹38,000    │ │
│ │ Depreciation: 15.6%          Method: Straight Line     │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Warranty & AMC ──────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Warranty Period: 3 Years     Warranty Expires: 10/12/26│ │
│ │ AMC Provider: Dell Support   AMC Expires: 10/12/25     │ │
│ │ AMC Cost: ₹5,000/year       Next Service: 10/01/2025   │ │
│ │ Coverage: On-site Support   Contact: 1800-xxx-xxxx     │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Specifications ──────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Processor: Intel Core i5-1135G7    RAM: 8GB DDR4      │ │
│ │ Storage: 512GB SSD                 Display: 15.6" FHD  │ │
│ │ Graphics: Intel Iris Xe            OS: Windows 11 Pro  │ │
│ │ Connectivity: Wi-Fi 6, Bluetooth   Ports: USB-C, HDMI │ │
│ │ Battery: 42Wh                      Weight: 1.85kg      │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Assignment History ──────────────────────────────────┐ │
│ │ • John Doe (Current) - 15/01/2024 to Present          │ │
│ │ • Jane Smith - 10/12/2023 to 14/01/2024               │ │
│ │ • Unassigned - 10/12/2023 to 09/12/2023               │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Maintenance History ─────────────────────────────────┐ │
│ │ • 15/09/2024: Keyboard replacement (₹2,500)           │ │
│ │ • 10/06/2024: Software update & cleaning (₹500)       │ │
│ │ • 15/03/2024: Battery calibration (₹0 - Warranty)     │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Documents ───────────────────────────────────────────┐ │
│ │ 📄 Purchase Invoice    📄 Warranty Certificate         │ │
│ │ 📄 AMC Agreement      📄 User Manual                   │ │
│ │ 📄 Asset Photo        📄 Serial Number Proof          │ │
│ │ [Upload Document] [View All]                           │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 7.3 Asset Transfer Page
```
┌─────────────────────────────────────────────────────────────┐
│                   ASSET TRANSFER                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Transfer Asset: Dell Inspiron 15 (AST-001)                 │
│                                                             │
│ ┌─── Current Assignment ──────────────────────────────────┐ │
│ │                                                         │ │
│ │ Currently Assigned To: John Doe (ETELIOS-HR-001)       │ │
│ │ Assignment Date: 15/01/2024                             │ │
│ │ Location: Mumbai Central Store                          │ │
│ │ Condition: Good                                         │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Transfer Details ────────────────────────────────────┐ │
│ │                                                         │ │
│ │ Transfer Type:                                          │ │
│ │ ● Employee to Employee                                  │ │
│ │ ○ Employee to Store                                     │ │
│ │ ○ Store to Employee                                     │ │
│ │ ○ Store to Store                                        │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Transfer To*    │ │ Effective Date* │                 │ │
│ │ │ [Select User ▼] │ │ [__/__/____]    │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ New Location    │ │ Transfer Reason │                 │ │
│ │ │ [Select Store▼] │ │ [Reason ▼]      │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Transfer Reason Options:                                │ │
│ │ • Employee Transfer                                     │ │
│ │ • Department Change                                     │ │
│ │ • Asset Reallocation                                    │ │
│ │ • Maintenance Required                                  │ │
│ │ • Upgrade/Replacement                                   │ │
│ │ • Other (specify)                                       │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Additional Notes                                    │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Asset Condition Check ───────────────────────────────┐ │
│ │                                                         │ │
│ │ Current Condition: [Good ▼]                            │ │
│ │                                                         │ │
│ │ Physical Inspection:                                    │ │
│ │ ☐ Screen/Display Working                               │ │
│ │ ☐ Keyboard/Input Working                               │ │
│ │ ☐ All Ports Functional                                 │ │
│ │ ☐ No Physical Damage                                   │ │
│ │ ☐ All Accessories Present                              │ │
│ │                                                         │ │
│ │ [Upload Inspection Photos]                              │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Approval Workflow ───────────────────────────────────┐ │
│ │                                                         │ │
│ │ This transfer requires approval from:                   │ │
│ │ 1. Current Asset Holder: John Doe                      │ │
│ │ 2. Receiving Employee: [Selected User]                 │ │
│ │ 3. Asset Manager: Alice Brown                          │ │
│ │                                                         │ │
│ │ ☐ Send email notifications to all approvers           │ │
│ │ ☐ Send SMS notifications                               │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Cancel] [Save as Draft] [Submit for Approval]             │
│                                                             │
│ ┌─── Recent Transfers ────────────────────────────────────┐ │
│ │ • AST-002: Office Chair → Jane Smith (Approved)        │ │
│ │ • AST-003: Honda City → Unassigned (Pending)           │ │
│ │ • AST-004: iPhone 13 → Bob Wilson (Rejected)           │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- asset_id: ObjectId (required)
- transfer_type: Enum (employee_to_employee, employee_to_store, etc.)
- from_user: ObjectId
- to_user: ObjectId
- from_location: ObjectId
- to_location: ObjectId
- effective_date: Date (required)
- reason: String (required)
- notes: String
- condition_before: String
- condition_after: String
- inspection_checklist: Array
- requires_approval: Boolean
- approvers: Array of ObjectIds
```

---

## 8. Document Management

### 8.1 Document Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                 DOCUMENT MANAGEMENT                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [📁 Upload] [📋 Bulk Upload] [🔍 Advanced Search] [📊 Reports]│
│                                                             │
│ ┌─── Document Overview ───────────────────────────────────┐ │
│ │ Total Documents: 5,247   Active: 4,892   Archived: 355 │ │
│ │ Pending Review: 45      Expired: 28     Missing: 156   │ │
│ │ Storage Used: 2.8GB     Compliance: 94.2%              │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Document Categories ─────────────────────────────────┐ │
│ │ 👤 Employee Documents: 2,156   📄 Contracts: 456       │ │
│ │ 💰 Financial Records: 892      📋 Policies: 234        │ │
│ │ 🏢 Company Documents: 678      📑 Legal: 189           │ │
│ │ 🔧 Asset Documents: 345        📊 Reports: 297         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Quick Filters:                                              │
│ [All] [My Documents] [Pending] [Expiring] [Compliance]     │
│                                                             │
│ Advanced Filters:                                           │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐│
│ │Type [v] ││Status[v]││Dept [v] ││Date [v] ││Size [v] ││
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘│
│                                                             │
│ Search: [Document name, employee, tags...] [🔍]            │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │📄│Document Name    │Type    │Owner      │Modified │Status│ │
│ ├──┼─────────────────┼────────┼───────────┼─────────┼──────┤ │
│ │📄│Aadhar_John_Doe  │Identity│John Doe   │2d ago   │✓Valid│ │
│ │📊│Q3_Sales_Report  │Report  │Jane Smith │1w ago   │✓Active│ │
│ │📋│Employee_Policy  │Policy  │HR Team    │2w ago   │✓Active│ │
│ │💰│Invoice_INV_001  │Finance │Accounts   │3d ago   │✓Paid │ │
│ │🔧│Laptop_Warranty  │Asset   │IT Team    │1m ago   │⚠Expiring│ │
│ │📄│PAN_Alice_Brown  │Identity│Alice Brown│5d ago   │✓Valid│ │
│ │📑│Service_Contract │Legal   │Legal Team │2m ago   │✓Active│ │
│ │📋│Safety_Manual    │Policy  │Safety Team│1m ago   │✓Active│ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Showing 1-8 of 5,247 documents                             │
│ [Previous] [1] [2] [3] ... [656] [Next]                    │
│                                                             │
│ ┌─── Alerts & Reminders ──────────────────────────────────┐ │
│ │ 🔴 28 documents have expired and need renewal           │ │
│ │ 🟡 45 documents are pending verification                │ │
│ │ 🟠 156 mandatory documents are missing                  │ │
│ │ ℹ️ 12 documents are approaching expiry (30 days)       │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 8.2 Document Upload Page
```
┌─────────────────────────────────────────────────────────────┐
│                   DOCUMENT UPLOAD                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ┌─── Upload Method ───────────────────────────────────────┐ │
│ │ ● Single Document Upload                                │ │
│ │ ○ Bulk Document Upload                                  │ │
│ │ ○ Scan from Mobile                                      │ │
│ │ ○ Import from Cloud                                     │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Document Information ────────────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Document Type*  │ │ Category*       │                 │ │
│ │ │ [Identity ▼]    │ │ [Employee ▼]    │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Document Type Options:                                  │ │
│ │ • Identity (Aadhar, PAN, Passport, Voter ID)          │ │
│ │ • Educational (Certificates, Degrees, Marksheets)      │ │
│ │ • Experience (Offer Letter, Relieving Letter)          │ │
│ │ • Financial (Bank Statement, Salary Slip)              │ │
│ │ • Medical (Health Checkup, Insurance)                  │ │
│ │ • Legal (Contracts, Agreements, NOC)                   │ │
│ │ • Asset (Purchase Invoice, Warranty, AMC)              │ │
│ │ • Company (Policies, Procedures, Forms)                │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Document Name*  │ │ Related To      │                 │ │
│ │ │ [____________]  │ │ [Select User ▼] │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Issue Date      │ │ Expiry Date     │                 │ │
│ │ │ [__/__/____]    │ │ [__/__/____]    │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Description/Notes                                   │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Tags (comma separated)                              │ │ │
│ │ │ [important, confidential, employee-onboarding]     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── File Upload ─────────────────────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │                                                     │ │ │
│ │ │         📁 Drag & Drop Files Here                   │ │ │
│ │ │              or                                     │ │ │
│ │ │         [📎 Browse Files]                           │ │ │
│ │ │                                                     │ │ │
│ │ │ Supported formats: PDF, JPG, PNG, DOCX, XLSX       │ │ │
│ │ │ Maximum file size: 10MB per file                    │ │ │
│ │ │ Maximum files: 5 files at once                      │ │ │
│ │ │                                                     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ Selected Files:                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ 📄 aadhar_john_doe.pdf (2.3MB) [✓ Valid] [❌ Remove]│ │ │
│ │ │ 📄 pan_john_doe.jpg (1.8MB) [⚠ Processing] [❌ Remove]│ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Access & Security ───────────────────────────────────┐ │
│ │                                                         │ │
│ │ Access Level:                                           │ │
│ │ ● Private (Only me and HR)                             │ │
│ │ ○ Department (My department only)                       │ │
│ │ ○ Public (All employees)                                │ │
│ │ ○ Custom (Select specific users)                        │ │
│ │                                                         │ │
│ │ Security Options:                                       │ │
│ │ ☐ Password protect document                            │ │
│ │ ☐ Watermark with employee details                      │ │
│ │ ☐ Prevent download/print                               │ │
│ │ ☐ Auto-delete after expiry                             │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Verification & Compliance ───────────────────────────┐ │
│ │                                                         │ │
│ │ ☐ Send for verification to: [HR Manager ▼]            │ │
│ │ ☐ Mark as compliance document                           │ │
│ │ ☐ Set reminder before expiry (30 days)                 │ │
│ │ ☐ Auto-notify related employees                         │ │
│ │                                                         │ │
│ │ Verification Required By:                               │ │
│ │ • Legal Team (for contracts and agreements)            │ │
│ │ • Finance Team (for financial documents)               │ │
│ │ • HR Team (for employee documents)                     │ │
│ │ • IT Team (for technical documents)                    │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Cancel] [Save as Draft] [Upload & Submit]                 │
│                                                             │
│ ┌─── Upload Progress ─────────────────────────────────────┐ │
│ │ File 1: ████████████████████████ 100% Complete         │ │
│ │ File 2: ████████████░░░░░░░░░░░░ 67% Uploading...      │ │
│ │ Overall: ████████████████░░░░░░░░ 83% (2 of 2 files)   │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- document_name: String (required)
- document_type: Enum (identity, educational, experience, etc.)
- category: Enum (employee, company, asset, etc.)
- related_to: ObjectId (user/asset/contract)
- issue_date: Date
- expiry_date: Date
- description: String
- tags: Array of Strings
- file_path: String
- file_size: Number
- mime_type: String
- access_level: Enum (private, department, public, custom)
- is_confidential: Boolean
- requires_verification: Boolean
- verified_by: ObjectId
- compliance_document: Boolean
```

### 8.3 Document Verification Page
```
┌─────────────────────────────────────────────────────────────┐
│                DOCUMENT VERIFICATION                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Document: Aadhar Card - John Doe                           │
│ Uploaded: 12/10/2024 2:30 PM | Status: 🟡 Pending Review  │
│                                                             │
│ ┌─── Document Preview ────────────────────────────────────┐ │
│ │                                                         │ │
│ │ [📄 Document Viewer]                                    │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │                                                     │ │ │
│ │ │                AADHAR CARD                          │ │ │
│ │ │                                                     │ │ │
│ │ │  Name: JOHN DOE                                     │ │ │
│ │ │  DOB: 15/06/1985                                    │ │ │
│ │ │  Aadhar Number: XXXX-XXXX-1234                      │ │ │
│ │ │  Address: 123 Main Street, Mumbai...               │ │ │
│ │ │                                                     │ │ │
│ │ │  [Photo]                    [QR Code]               │ │ │
│ │ │                                                     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ [🔍 Zoom In] [🔍 Zoom Out] [📱 Full Screen] [💾 Download]│ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Verification Checklist ──────────────────────────────┐ │
│ │                                                         │ │
│ │ Document Quality:                                       │ │
│ │ ☐ Image is clear and readable                          │ │
│ │ ☐ All corners visible                                   │ │
│ │ ☐ No tampering or alterations                          │ │
│ │ ☐ Colors appear authentic                               │ │
│ │                                                         │ │
│ │ Content Verification:                                   │ │
│ │ ☐ Name matches employee record                          │ │
│ │ ☐ Date of birth matches                                 │ │
│ │ ☐ Address information present                           │ │
│ │ ☐ Document number visible                               │ │
│ │ ☐ Valid date range (not expired)                       │ │
│ │                                                         │ │
│ │ Security Features:                                      │ │
│ │ ☐ Hologram/Watermark present                           │ │
│ │ ☐ QR code scannable                                     │ │
│ │ ☐ Font and formatting correct                          │ │
│ │ ☐ Government logo visible                               │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Employee Information Match ───────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Document Data   │ │ Employee Record │                 │ │
│ │ ├─────────────────┤ ├─────────────────┤                 │ │
│ │ │ Name: JOHN DOE  │ │ Name: John Doe  │ ✓ Match        │ │
│ │ │ DOB: 15/06/1985 │ │ DOB: 15/06/1985 │ ✓ Match        │ │
│ │ │ Aadhar: XX1234  │ │ Aadhar: XX1234  │ ✓ Match        │ │
│ │ │ Address: Mumbai │ │ Address: Mumbai │ ✓ Match        │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Verification Decision ───────────────────────────────┐ │
│ │                                                         │ │
│ │ Decision:                                               │ │
│ │ ● ✅ Approve - Document is valid and verified          │ │
│ │ ○ ❌ Reject - Document has issues (specify below)      │ │
│ │ ○ ⏸️ Hold - Needs additional information               │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Verification Notes                                  │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ If Rejecting, specify reasons:                          │ │
│ │ ☐ Poor image quality                                   │ │
│ │ ☐ Information mismatch                                  │ │
│ │ ☐ Document appears tampered                            │ │
│ │ ☐ Expired document                                      │ │
│ │ ☐ Incomplete information                                │ │
│ │ ☐ Wrong document type                                   │ │
│ │ ☐ Other (specify in notes)                             │ │
│ │                                                         │ │
│ │ ☐ Send email notification to employee                  │ │
│ │ ☐ Request re-upload with specific instructions         │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Digital Verification (Optional) ──────────────────────┐ │
│ │                                                         │ │
│ │ [🔍 Verify with Government Database]                   │ │
│ │                                                         │ │
│ │ Verification Status: ✅ Verified with UIDAI Database   │ │
│ │ Verification Date: 12/10/2024 3:45 PM                  │ │
│ │ Verification ID: UIDAI-VER-123456789                   │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [🔙 Back to Queue] [💾 Save Draft] [✅ Submit Decision]    │
│                                                             │
│ ┌─── Verification History ─────────────────────────────────┐ │
│ │ • Initial Upload: 12/10/2024 2:30 PM by John Doe       │ │
│ │ • Assigned for Review: 12/10/2024 2:45 PM (Auto)       │ │
│ │ • Review Started: 12/10/2024 3:30 PM by HR Manager     │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Fields:
- verification_status: Enum (pending, approved, rejected, on_hold)
- verified_by: ObjectId
- verification_date: Date
- verification_notes: String
- rejection_reasons: Array of Strings
- quality_score: Number (1-10)
- digital_verification: Boolean
- government_verified: Boolean
- verification_reference: String
```

---

# PART 3: CRM & CUSTOMER ENGAGEMENT

## 9. Customer Management

### 9.1 Customer Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│                  CUSTOMER MANAGEMENT                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [+ Add Customer] [Import] [Export] [Bulk Actions ▼] [Sync] │
│                                                             │
│ ┌─── Customer Overview ───────────────────────────────────┐ │
│ │ Total Customers: 15,247   Active: 14,156   Inactive: 91│ │
│ │ VIP Customers: 234       New This Month: 456           │ │
│ │ Avg CLV: ₹45,600        Loyalty Members: 8,945         │ │
│ │ Family Accounts: 2,134   Birthday Today: 12            │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Quick Stats by Tier ─────────────────────────────────┐ │
│ │ 🥉 Bronze: 8,456 (55.4%)    🥈 Silver: 4,234 (27.8%)  │ │
│ │ 🥇 Gold: 1,890 (12.4%)      💎 Platinum: 667 (4.4%)   │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Quick Filters:                                              │
│ [All] [VIP] [New] [Birthday] [Anniversary] [Due Checkup]   │
│                                                             │
│ Advanced Filters:                                           │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐│
│ │Tier [v] ││Store[v] ││Age [v]  ││Gender[v]││City [v] ││
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘│
│                                                             │
│ Search: [Name, Phone, Email, Customer ID...] [🔍]          │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ID │Name        │Phone      │Tier │Points│Wallet│Last Visit│ │
│ ├───┼────────────┼───────────┼─────┼──────┼──────┼──────────┤ │
│ │001│Rahul Sharma│9876543210 │Gold │2,450 │₹1,200│2 days ago│ │
│ │002│Priya Patel │9876543211 │Silver│1,890│₹800  │1 week ago│ │
│ │003│Amit Kumar  │9876543212 │Bronze│450   │₹0    │2 weeks   │ │
│ │004│Sunita Joshi│9876543213 │Plat. │5,670 │₹2,500│Yesterday │ │
│ │005│Ravi Gupta  │9876543214 │Gold │3,200 │₹600  │3 days ago│ │
│ │006│Meera Singh │9876543215 │Silver│1,200 │₹400  │1 month   │ │
│ │007│Kiran Reddy │9876543216 │Bronze│120   │₹0    │2 months  │ │
│ │008│Pooja Sharma│9876543217 │Gold │2,890 │₹1,100│5 days ago│ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Showing 1-8 of 15,247 customers                            │
│ [Previous] [1] [2] [3] ... [1,906] [Next]                  │
│                                                             │
│ ┌─── Today's Reminders ───────────────────────────────────┐ │
│ │ 🎂 12 customers have birthdays today                    │ │
│ │ 👁️ 45 customers due for eye checkup                     │ │
│ │ 👓 23 contact lens refills due this week                │ │
│ │ 💌 156 customers haven't visited in 6+ months           │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 9.2 Add Customer Page
```
┌─────────────────────────────────────────────────────────────┐
│                     ADD NEW CUSTOMER                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Step 1 of 3: Basic Information                             │
│ ████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 33%         │
│                                                             │
│ ┌─── Personal Details ────────────────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ First Name*     │ │ Last Name*      │                 │ │
│ │ │ [____________]  │ │ [____________]  │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Phone Number*   │ │ Alt Phone       │                 │ │
│ │ │ [+91-_________] │ │ [+91-_________] │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Email           │ │ Date of Birth   │                 │ │
│ │ │ [____________]  │ │ [__/__/____]    │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Gender          │ │ Marital Status  │                 │ │
│ │ │ [Male ▼]        │ │ [Single ▼]      │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Occupation      │ │ Anniversary     │                 │ │
│ │ │ [____________]  │ │ [__/__/____]    │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Address Information ─────────────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Address Line 1*                                     │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Address Line 2                                      │ │ │
│ │ │ [_____________________________________________]     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ City*           │ │ State*          │                 │ │
│ │ │ [____________]  │ │ [Maharashtra▼]  │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Pincode*        │ │ Country         │                 │ │
│ │ │ [______]        │ │ [India_______]  │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─── Store & Source Information ──────────────────────────┐ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Primary Store*  │ │ Source          │                 │ │
│ │ │ [Mumbai Cen. ▼] │ │ [Walk-in ▼]     │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ │ Source Options:                                         │ │
│ │ • Walk-in • Online • Referral • Campaign               │ │
│ │ • Social Media • Google Ads • Facebook • WhatsApp      │ │
│ │                                                         │ │
│ │ ┌─────────────────┐ ┌─────────────────┐                 │ │
│ │ │ Referred By     │ │ Sales Executive │                 │ │
│ │ │ [____________]  │ │ [Select Emp. ▼] │                 │ │
│ │ └─────────────────┘ └─────────────────┘                 │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ [Cancel] [Save Draft] [Next: Preferences & Consents →]     │
└─────────────────────────────────────────────────────────────┘

Fields:
- customer_id: String (auto-generated)
- first_name: String (required)
- last_name: String (required)
- phone: String (required, unique)
- alt_phone: String
- email: String
- date_of_birth: Date
- gender: Enum (Male, Female, Other)
- marital_status: Enum (Single, Married, Divorced, Widowed)
- occupation: String
- anniversary: Date
- address: Object (street, city, state, pincode, country)
- primary_store_id: ObjectId (required)
- source: Enum (walk-in, online, referral, etc.)
- referred_by: String
- sales_executive: ObjectId
```

This is Part 2 of the complete wireframe guide. The document continues with detailed wireframes for all remaining modules. Would you like me to continue with Part 3 covering more CRM modules, Prescription Management, and other sections?
