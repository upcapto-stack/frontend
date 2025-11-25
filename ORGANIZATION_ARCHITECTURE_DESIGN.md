# 🏗️ Organization Architecture Design
## Department → Org Hierarchy → Employee Onboarding Integration

## 📋 Current State Analysis

### Existing Features:
1. **Department Creation** (`/hr/departments/create`)
   - Fields: name, code, manager (string), location, phone, email, budget, status
   - Issue: Manager is just a string, not linked to Employee

2. **Org Hierarchy** (`/hr/org-chart`)
   - Builds from: Employee.reportingManager/reportingManagerId
   - Uses: Employee.department
   - Issue: Doesn't consider Department structure

3. **Employee Onboarding** (`/employees/onboarding/step2`)
   - Fields: department, reporting_manager_id, reporting_manager_name
   - Issue: No validation if manager exists or belongs to department

---

## 🎯 Future-Proof Architecture Design

### Core Principle: **Single Source of Truth**

```
┌─────────────────────────────────────────────────────────────┐
│                    ORGANIZATION STRUCTURE                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐         ┌──────────────┐                 │
│  │  DEPARTMENT  │────────▶│   EMPLOYEE   │                 │
│  │              │          │              │                 │
│  │ - id         │          │ - id         │                 │
│  │ - name       │          │ - employeeId │                 │
│  │ - code       │          │ - name       │                 │
│  │ - managerId  │◀─────────│ - departmentId│                │
│  │ - parentDept │          │ - managerId  │                 │
│  │ - status     │          │ - role       │                 │
│  └──────────────┘          │ - status     │                 │
│         │                  └──────────────┘                 │
│         │                           │                        │
│         │                           │                        │
│         └───────────┬───────────────┘                        │
│                     │                                        │
│                     ▼                                        │
│            ┌─────────────────┐                              │
│            │  ORG HIERARCHY  │                              │
│            │   (Computed)    │                              │
│            │                 │                              │
│            │ - Department    │                              │
│            │   Hierarchy     │                              │
│            │ - Employee      │                              │
│            │   Hierarchy     │                              │
│            │ - Combined View │                              │
│            └─────────────────┘                              │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔗 Data Model Relationships

### 1. Department Model
```typescript
interface Department {
  id: string
  name: string
  code: string
  managerId?: string          // ✅ Employee ID (not name)
  manager?: Employee          // ✅ Populated from managerId
  parentDepartmentId?: string // ✅ For nested departments
  parentDepartment?: Department
  location?: string
  phone?: string
  email?: string
  established?: string
  description?: string
  budget?: number
  status: 'Active' | 'Inactive'
  employeeCount?: number      // ✅ Computed
  createdAt: string
  updatedAt: string
}
```

### 2. Employee Model (Enhanced)
```typescript
interface Employee {
  id: string
  employeeId: string
  name: string
  email: string
  phone?: string
  
  // ✅ Department Relationship
  departmentId: string        // ✅ Required - FK to Department
  department?: Department     // ✅ Populated
  
  // ✅ Hierarchy Relationship
  reportingManagerId?: string // ✅ Employee ID (not name)
  reportingManager?: Employee // ✅ Populated
  
  // ✅ Role & Permissions
  role: UserRole
  permissions: Permission[]
  customPermissions?: CustomPermission[]
  
  // ✅ Work Details
  designation: string
  joiningDate: string
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
  
  // ✅ Location
  workLocation?: {
    storeId?: string
    city?: string
    state?: string
  }
  
  // ✅ Hierarchy Metadata (Computed)
  level?: number              // ✅ Hierarchy level
  directReports?: number      // ✅ Count of direct reports
  totalTeamSize?: number      // ✅ Total team size (recursive)
  
  createdAt: string
  updatedAt: string
}
```

### 3. Organization Hierarchy Service
```typescript
class OrganizationService {
  // ✅ Build complete hierarchy (Department + Employee)
  static buildCompleteHierarchy(): OrgHierarchy {
    // 1. Build Department Hierarchy
    // 2. Build Employee Hierarchy within Departments
    // 3. Merge both hierarchies
    // 4. Validate relationships
  }
  
