# 📊 Dashboard Consolidation Plan
## 24 Dashboards → 1 Unified Dynamic Dashboard

---

## 🎯 Goal

**Current Problem:**
- 24 separate dashboard pages (one per role)
- Static, hardcoded dashboards
- Maintenance nightmare
- Doesn't align with dynamic permission-based UI requirement

**Solution:**
- **1 Unified Dynamic Dashboard** (`/dashboard`)
- Widgets/features show/hide based on **permissions**
- **Basic features** (JTS, Attendance, Leaves) always visible
- **Superpower features** show based on permissions
- Future-proof and scalable

---

## 📋 Current 24 Dashboards

### `/dashboard/` folder (18 dashboards):
1. `/dashboard/page.tsx` - Main dashboard (redirects)
2. `/dashboard/admin/page.tsx`
3. `/dashboard/employee/page.tsx`
4. `/dashboard/manager/page.tsx`
5. `/dashboard/finance/page.tsx`
6. `/dashboard/finance-head/page.tsx`
7. `/dashboard/finance-manager/page.tsx`
8. `/dashboard/finance-staff/page.tsx`
9. `/dashboard/hr/page.tsx`
10. `/dashboard/hr-head/page.tsx`
11. `/dashboard/hr-manager/page.tsx`
12. `/dashboard/hr-staff/page.tsx`
13. `/dashboard/inventory-head/page.tsx`
14. `/dashboard/sales-manager/page.tsx`
15. `/dashboard/sales-staff/page.tsx`
16. `/dashboard/store-manager/page.tsx`
17. `/dashboard/store-staff/page.tsx`
18. `/dashboard/superadmin/page.tsx`

### Other dashboard pages (6 dashboards):
19. `/dashboard-overview/page.tsx`
20. `/employee-dashboard/page.tsx`
21. `/customer-dashboard/page.tsx`
22. `/store-dashboard/page.tsx`
23. `/leaves/dashboard/page.tsx`
24. `/monitoring/dashboard/page.tsx`

---

## 🏗️ New Architecture

### Single Unified Dashboard: `/dashboard`

```
/dashboard
├── Always Shows (Basic Features - Constants):
│   ├── JTS (Jobs/Tasks/Status)
│   ├── Attendance
│   └── Leaves
│
└── Dynamic Features (Based on Permissions):
    ├── HR Module (if has HR permissions)
    ├── Finance Module (if has Finance permissions)
    ├── Sales Module (if has Sales permissions)
    ├── Inventory Module (if has Inventory permissions)
    ├── Reports (if has view_reports permission)
    ├── Analytics (if has view_analytics permission)
    └── ... (all other features)
```

---

## 🔄 Migration Strategy

### Phase 1: Create Unified Dashboard ✅
- [x] Create `/dashboard/page.tsx` as main entry point
- [x] Use `DynamicDashboard` component (already exists)
- [x] Permission-based widget rendering

### Phase 2: Update Routing ✅
- [x] Update `RBACService.getUserDashboard()` to return `/dashboard` for all roles
- [x] Update login redirects to `/dashboard`
- [x] Update middleware redirects

### Phase 3: Widget System
- [ ] Create widget registry
- [ ] Define basic widgets (JTS, Attendance, Leaves)
- [ ] Define permission-based widgets
- [ ] Widget configuration system

### Phase 4: Migrate Features
- [ ] Extract unique features from each dashboard
- [ ] Convert to reusable widgets
- [ ] Add permission checks

### Phase 5: Cleanup
- [ ] Remove old dashboard pages
- [ ] Update all internal links
- [ ] Update documentation

---

## 📦 Widget System Design

### Widget Types:

#### 1. **Basic Widgets** (Always Visible)
```typescript
const BASIC_WIDGETS = [
  {
    id: 'jts',
    title: 'Jobs/Tasks/Status',
    component: JTSWidget,
    alwaysVisible: true
  },
  {
    id: 'attendance',
    title: 'Attendance',
    component: AttendanceWidget,
    alwaysVisible: true
  },
  {
    id: 'leaves',
    title: 'Leaves',
    component: LeavesWidget,
    alwaysVisible: true
  }
]
```

#### 2. **Permission-Based Widgets**
```typescript
const PERMISSION_WIDGETS = [
  {
    id: 'hr-dashboard',
    title: 'HR Dashboard',
    component: HRDashboardWidget,
    permission: { module: 'hr', resource: 'dashboard', action: 'view' }
  },
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    component: FinanceDashboardWidget,
    permission: { module: 'finance', resource: 'dashboard', action: 'view' }
  },
  // ... more widgets
]
```

---

## 🔧 Implementation Steps

### Step 1: Update `RBACService.getUserDashboard()`

**Current:**
```typescript
static getUserDashboard(user: User): string {
  const dashboardMap: Record<UserRole, string> = {
    'hr-head': '/dashboard/hr-head',
    'finance-head': '/dashboard/finance-head',
    // ... 24 different routes
  };
  return dashboardMap[user.role] || '/dashboard';
}
```

