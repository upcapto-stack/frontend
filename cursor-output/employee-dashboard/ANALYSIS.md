# Employee Dashboard Integration - Automated Code Analysis

**Generated:** 2024-01-20  
**Status:** ✅ Scan Complete | 🔄 Generation In Progress

---

## Executive Summary

This analysis covers the complete frontend workspace for integrating a widget-driven Employee Dashboard into the Shell application. The dashboard will integrate Attendance, Time Tracking, Roster, JTS Tasks, Leave, Performance, and Payroll preview widgets while preserving existing SuperAdmin and Tenant/Admin dashboards.

**Key Findings:**
- ✅ Shell location: `packages/shell/`
- ✅ HRMS MFE: `packages/hrms-mfe/` (contains attendance, time tracking, roster, tasks, leaves, performance, payroll pages)
- ✅ Shared library: `packages/shared/` (UI components, services, hooks)
- ✅ Module Federation: Configured via `@module-federation/nextjs-mf`
- ✅ React Query: Available (`@tanstack/react-query@^5.90.2`)
- ✅ Socket.IO: Available for real-time features
- ⚠️ Widget Registry: Exists but needs employee-specific widgets
- ⚠️ Drag/Drop: Not implemented - needs to be added
- ⚠️ Widget Layout Persistence: Not implemented - needs localStorage integration

---

## Architecture Overview

### 1. Shell Application (`packages/shell/`)
- **Location:** `/packages/shell/`
- **Framework:** Next.js 15.5.3 (App Router)
- **Port:** 3000
- **Key Files:**
  - `app/dashboard/page.tsx` - Main dashboard entry (role-aware routing)
  - `components/dashboard/DynamicDashboard.tsx` - Current dashboard component (needs enhancement)
  - `components/layout/Layout.tsx` - Main layout wrapper
  - `hooks/useAuth.ts` - Authentication hook
  - `hooks/useSocket.ts` - WebSocket connection hook
  - `lib/auth-service.ts` - Auth service with JWT support
  - `lib/microservice-urls.ts` - Microservice URL helpers

### 2. HRMS Micro-Frontend (`packages/hrms-mfe/`)
- **Location:** `/packages/hrms-mfe/`
- **Port:** 3002
- **Key Pages Inspected:**
  - `app/attendance/page.tsx` - Employee-centric attendance page (role-based)
  - `app/my-workday/page.tsx` - Unified workday page (attendance + time tracking + tasks)
  - `app/roster/page.tsx` - Roster management
  - `app/tasks/page.tsx` - JTS tasks list
  - `app/tasks/board/page.tsx` - Task board (Kanban)
  - `app/leaves/dashboard/page.tsx` - Leave dashboard
  - `app/performance/page.tsx` - Performance reviews
  - `app/payroll/payslips/page.tsx` - Payslip management

### 3. Shared Package (`packages/shared/`)
- **Location:** `/packages/shared/src/`
- **Key Components:**
  - `components/ui/` - shadcn/ui components (Card, Button, Badge, Input, etc.)
  - `services/dashboard/widget-registry.ts` - Widget registry system
  - `hooks/useOptimizedFetch.ts` - Optimized fetch hook with caching
  - `lib/rbac.ts` - RBAC service for permissions

### 4. Module Federation Status
- ✅ Configured in `next.config.js` via `@module-federation/nextjs-mf@^8.0.0`
- ✅ Shell acts as host, HRMS/CRM/Inventory/Financial/Sales as remotes
- ✅ Cross-module navigation via `@etelios/shared/components/navigation/CrossModuleLink`

---

## Inspected Files Related to Dashboard Integration

### Attendance & Time Tracking
- ✅ `packages/hrms-mfe/app/attendance/page.tsx` - Employee attendance view (role-based)
- ✅ `packages/hrms-mfe/app/my-workday/page.tsx` - Unified workday (attendance + timer + tasks)
- ✅ `packages/hrms-mfe/app/hr/time-tracking/page.tsx` - Time tracking admin view
- ✅ `packages/hrms-mfe/app/api/workday/unified/route.ts` - Unified workday API

### Roster
- ✅ `packages/hrms-mfe/app/roster/page.tsx` - Roster management
- ✅ `packages/hrms-mfe/app/roster/unified/page.tsx` - Unified roster dashboard
- ✅ `packages/hrms-mfe/app/roster/workforce/components/RosterTab.tsx` - Roster tab component

### JTS Tasks
- ✅ `packages/hrms-mfe/app/tasks/page.tsx` - Tasks list
- ✅ `packages/hrms-mfe/app/tasks/board/page.tsx` - Task board (Kanban)
- ✅ `packages/hrms-mfe/app/tasks/[id]/page.tsx` - Task detail with timer
- ✅ `packages/hrms-mfe/lib/api/jts-client.ts` - JTS API client

