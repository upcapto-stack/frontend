# 📱 Attendance System - Frontend Implementation Plan

**Document Purpose:** Frontend implementation checklist with backend API contracts for alignment verification.

**Created:** March 6, 2026  
**Status:** Planning Phase

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Current State Analysis](#current-state-analysis)
3. [Implementation Phases](#implementation-phases)
4. [API Contracts (Backend Alignment Check)](#api-contracts-backend-alignment-check)
5. [File Changes Summary](#file-changes-summary)
6. [Testing Checklist](#testing-checklist)
7. [Backend Alignment Checklist](#backend-alignment-checklist)

---

## 🎯 Executive Summary

### What We're Building
Enhanced attendance system with:
- ✅ Geofence tracking with 10-minute grace period
- ✅ 10-hour minimum work rule
- ✅ Auto clock-out (geofence violation / 10 hours complete)
- ✅ Multiple sessions per day support
- ✅ Logout reason tracking (manual/auto_geofence/system)

### Current vs Target

| Feature | Current State | Target State |
|---------|--------------|--------------|
| Clock In/Out | ✅ Working | ✅ Keep |
| isClockedIn State | ✅ Working | ✅ Keep |
| Geofence Tracking | ❌ Missing | 🎯 Add |
| Grace Period (10 min) | ❌ Missing | 🎯 Add |
| Auto Clock-Out | ❌ Missing | 🎯 Add |
| Multiple Sessions | ❌ Missing | 🎯 Add |
| 10-Hour Rule Display | ❌ Missing | 🎯 Add |
| Logout Reason | ❌ Missing | 🎯 Add |

---

## 📊 Current State Analysis

### Existing Files & Their Purpose

```
packages/shell/
├── app/
│   ├── api/attendance/
│   │   ├── check-in/route.ts      ← Clock in API proxy
│   │   ├── check-out/route.ts     ← Clock out API proxy
│   │   ├── today/route.ts         ← Today's attendance API proxy
│   │   ├── stats/route.ts         ← Attendance stats API proxy
│   │   └── [id]/route.ts          ← Single record PATCH
│   └── dashboard/
│       └── page.tsx               ← Main dashboard (Punch In/Out button)
├── lib/api/
│   └── workforceApi.ts            ← API client functions
└── widgets/
    └── CheckInWidget.tsx          ← Alternate check-in UI

packages/hrms-mfe/
├── app/
│   ├── attendance/
│   │   ├── page.tsx               ← Attendance dashboard
│   │   └── AttendanceDashboardClient.tsx
│   └── api/attendance/
│       └── settings/route.ts      ← Attendance settings
└── app/stores/
    └── page.tsx                   ← Store geofence config
```

### Current API Flow

```
┌─────────────┐     ┌─────────────────┐     ┌─────────────┐
│  Dashboard  │────▶│  Shell API      │────▶│  Backend    │
│  (Frontend) │     │  (Next.js)      │     │  (K8s)      │
└─────────────┘     └─────────────────┘     └─────────────┘
     │                     │
     │ workforceApi.       │ Proxy to:
     │ checkIn()           │ /attendance/clock-in
     │ checkOut()          │ /attendance/clock-out
     │ getTodayAttendance()│ /attendance/today
```

---

## 🚀 Implementation Phases

### Phase 1: Types & Interfaces
**Priority:** High | **Effort:** Low | **Backend Dependency:** None

Create TypeScript interfaces for new features.

**New File:** `packages/shell/types/attendance.ts`

```typescript
// ============================================
// ATTENDANCE TYPES - Frontend Implementation
// ============================================

/**
 * Single attendance session within a day.
 * Employee can have multiple sessions per day.
 */
export interface AttendanceSession {
  id: string;
  checkInTime: string;              // ISO timestamp
  checkOutTime: string | null;      // null if session is active
  duration: number;                 // Duration in minutes
  logoutReason: LogoutReason | null;
  isGeofenceViolation: boolean;
}

/**
 * Reason for clock-out
 */
export type LogoutReason = 'manual' | 'auto_geofence' | 'system';

/**
 * Today's attendance response from /api/attendance/today
 */
export interface TodayAttendanceResponse {
  id: string;
  employeeId: string;
  employeeName?: string;
  date: string;                     // YYYY-MM-DD
  
  // Current state
  isClockedIn: boolean;
  
  // Legacy fields (single session - backward compatible)
  checkIn?: string | { time: string; location?: any };
  checkOut?: string | { time: string; location?: any };
  
  // NEW: Multiple sessions support
  sessions?: AttendanceSession[];
  
  // NEW: Aggregated hours across all sessions
  totalHoursToday?: number;
  
  // Status based on 10-hour rule
  status: 'present' | 'absent' | 'late' | 'on_leave' | null;
  
  // NEW: Geofence tracking
  isWithinGeofence?: boolean;
  gracePeriodRemaining?: number;    // Seconds remaining (null if not in grace period)
  geofence_violation_start_time?: string;
  geofence_grace_period_end_time?: string;
  
  // Store info
  storeId?: string;
  storeCode?: string;
}

/**
 * Track location API response
 */
export interface TrackLocationResponse {
  success: boolean;
  data: {
    action: 'none' | 'warning' | 'logout';
    withinGeofence: boolean;
    gracePeriodRemaining?: number;  // Minutes remaining
    distance?: number;              // Meters from geofence center
    message?: string;
    
    // If action === 'logout'
    logout_reason?: LogoutReason;
  };
}

/**
 * Clock-out response with 10-hour rule
 */
export interface ClockOutResponse {
  success: boolean;
  data: {
    _id: string;
    employee_id: string;
    check_in_time: string;
    check_out_time: string;
    total_hours: number;
    status: 'present' | 'absent';   // 'absent' if < 10 hours
    logout_reason: LogoutReason;
    notes?: string;                 // May contain "Total hours X.XX is less than required 10 hours"
    is_geofence_violation: boolean;
  };
  message: string;
}

/**
 * Dashboard widget data for attendance
 */
export interface AttendanceDashboardWidget {
  totalLoginTimeToday: {
    hours: number;
    minutes: number;
    formatted: string;              // "4h 30m"
    formattedDetailed: string;      // "4 hours 30 minutes"
    sessionsCount: number;
    sessions: AttendanceSession[];
  };
  today: {
    status: 'present' | 'absent' | null;
    checkIn: string | null;
    checkOut: string | null;
  };
  weekly: {
    present: number;
    total: number;
  };
}
```

---

### Phase 2: New API Route - Track Location
**Priority:** High | **Effort:** Medium | **Backend Dependency:** HIGH

**New File:** `packages/shell/app/api/attendance/track-location/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()

/**
 * POST /api/attendance/track-location
 * 
 * PURPOSE: Check if employee is within geofence, handle grace period
 * 
 * FRONTEND CALLS THIS: Every 30 seconds when employee is clocked in
 * 
 * REQUEST BODY:
 * {
 *   latitude: number,
 *   longitude: number
 * }
 * 
 * EXPECTED BACKEND RESPONSE:
 * {
 *   success: true,
 *   data: {
 *     action: 'none' | 'warning' | 'logout',
 *     withinGeofence: boolean,
 *     gracePeriodRemaining?: number,  // minutes
 *     distance?: number,              // meters
 *     message?: string
 *   }
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { latitude, longitude } = body

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required' },
        { status: 400 }
      )
    }

    // Get auth headers
    const authHeader = request.headers.get('authorization')
    const token = request.cookies.get('access_token')?.value
    const tenantId = request.headers.get('x-tenant-id')

    // Forward to backend
    const backendEndpoints = [
      `${BACKEND_API_URL}/attendance/track-location`,
      `${BACKEND_API_URL}/hr/attendance/track-location`,
      `${BACKEND_API_URL}/api/attendance/track-location`,
    ]

    for (const url of backendEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : token ? { Authorization: `Bearer ${token}` } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          body: JSON.stringify({ latitude, longitude }),
          signal: AbortSignal.timeout(10000),
        })

        if (res.ok) {
          const data = await res.json()
          return NextResponse.json(data)
        }
      } catch {
        continue
      }
    }

    // Backend not available - return safe default (within geofence)
    return NextResponse.json({
      success: true,
      data: {
        action: 'none',
        withinGeofence: true,
        message: 'Geofence tracking not available - backend endpoint not configured'
      }
    })

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Track location failed' },
      { status: 500 }
    )
  }
}
```

---

### Phase 3: Update workforceApi.ts
**Priority:** High | **Effort:** Low | **Backend Dependency:** Medium

**File:** `packages/shell/lib/api/workforceApi.ts`

**Add these methods:**

```typescript
// ============================================
// NEW METHODS TO ADD
// ============================================

/**
 * Track employee location for geofence monitoring.
 * Call every 30 seconds when employee is clocked in.
 * 
 * @returns action: 'none' (safe), 'warning' (grace period), 'logout' (auto clock-out)
 */
async trackLocation(location: { lat: number; lng: number }): Promise<ApiResponse<{
  action: 'none' | 'warning' | 'logout';
  withinGeofence: boolean;
  gracePeriodRemaining?: number;
  distance?: number;
  message?: string;
}>> {
  if (USE_MOCK) {
    // Mock: always within geofence
    return { 
      success: true, 
      data: { 
        action: 'none', 
        withinGeofence: true 
      } 
    }
  }
  return apiRequest('POST', '/api/attendance/track-location', {
    latitude: location.lat,
    longitude: location.lng,
  })
},

/**
 * Get HR dashboard data with aggregated attendance stats.
 */
async getHRDashboard(): Promise<ApiResponse<{
  attendance: {
    totalEmployees: number;
    presentToday: number;
    absentToday: number;
    onLeaveToday: number;
    records: Array<{
      employeeId: string;
      employeeName: string;
      checkInTime: string | null;
      checkOutTime: string | null;
      totalHours: number;
      status: 'present' | 'absent';
      logoutReason: 'manual' | 'auto_geofence' | 'system';
      isGeofenceViolation: boolean;
    }>;
  };
}>> {
  return apiRequest('GET', '/api/hr/dashboard')
},
```

---

### Phase 4: Geofence Tracking Hook
**Priority:** High | **Effort:** Medium | **Backend Dependency:** HIGH

**New File:** `packages/shell/hooks/useGeofenceTracking.ts`

```typescript
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { workforceApi } from '@/lib/api/workforceApi'

interface UseGeofenceTrackingOptions {
  enabled: boolean           // Only track when clocked in
  intervalMs?: number        // Default: 30000 (30 seconds)
  onWarning?: (minutesRemaining: number) => void
  onAutoLogout?: () => void
}

interface GeofenceState {
  isWithinGeofence: boolean
  gracePeriodRemaining: number | null  // minutes
  lastChecked: Date | null
  error: string | null
}

export function useGeofenceTracking({
  enabled,
  intervalMs = 30000,
  onWarning,
  onAutoLogout,
}: UseGeofenceTrackingOptions) {
  const [state, setState] = useState<GeofenceState>({
    isWithinGeofence: true,
    gracePeriodRemaining: null,
    lastChecked: null,
    error: null,
  })

  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const checkLocation = useCallback(async () => {
    try {
      // Get current location
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
        })
      })

      const { latitude, longitude } = position.coords

      // Call backend
      const result = await workforceApi.trackLocation({ lat: latitude, lng: longitude })

      if (result.success && result.data) {
        const { action, withinGeofence, gracePeriodRemaining } = result.data

        setState({
          isWithinGeofence: withinGeofence,
          gracePeriodRemaining: gracePeriodRemaining ?? null,
          lastChecked: new Date(),
          error: null,
        })

        // Handle actions
        if (action === 'warning' && gracePeriodRemaining != null) {
          onWarning?.(gracePeriodRemaining)
        } else if (action === 'logout') {
          onAutoLogout?.()
        }
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        error: error.message || 'Location tracking failed',
        lastChecked: new Date(),
      }))
    }
  }, [onWarning, onAutoLogout])

  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    // Initial check
    checkLocation()

    // Start polling
    intervalRef.current = setInterval(checkLocation, intervalMs)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [enabled, intervalMs, checkLocation])

  return state
}
```

---

### Phase 5: UI Components
**Priority:** Medium | **Effort:** Medium | **Backend Dependency:** Low

#### 5.1 Geofence Warning Component

**New File:** `packages/shell/components/GeofenceWarning.tsx`

```typescript
'use client'

import { AlertTriangle, MapPin } from 'lucide-react'

interface GeofenceWarningProps {
  minutesRemaining: number
  onDismiss?: () => void
}

export function GeofenceWarning({ minutesRemaining, onDismiss }: GeofenceWarningProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      <div className="bg-amber-500 text-white p-4 rounded-lg shadow-lg animate-pulse">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-6 w-6 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold">Outside Geofence</h4>
            <p className="text-sm mt-1">
              You are outside your work location. 
              Please return within <strong>{minutesRemaining} minutes</strong> 
              or you will be automatically clocked out.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span className="text-xs">Auto clock-out in {minutesRemaining}m</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

#### 5.2 Sessions Timeline Component

**New File:** `packages/shell/components/SessionsTimeline.tsx`

```typescript
'use client'

import { Clock, LogIn, LogOut, AlertCircle, CheckCircle } from 'lucide-react'
import type { AttendanceSession, LogoutReason } from '@/types/attendance'

interface SessionsTimelineProps {
  sessions: AttendanceSession[]
  totalHours: number
}

const logoutReasonLabels: Record<LogoutReason, { label: string; color: string; icon: any }> = {
  manual: { label: 'Manual', color: 'text-green-600', icon: CheckCircle },
  auto_geofence: { label: 'Geofence Violation', color: 'text-amber-600', icon: AlertCircle },
  system: { label: 'Auto (10h)', color: 'text-blue-600', icon: Clock },
}

export function SessionsTimeline({ sessions, totalHours }: SessionsTimelineProps) {
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatDuration = (minutes: number) => {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return h > 0 ? `${h}h ${m}m` : `${m}m`
  }

  return (
    <div className="space-y-4">
      {/* Total Hours Summary */}
      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Total Hours Today
        </span>
        <span className={`font-semibold ${totalHours >= 10 ? 'text-green-600' : 'text-amber-600'}`}>
          {totalHours.toFixed(2)} hours
          {totalHours < 10 && (
            <span className="text-xs ml-2">(Need {(10 - totalHours).toFixed(2)}h more)</span>
          )}
        </span>
      </div>

      {/* Sessions List */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Sessions ({sessions.length})
        </h4>
        
        {sessions.map((session, index) => {
          const reasonInfo = session.logoutReason 
            ? logoutReasonLabels[session.logoutReason] 
            : null
          const ReasonIcon = reasonInfo?.icon

          return (
            <div 
              key={session.id || index}
              className={`p-3 border rounded-lg ${
                session.isGeofenceViolation 
                  ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/20' 
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Session {index + 1}</span>
                {reasonInfo && ReasonIcon && (
                  <span className={`flex items-center gap-1 text-xs ${reasonInfo.color}`}>
                    <ReasonIcon className="h-3 w-3" />
                    {reasonInfo.label}
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <LogIn className="h-3 w-3 text-green-500" />
                  {formatTime(session.checkInTime)}
                </span>
                <span className="flex items-center gap-1">
                  <LogOut className="h-3 w-3 text-red-500" />
                  {session.checkOutTime ? formatTime(session.checkOutTime) : 'Active'}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDuration(session.duration)}
                </span>
              </div>

              {session.isGeofenceViolation && (
                <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
                  <AlertCircle className="h-3 w-3" />
                  Ended due to geofence violation
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

---

### Phase 6: Dashboard Integration
**Priority:** High | **Effort:** High | **Backend Dependency:** HIGH

**File:** `packages/shell/app/dashboard/page.tsx`

**Changes to make:**

```typescript
// ============================================
// ADD THESE IMPORTS
// ============================================
import { useGeofenceTracking } from '@/hooks/useGeofenceTracking'
import { GeofenceWarning } from '@/components/GeofenceWarning'
import { SessionsTimeline } from '@/components/SessionsTimeline'
import type { AttendanceSession } from '@/types/attendance'

// ============================================
// ADD THESE STATES (inside DashboardPage component)
// ============================================
const [showGeofenceWarning, setShowGeofenceWarning] = useState(false)
const [geofenceMinutesRemaining, setGeofenceMinutesRemaining] = useState(0)
const [sessions, setSessions] = useState<AttendanceSession[]>([])

// ============================================
// ADD GEOFENCE TRACKING HOOK
// ============================================
const { isWithinGeofence, gracePeriodRemaining } = useGeofenceTracking({
  enabled: isClockedIn,
  intervalMs: 30000, // 30 seconds
  onWarning: (minutes) => {
    setShowGeofenceWarning(true)
    setGeofenceMinutesRemaining(minutes)
  },
  onAutoLogout: async () => {
    // Refresh attendance status - backend has auto-clocked out
    setShowGeofenceWarning(false)
    await refetchAttendanceStatus()
    // Show notification
    alert('You have been automatically clocked out due to geofence violation.')
  },
})

// ============================================
// UPDATE todayAttendanceData PROCESSING
// ============================================
// In the useQuery for ATTENDANCE_STATUS_QUERY_KEY, add:
useEffect(() => {
  if (todayAttendanceData) {
    // ... existing code ...
    
    // NEW: Extract sessions if available
    if (todayAttendanceData.sessions && Array.isArray(todayAttendanceData.sessions)) {
      setSessions(todayAttendanceData.sessions)
    }
  }
}, [todayAttendanceData])

// ============================================
// ADD TO JSX (where attendance info is shown)
// ============================================
{/* Geofence Warning */}
{showGeofenceWarning && isClockedIn && (
  <GeofenceWarning 
    minutesRemaining={geofenceMinutesRemaining}
    onDismiss={() => setShowGeofenceWarning(false)}
  />
)}

{/* Sessions Timeline (show when multiple sessions exist) */}
{sessions.length > 0 && (
  <SessionsTimeline 
    sessions={sessions}
    totalHours={todayAttendanceData?.totalHoursToday ?? hoursWorked}
  />
)}

{/* 10-Hour Rule Warning */}
{isClockedIn && hoursWorked < 10 && hoursWorked > 0 && (
  <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
    <p className="text-sm text-amber-700 dark:text-amber-300">
      <strong>10-Hour Rule:</strong> You need {(10 - hoursWorked).toFixed(1)} more hours 
      to be marked as "present" today.
    </p>
  </div>
)}
```

---

## 📡 API Contracts (Backend Alignment Check)

### Contract 1: POST /api/attendance/track-location

**Frontend Sends:**
```json
{
  "latitude": 21.2514,
  "longitude": 81.6296
}
```

**Expected Backend Response:**

```json
// Scenario 1: Within geofence
{
  "success": true,
  "data": {
    "action": "none",
    "withinGeofence": true,
    "distance": 50
  }
}

// Scenario 2: Outside geofence, grace period active
{
  "success": true,
  "data": {
    "action": "warning",
    "withinGeofence": false,
    "gracePeriodRemaining": 8,
    "geofence_violation_start_time": "2026-03-06T15:30:00.000Z",
    "geofence_grace_period_end_time": "2026-03-06T15:40:00.000Z",
    "message": "You are outside the geofence. Please return within 10 minutes."
  }
}

// Scenario 3: Grace period expired, auto-logout
{
  "success": true,
  "data": {
    "action": "logout",
    "withinGeofence": false,
    "message": "You have been automatically logged out due to geofence violation.",
    "logout_reason": "auto_geofence"
  }
}
```

**Backend Checklist:**
- [ ] Endpoint exists at `/api/attendance/track-location`
- [ ] Returns `action` field with values: `none`, `warning`, `logout`
- [ ] Returns `withinGeofence` boolean
- [ ] Returns `gracePeriodRemaining` in minutes when in grace period
- [ ] Auto clock-out happens on backend when grace period expires
- [ ] Grace period is 10 minutes (configurable?)

---

### Contract 2: GET /api/attendance/today (Enhanced)

**Frontend Sends:**
```
GET /api/attendance/today?employeeId=EMP-2026-886706&date=2026-03-06
```

**Current Response (Working):**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "checkIn": { "time": "...", "location": {...} },
    "checkOut": { "time": "...", "location": {...} },
    "isClockedIn": false,
    "status": "present",
    "totalHours": 8.5
  }
}
```

**NEW Expected Response (with sessions):**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "employeeId": "EMP-2026-886706",
    "date": "2026-03-06",
    "isClockedIn": false,
    
    "sessions": [
      {
        "id": "session-1",
        "checkInTime": "2026-03-06T09:00:00.000Z",
        "checkOutTime": "2026-03-06T10:00:00.000Z",
        "duration": 60,
        "logoutReason": "manual",
        "isGeofenceViolation": false
      },
      {
        "id": "session-2",
        "checkInTime": "2026-03-06T10:30:00.000Z",
        "checkOutTime": "2026-03-06T10:45:00.000Z",
        "duration": 15,
        "logoutReason": "auto_geofence",
        "isGeofenceViolation": true
      },
      {
        "id": "session-3",
        "checkInTime": "2026-03-06T11:00:00.000Z",
        "checkOutTime": "2026-03-06T19:00:00.000Z",
        "duration": 480,
        "logoutReason": "system",
        "isGeofenceViolation": false
      }
    ],
    
    "totalHoursToday": 9.25,
    "status": "absent",
    
    "checkIn": { "time": "2026-03-06T09:00:00.000Z" },
    "checkOut": { "time": "2026-03-06T19:00:00.000Z" },
    
    "isWithinGeofence": true,
    "gracePeriodRemaining": null
  }
}
```

**Backend Checklist:**
- [ ] Returns `sessions` array (even if single session)
- [ ] Each session has `logoutReason`: `manual`, `auto_geofence`, `system`
- [ ] Each session has `isGeofenceViolation` boolean
- [ ] Returns `totalHoursToday` aggregated across all sessions
- [ ] Status is `absent` if `totalHoursToday < 10`
- [ ] Backward compatible: still returns `checkIn`/`checkOut` for single session

---

### Contract 3: POST /api/attendance/clock-out (Enhanced)

**Frontend Sends:**
```json
{
  "latitude": 21.2514,
  "longitude": 81.6296,
  "timestamp": 1741276800000,
  "notes": "Manual clock-out"
}
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "employee_id": "EMP-2026-886706",
    "check_in_time": "2026-03-06T09:00:00.000Z",
    "check_out_time": "2026-03-06T17:30:00.000Z",
    "total_hours": 8.5,
    "status": "absent",
    "logout_reason": "manual",
    "notes": "Total hours 8.50 is less than required 10 hours. Marked as absent.",
    "is_geofence_violation": false
  },
  "message": "Clocked out successfully"
}
```

**Backend Checklist:**
- [ ] Returns `total_hours` calculated correctly
- [ ] Returns `status`: `present` if >= 10 hours, `absent` if < 10 hours
- [ ] Returns `logout_reason`: `manual`, `auto_geofence`, or `system`
- [ ] Returns `is_geofence_violation` boolean
- [ ] `notes` field explains 10-hour rule if applicable

---

### Contract 4: GET /api/hr/dashboard (New)

**Frontend Sends:**
```
GET /api/hr/dashboard
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "widgets": {
      "attendance": {
        "overall": {
          "totalEmployees": 50,
          "presentToday": 35,
          "absentToday": 10,
          "onLeaveToday": 5
        },
        "records": [
          {
            "employeeId": "EMP-2026-001",
            "employeeName": "John Doe",
            "checkInTime": "09:00 AM",
            "checkOutTime": "06:30 PM",
            "totalHours": 9.5,
            "status": "absent",
            "logoutReason": "manual",
            "isGeofenceViolation": false,
            "storeCode": "SHK"
          }
        ],
        "totalRecords": 50
      }
    }
  }
}
```

**Backend Checklist:**
- [ ] Endpoint exists at `/api/hr/dashboard`
- [ ] Returns `records` array with all employees
- [ ] Each record has `logoutReason` and `isGeofenceViolation`
- [ ] `status` reflects 10-hour rule

---

## 📁 File Changes Summary

### New Files to Create

| # | File Path | Purpose | Backend Dependency |
|---|-----------|---------|-------------------|
| 1 | `packages/shell/types/attendance.ts` | TypeScript interfaces | None |
| 2 | `packages/shell/app/api/attendance/track-location/route.ts` | Geofence tracking API | HIGH |
| 3 | `packages/shell/hooks/useGeofenceTracking.ts` | Location polling hook | HIGH |
| 4 | `packages/shell/components/GeofenceWarning.tsx` | Grace period warning UI | LOW |
| 5 | `packages/shell/components/SessionsTimeline.tsx` | Multiple sessions UI | LOW |
| 6 | `packages/shell/app/api/hr/dashboard/route.ts` | HR dashboard API | MEDIUM |

### Existing Files to Modify

| # | File Path | Changes | Backend Dependency |
|---|-----------|---------|-------------------|
| 1 | `packages/shell/lib/api/workforceApi.ts` | Add `trackLocation()`, `getHRDashboard()` | MEDIUM |
| 2 | `packages/shell/app/dashboard/page.tsx` | Add geofence tracking, sessions display | HIGH |
| 3 | `packages/shell/app/api/attendance/today/route.ts` | Normalize sessions array | MEDIUM |
| 4 | `packages/hrms-mfe/app/attendance/AttendanceDashboardClient.tsx` | Add sessions, logout reason | LOW |
| 5 | `packages/hrms-mfe/app/api/attendance/settings/route.ts` | Change gracePeriod to 10 | None |

---

## ✅ Testing Checklist

### Manual Testing

#### Geofence Tracking
- [ ] Clock in → Verify location tracking starts (console logs)
- [ ] Move outside geofence → Warning appears within 30 seconds
- [ ] Warning shows correct minutes remaining
- [ ] Return within 10 min → Warning disappears
- [ ] Stay outside > 10 min → Auto clock-out happens
- [ ] After auto clock-out → Button shows "Punch In"

#### 10-Hour Rule
- [ ] Clock in → Work 8 hours → Clock out → Status shows "absent"
- [ ] Clock in → Work 10+ hours → Clock out → Status shows "present"
- [ ] Dashboard shows warning when < 10 hours

#### Multiple Sessions
- [ ] Clock in → Clock out → Clock in again → Both sessions show
- [ ] Sessions timeline displays correctly
- [ ] Total hours aggregated across sessions
- [ ] Logout reason shows for each session

### Automated Testing (E2E)

```typescript
// packages/shell/e2e/geofence-tracking.spec.ts
test('geofence warning appears when outside geofence', async ({ page }) => {
  // Mock geolocation to be outside geofence
  // Verify warning component appears
  // Verify countdown timer
})

test('auto clock-out after grace period expires', async ({ page }) => {
  // Mock backend to return action: 'logout'
  // Verify clock-out happens
  // Verify button changes to "Punch In"
})
```

---

## 🔍 Backend Alignment Checklist

Use this checklist to verify backend support:

### Required APIs

| # | API Endpoint | Method | Status | Notes |
|---|--------------|--------|--------|-------|
| 1 | `/api/attendance/clock-in` | POST | ✅ Exists | Working |
| 2 | `/api/attendance/clock-out` | POST | ✅ Exists | Need `logout_reason` |
| 3 | `/api/attendance/today` | GET | ✅ Exists | Need `sessions[]` |
| 4 | `/api/attendance/track-location` | POST | ❓ Check | **NEW - Required** |
| 5 | `/api/hr/dashboard` | GET | ❓ Check | Need `logoutReason` |

### Required Fields in Responses

| # | Field | API | Status | Notes |
|---|-------|-----|--------|-------|
| 1 | `sessions[]` | /attendance/today | ❓ Check | Array of session objects |
| 2 | `logoutReason` | /attendance/today, /clock-out | ❓ Check | `manual`, `auto_geofence`, `system` |
| 3 | `isGeofenceViolation` | /attendance/today, /clock-out | ❓ Check | Boolean |
| 4 | `totalHoursToday` | /attendance/today | ❓ Check | Aggregated hours |
| 5 | `gracePeriodRemaining` | /track-location | ❓ Check | Minutes remaining |
| 6 | `action` | /track-location | ❓ Check | `none`, `warning`, `logout` |

### Backend Features Required

| # | Feature | Status | Notes |
|---|---------|--------|-------|
| 1 | 10-minute geofence grace period | ❓ Check | Backend tracks violation time |
| 2 | Auto clock-out on grace expiry | ❓ Check | Backend triggers |
| 3 | Auto clock-out after 10 hours | ❓ Check | Backend triggers |
| 4 | 10-hour rule status calculation | ❓ Check | `status = 'absent'` if < 10h |
| 5 | Multiple sessions per day | ❓ Check | Backend stores array |
| 6 | Logout reason tracking | ❓ Check | Backend stores reason |

---

## 📞 Questions for Backend Team

1. **track-location API:**
   - Does `/api/attendance/track-location` exist?
   - What's the exact request/response format?
   - Is grace period 10 minutes or configurable?

2. **Sessions Array:**
   - Does `/api/attendance/today` return `sessions[]`?
   - What fields are in each session object?
   - Is `logoutReason` included?

3. **Auto Clock-Out:**
   - Who triggers auto clock-out - backend or frontend?
   - Does backend send push notification on auto clock-out?
   - Is there a webhook/event for auto clock-out?

4. **10-Hour Rule:**
   - Is 10 hours configurable per tenant?
   - Does backend automatically set `status = 'absent'` if < 10h?
   - Is the rule applied per session or per day total?

---

## 📅 Implementation Priority

| Priority | Task | Effort | Backend Need |
|----------|------|--------|--------------|
| 🔴 P0 | Create types file | 1 day | None |
| 🔴 P0 | Verify backend APIs exist | - | Backend team |
| 🟠 P1 | Add trackLocation to workforceApi | 1 day | LOW |
| 🟠 P1 | Create track-location route | 1 day | HIGH |
| 🟠 P1 | Create useGeofenceTracking hook | 2 days | HIGH |
| 🟡 P2 | Create GeofenceWarning component | 1 day | LOW |
| 🟡 P2 | Create SessionsTimeline component | 1 day | LOW |
| 🟡 P2 | Update dashboard page | 2 days | HIGH |
| 🟢 P3 | Update attendance settings | 0.5 day | None |
| 🟢 P3 | Add E2E tests | 2 days | MEDIUM |

**Total Estimated Effort:** 10-12 days (assuming backend is ready)

---

## 📝 Notes

- All new features are **opt-in** - existing functionality won't break
- If backend doesn't support new fields, frontend will gracefully degrade
- Geofence tracking only runs when `isClockedIn === true`
- Grace period countdown is frontend-only display (backend tracks actual time)

---

**Document Version:** 1.0  
**Last Updated:** March 6, 2026  
**Author:** Frontend Team