  // ✅ Validate Department Manager
  static validateDepartmentManager(
    departmentId: string, 
    managerId: string
  ): ValidationResult {
    // Check: Manager exists
    // Check: Manager belongs to department (or can manage it)
    // Check: Manager has appropriate role
  }
  
  // ✅ Validate Employee Reporting Manager
  static validateReportingManager(
    employeeId: string,
    managerId: string,
    departmentId: string
  ): ValidationResult {
    // Check: Manager exists
    // Check: Manager is in same department OR has cross-dept permission
    // Check: No circular references
    // Check: Hierarchy level is valid
  }
  
  // ✅ Auto-assign Department Manager
  static autoAssignDepartmentManager(
    departmentId: string
  ): Employee | null {
    // Find highest role employee in department
    // Auto-assign as manager if no manager set
  }
  
  // ✅ Get Department Employees
  static getDepartmentEmployees(
    departmentId: string,
    includeSubDepartments: boolean = false
  ): Employee[] {
    // Get all employees in department
    // Optionally include sub-departments
  }
  
  // ✅ Get Manager's Team
  static getManagerTeam(managerId: string): Employee[] {
    // Get direct reports
    // Optionally get all nested reports
  }
  
  // ✅ Check Circular Reference
  static checkCircularReference(
    employeeId: string,
    managerId: string
  ): boolean {
    // Prevent: A manages B, B manages A
    // Prevent: A manages B, B manages C, C manages A
  }
}
```

---

## 🔄 Integration Flow

### Flow 1: Department Creation → Auto Hierarchy Update
```
1. Create Department
   ↓
2. If managerId provided:
   - Validate manager exists
   - Validate manager can be department head
   - Assign manager to department
   ↓
3. Update Org Hierarchy Cache
   ↓
4. Notify relevant employees
```

### Flow 2: Employee Onboarding → Auto Hierarchy Integration
```
1. Employee Onboarding Step 2:
   - Select Department (required)
   - Select Reporting Manager (optional)
   ↓
2. Validation:
   - Department exists and is Active
   - If manager provided:
     * Manager exists
     * Manager is in same department (or has permission)
     * No circular reference
   ↓
3. Auto-assignments:
   - If no manager: Check if department has manager
   - If department manager exists: Suggest as default
   - If no department manager: Employee becomes root
   ↓
4. Create Employee Record:
   - Set departmentId
   - Set reportingManagerId
   - Set role based on department/designation
   ↓
5. Update Org Hierarchy
   ↓
6. Trigger Onboarding Workflow
```

### Flow 3: Org Chart → Real-time Updates
```
1. Org Chart View:
   - Fetch Departments (with managers)
   - Fetch Employees (with relationships)
   ↓
2. Build Combined Hierarchy:
   - Department Level (if show departments)
   - Employee Level (within departments)
   ↓
3. Real-time Updates:
   - When department created/updated
   - When employee onboarded/updated
   - When manager changed
   ↓
4. Cache Invalidation:
   - Clear org chart cache
   - Rebuild hierarchy
```

---

## 🛡️ Validation Rules

### Department Creation:
1. ✅ Department code must be unique
2. ✅ Manager (if provided) must be valid Employee ID
3. ✅ Manager must have appropriate role (hr-head, manager, etc.)
4. ✅ Parent department (if provided) must exist
5. ✅ No circular department references

### Employee Onboarding:
1. ✅ Department must exist and be Active
2. ✅ Reporting Manager (if provided):
   - Must exist
   - Must be in same department OR have cross-dept permission
   - Must have higher hierarchy level
   - No circular references
3. ✅ Employee ID must be unique
4. ✅ Email must be unique

### Org Hierarchy:
1. ✅ All employees must have valid departmentId
2. ✅ All reportingManagerId must reference valid employees
3. ✅ No circular manager relationships
4. ✅ Department managers must be employees in that department

---

## 📦 Service Layer Architecture

### File Structure:
```
packages/shared/src/services/
├── organization/
│   ├── department.service.ts      # Department CRUD + validation
│   ├── employee.service.ts        # Employee CRUD + validation
│   ├── hierarchy.service.ts       # Hierarchy building + validation
│   ├── relationship.service.ts    # Relationship management
│   └── index.ts                   # Exports
├── validation/
│   ├── department.validator.ts    # Department validation rules
│   ├── employee.validator.ts      # Employee validation rules
│   └── hierarchy.validator.ts     # Hierarchy validation rules
└── cache/
    ├── org-cache.service.ts       # Cache management
    └── cache-invalidation.ts      # Auto cache invalidation