### Leaves
- ✅ `packages/hrms-mfe/app/leaves/dashboard/page.tsx` - Leave dashboard
- ✅ `packages/hrms-mfe/app/leaves/balance/page.tsx` - Leave balance
- ✅ `packages/hrms-mfe/app/leaves/apply/page.tsx` - Apply leave

### Performance
- ✅ `packages/hrms-mfe/app/performance/page.tsx` - Performance dashboard
- ✅ `packages/hrms-mfe/app/performance/reviews/page.tsx` - Performance reviews
- ✅ `packages/hrms-mfe/lib/types/review.types.ts` - Performance review types

### Payroll
- ✅ `packages/hrms-mfe/app/payroll/payslips/page.tsx` - Payslip management
- ✅ `packages/hrms-mfe/app/payroll/payslips/preview/page.tsx` - Payslip preview
- ✅ `packages/hrms-mfe/components/RealTimeDeductions.tsx` - Real-time deductions component

### Dashboard & Widgets
- ✅ `packages/shell/app/dashboard/page.tsx` - Main dashboard entry
- ✅ `packages/shell/components/dashboard/DynamicDashboard.tsx` - Current dashboard component
- ✅ `packages/shared/src/services/dashboard/widget-registry.ts` - Widget registry
- ⚠️ Widget components: **NOT FOUND** - Need to be created

### Authentication & RBAC
- ✅ `packages/shell/hooks/useAuth.ts` - Auth hook
- ✅ `packages/shell/lib/auth-service.ts` - Auth service
- ✅ `packages/shell/lib/rbac.ts` - RBAC service
- ✅ `packages/shared/src/lib/rbac.ts` - Shared RBAC types

### API Utilities
- ✅ `packages/hrms-mfe/lib/api-utils.ts` - Safe fetch utilities
- ✅ `packages/hrms-mfe/lib/api-config.ts` - API configuration
- ⚠️ Shell API utils: **NOT FOUND** - Need to create or use HRMS version

### WebSocket/Real-time
- ✅ `packages/shell/hooks/useSocket.ts` - Socket.IO hook
- ✅ `packages/hrms-mfe/components/RealTimeDeductions.tsx` - Real-time deductions example
- ✅ `packages/shell/context/NotificationContext.tsx` - Notification context

---

## TypeScript & Lint Configuration

### TypeScript Config
- ✅ Root: `tsconfig.json`
- ✅ Shell: `packages/shell/tsconfig.json`
- ✅ Shared: `packages/shared/tsconfig.json`
- ✅ HRMS: `packages/hrms-mfe/tsconfig.json`

### ESLint Config
- ✅ Root: `eslint.config.mjs`
- ✅ Shell: Uses Next.js ESLint config
- ⚠️ No blocking lint errors detected in scan

### Build Configuration
- ✅ Next.js 15.5.3 with App Router
- ✅ Webpack configured for module federation
- ✅ Path aliases: `@/` → `packages/shell/`, `@etelios/shared` → `packages/shared/src/`

---

## Runtime/Build Gaps

### Blocking Issues
1. ❌ **Widget Components Missing** - No employee-specific widget components exist
2. ❌ **Widget Renderer Missing** - No drag/drop widget renderer
3. ❌ **Widget Config Hook Missing** - No hook for widget layout persistence
4. ❌ **Workforce API Wrapper Missing** - No unified API wrapper for workforce endpoints
5. ❌ **Mock Provider Missing** - No mock provider for local development

### Non-Blocking Issues
1. ⚠️ **API Utils in Shell** - Shell doesn't have its own `api-utils.ts`, should use HRMS version or create shared one
2. ⚠️ **Widget Layout Persistence** - localStorage integration needed
3. ⚠️ **Drag/Drop Library** - Need to add `react-grid-layout` or similar
4. ⚠️ **React Query Integration** - Available but not used in dashboard components

---

## Dependencies Available

### Core
- ✅ React 19.1.0
- ✅ Next.js 15.5.3
- ✅ TypeScript 5.x

### UI Libraries
- ✅ Tailwind CSS 3.4.0
- ✅ shadcn/ui components (via `@etelios/shared`)
- ✅ Lucide React 0.460.0 (icons)
- ✅ Radix UI components

### Data Fetching
- ✅ `@tanstack/react-query@^5.90.2` - Available but not used
- ✅ `axios@^1.12.2` - Available

### Real-time
- ✅ Socket.IO client (via `useSocket` hook)

### State Management
- ✅ Zustand 5.0.2 (in shared package)
- ✅ React hooks (useState, useEffect, etc.)

### Testing
- ✅ Jest 30.1.3
- ✅ `@testing-library/react@^16.3.0`
- ✅ `@testing-library/jest-dom@^6.8.0`
- ⚠️ Playwright: Not found in root, may need to add