**New:**
```typescript
static getUserDashboard(user: User): string {
  // All roles go to unified dashboard
  // Widgets will be filtered based on permissions
  return '/dashboard';
}
```

### Step 2: Create Widget Registry

```typescript
// packages/shared/src/services/dashboard/widget-registry.ts

export interface DashboardWidget {
  id: string
  title: string
  description?: string
  component: React.ComponentType<any>
  alwaysVisible?: boolean
  permission?: {
    module: string
    resource: string
    action: string
  }
  order?: number
  category?: 'basic' | 'module' | 'analytics' | 'reports'
}

export class WidgetRegistry {
  private static widgets: DashboardWidget[] = []

  static register(widget: DashboardWidget) {
    this.widgets.push(widget)
  }

  static getWidgetsForUser(user: User): DashboardWidget[] {
    return this.widgets.filter(widget => {
      // Always show basic widgets
      if (widget.alwaysVisible) return true
      
      // Check permissions for others
      if (widget.permission) {
        return RBACService.hasPermission(
          user,
          widget.permission.module,
          widget.permission.resource,
          widget.permission.action
        )
      }
      
      return false
    }).sort((a, b) => (a.order || 0) - (b.order || 0))
  }
}
```

### Step 3: Update `/dashboard/page.tsx`

```typescript
export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const widgets = WidgetRegistry.getWidgetsForUser(user)

  if (loading) return <LoadingSpinner />
  if (!isAuthenticated) return <Redirect to="/auth/login" />

  return (
    <DynamicDashboard user={user} widgets={widgets} />
  )
}
```

### Step 4: Create Widget Components

Extract features from old dashboards into reusable widgets:

```typescript
// Basic Widgets
- JTSWidget.tsx
- AttendanceWidget.tsx
- LeavesWidget.tsx

// Module Widgets
- HRDashboardWidget.tsx
- FinanceDashboardWidget.tsx
- SalesDashboardWidget.tsx
// ... etc
```

---

## 📁 File Structure After Migration

```
packages/shell/app/
├── dashboard/
│   └── page.tsx                    # ✅ Unified dashboard (ONE file)
│
├── employee-dashboard/
│   └── page.tsx                    # ❌ DELETE (merge into /dashboard)
│
├── customer-dashboard/
│   └── page.tsx                    # ❌ DELETE (merge into /dashboard)
│
├── store-dashboard/
│   └── page.tsx                    # ❌ DELETE (merge into /dashboard)
│
├── dashboard-overview/
│   └── page.tsx                    # ❌ DELETE (merge into /dashboard)
│
└── components/
    └── dashboard/
        ├── DynamicDashboard.tsx    # ✅ Main dashboard component
        └── widgets/
            ├── BasicWidgets/
            │   ├── JTSWidget.tsx
            │   ├── AttendanceWidget.tsx
            │   └── LeavesWidget.tsx
            └── ModuleWidgets/
                ├── HRWidget.tsx
                ├── FinanceWidget.tsx
                └── ...
```

---

## ✅ Benefits

1. **Single Source of Truth**: One dashboard, all features
2. **Dynamic UI**: Features show/hide based on permissions
3. **Easy Maintenance**: Update once, works for all roles
4. **Scalable**: Add new widgets without creating new dashboards
5. **Future-Proof**: Aligns with your permission-based architecture
6. **Better UX**: Consistent experience across all roles

---

## 🚀 Migration Checklist

### Phase 1: Setup ✅
- [x] Create unified dashboard structure
- [x] Create widget registry system
- [x] Update routing logic

### Phase 2: Widget Creation
- [ ] Create basic widgets (JTS, Attendance, Leaves)
- [ ] Extract features from old dashboards
- [ ] Convert to widget components
- [ ] Add permission checks

### Phase 3: Testing
- [ ] Test with different roles
- [ ] Verify permissions work correctly
- [ ] Test basic features (always visible)
- [ ] Test dynamic features (permission-based)

### Phase 4: Cleanup
- [ ] Remove old dashboard pages
- [ ] Update all redirects
- [ ] Update internal links
- [ ] Update documentation

### Phase 5: Deployment
- [ ] Deploy to staging
- [ ] User acceptance testing
- [ ] Deploy to production
- [ ] Monitor for issues

---

## 📝 Next Steps

1. **Create Widget Registry** - Central system for managing widgets
2. **Create Basic Widgets** - JTS, Attendance, Leaves (always visible)
3. **Extract Features** - From old dashboards to widgets
4. **Update Routing** - All roles → `/dashboard`
5. **Test & Deploy** - Verify everything works

---

## 🎯 Result

**Before:** 24 separate dashboard files
**After:** 1 unified dashboard + widget system

**Maintenance:** Update once, works everywhere
**Scalability:** Add widgets, not dashboards
**User Experience:** Consistent, permission-based UI