```

---

## 🔄 Event-Driven Updates

### Events to Handle:
1. **Department Created** → Update org chart cache
2. **Department Updated** → Update org chart cache
3. **Department Manager Changed** → Update employee relationships
4. **Employee Created** → Update org chart cache
5. **Employee Department Changed** → Rebuild hierarchy
6. **Employee Manager Changed** → Rebuild hierarchy
7. **Employee Deleted** → Update manager's directReports count

### Cache Strategy:
```typescript
// Cache Keys
const CACHE_KEYS = {
  departments: 'org:departments',
  employees: 'org:employees',
  hierarchy: 'org:hierarchy',
  departmentEmployees: (deptId: string) => `org:dept:${deptId}:employees`,
  managerTeam: (managerId: string) => `org:manager:${managerId}:team`
}

// Auto Invalidation
- Department CRUD → Invalidate: departments, hierarchy, departmentEmployees
- Employee CRUD → Invalidate: employees, hierarchy, managerTeam, departmentEmployees
```

---

## 🎨 UI Integration Points

### 1. Department Creation Form:
```typescript
// Enhanced with Employee Selector
<Select name="managerId">
  <SelectTrigger>
    <SelectValue placeholder="Select Department Manager" />
  </SelectTrigger>
  <SelectContent>
    {/* Fetch employees with manager/head roles */}
    {eligibleManagers.map(emp => (
      <SelectItem value={emp.id}>
        {emp.name} - {emp.designation}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
```

### 2. Employee Onboarding Step 2:
```typescript
// Enhanced with Smart Suggestions
1. Select Department → Auto-load department manager
2. Reporting Manager dropdown:
   - Show department manager as first option
   - Show other managers in same department
   - Show managers with cross-dept permission
   - Validate selection in real-time
```

### 3. Org Chart:
```typescript
// Enhanced with Department View
<Tabs>
  <TabsTrigger value="employees">Employee Hierarchy</TabsTrigger>
  <TabsTrigger value="departments">Department Structure</TabsTrigger>
  <TabsTrigger value="combined">Combined View</TabsTrigger>
</Tabs>
```

---

## ✅ Benefits of This Architecture

1. **Single Source of Truth**: All relationships in one place
2. **Data Consistency**: Validation ensures no orphaned records
3. **Auto-Updates**: Changes propagate automatically
4. **Future-Proof**: Easy to add:
   - Sub-departments
   - Matrix reporting
   - Multiple managers
   - Department budgets
   - Cost centers
5. **Performance**: Caching reduces database queries
6. **Maintainability**: Clear separation of concerns

---

## 🚀 Implementation Priority

### Phase 1: Core Relationships (Week 1)
- [ ] Update Department model: managerId (Employee ID)
- [ ] Update Employee model: departmentId (required), reportingManagerId
- [ ] Create OrganizationService
- [ ] Add validation rules

### Phase 2: Integration (Week 2)
- [ ] Update Department Creation form
- [ ] Update Employee Onboarding Step 2
- [ ] Add real-time validation
- [ ] Implement cache layer

### Phase 3: Org Chart Enhancement (Week 3)
- [ ] Update Org Chart to use new service
- [ ] Add Department view
- [ ] Add Combined view
- [ ] Real-time updates

### Phase 4: Advanced Features (Week 4)
- [ ] Sub-departments support
- [ ] Matrix reporting
- [ ] Department budgets
- [ ] Analytics & reporting

---

## 📝 Next Steps

1. Review this architecture
2. Create shared service layer
3. Update existing forms
4. Add validation
5. Implement caching
6. Test integration flows