---

## Widget Requirements Analysis

### Required Widgets (Employee-Centric)
1. **CheckInWidget** - Check-in/out with GPS/QR validation
2. **ActiveTimerWidget** - Start/pause/stop timer, idle detection
3. **TodayTasksWidget** - JTS tasks list with quick actions
4. **PayrollPreviewWidget** - Real-time deductions preview
5. **LeaveBalanceWidget** - Leave balance and quick apply
6. **NotificationsWidget** - Real-time notifications
7. **PerformanceMiniCard** - Performance score and goals
8. **MyProfileQuick** - Quick profile card

### Widget Features Needed
- ✅ Dynamic imports (Next.js `dynamic()`)
- ✅ Error boundaries
- ✅ Loading states (skeleton UI)
- ✅ Optimistic UI updates
- ✅ Real-time updates (WebSocket)
- ❌ Drag/drop reordering (needs implementation)
- ❌ Hide/show widgets (needs implementation)
- ❌ Layout persistence (needs localStorage)

---

## API Endpoints Required

### Attendance
- `GET /api/attendance?employeeId={id}&date={date}` - Get attendance
- `POST /api/attendance` - Check in
- `PATCH /api/attendance/{id}` - Check out
- `GET /api/attendance/stats?employeeId={id}` - Attendance stats

### Time Tracking
- `GET /api/time-tracking?employeeId={id}&date={date}` - Get time entries
- `POST /api/time-tracking/start` - Start timer
- `POST /api/time-tracking/{id}/stop` - Stop timer
- `POST /api/time-tracking/{id}/pause` - Pause timer

### Roster
- `GET /api/roster?employeeId={id}&date={date}` - Get roster
- `GET /api/roster/upcoming?employeeId={id}` - Upcoming shifts

### JTS Tasks
- `GET /api/tasks?employeeId={id}&status={status}` - Get tasks
- `POST /api/tasks/{id}/accept` - Accept task
- `POST /api/tasks/{id}/start-timer` - Start task timer

### Leaves
- `GET /api/leaves/balance?employeeId={id}` - Leave balance
- `GET /api/leaves/applications?employeeId={id}` - Leave applications
- `POST /api/leaves/apply` - Apply leave

### Performance
- `GET /api/performance/employee/{id}` - Employee performance
- `GET /api/performance/goals?employeeId={id}` - Performance goals

### Payroll
- `GET /api/payroll/preview?employeeId={id}` - Payroll preview
- `GET /api/payroll/deductions?employeeId={id}` - Deductions

---

## WebSocket Events Required

### Attendance Events
- `attendance.checked_in` - Employee checked in
- `attendance.checked_out` - Employee checked out
- `attendance.status_changed` - Attendance status changed

### Time Tracking Events
- `time_tracking.started` - Timer started
- `time_tracking.stopped` - Timer stopped
- `time_tracking.paused` - Timer paused
- `time_tracking.idle` - User idle detected

### Task Events
- `task.assigned` - New task assigned
- `task.started` - Task started
- `task.completed` - Task completed
- `task.updated` - Task updated

### Payroll Events
- `payroll.update` - Payroll data updated
- `payroll.deduction_added` - New deduction added

### Leave Events
- `leave.balance_updated` - Leave balance updated
- `leave.application_status_changed` - Leave application status changed

### Notification Events
- `notification.*` - All notification events

---

## Next Steps

1. ✅ **Analysis Complete** - This document
2. 🔄 **Generate Widget Components** - Create all 8 employee widgets
3. 🔄 **Create WidgetRenderer** - Drag/drop layout system
4. 🔄 **Create Hooks** - useWidgetConfig, useWorkforceSocket
5. 🔄 **Create Mock Provider** - WorkforceMockProvider
6. 🔄 **Create API Wrapper** - workforceApi.ts
7. 🔄 **Create Tests** - Jest + Playwright
8. 🔄 **Create Documentation** - CHANGES, API contracts, QA checklist

---

## Risk Assessment

### High Risk
- ⚠️ **Backend API Availability** - Some endpoints may not exist, marked as `BLOCKER — BACKEND NEEDED`
- ⚠️ **WebSocket Server** - Real-time features require WebSocket server

### Medium Risk
- ⚠️ **Performance** - Widget rendering with 8+ widgets may impact performance (mitigated with dynamic imports)
- ⚠️ **State Management** - Complex state across widgets (mitigated with React Query)

### Low Risk
- ✅ **TypeScript Compatibility** - All code will be TypeScript-compliant
- ✅ **Component Reuse** - Reusing existing shared components
- ✅ **Theme Consistency** - Using existing Tailwind classes

---

**End of Analysis**

