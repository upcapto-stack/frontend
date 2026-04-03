/**
 * Work mode & attendance policy enums — aligned with HR onboarding + attendance services.
 * See docs: ONBOARDING_ROSTER_ATTENDANCE_FRONTEND.md
 */

export const WORK_MODES = ['STORE_BOUND', 'BACKOFFICE', 'ROAMING'] as const
export type WorkMode = (typeof WORK_MODES)[number]

export const ATTENDANCE_POLICIES = ['STRICT_GEOFENCE', 'NO_GEOFENCE', 'FLEXI_SHIFT'] as const
export type AttendancePolicy = (typeof ATTENDANCE_POLICIES)[number]

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  STORE_BOUND: 'Store-bound (retail / floor)',
  BACKOFFICE: 'Backoffice / HQ',
  ROAMING: 'Roaming / field',
}

export const ATTENDANCE_POLICY_LABELS: Record<AttendancePolicy, string> = {
  STRICT_GEOFENCE: 'Strict geofence (must be at assigned location)',
  NO_GEOFENCE: 'No geofence (relaxed clock-in)',
  FLEXI_SHIFT: 'Flexi shift',
}

/**
 * HR `resolveAttendanceConfig`: backoffice/office without explicit enums → BACKOFFICE + NO_GEOFENCE;
 * otherwise defaults STORE_BOUND + STRICT_GEOFENCE.
 */
export function resolveAttendanceDefaultsFromStoreId(
  storeId: string | null | undefined
): { workMode: WorkMode; attendancePolicy: AttendancePolicy } {
  const s = (storeId || '').trim().toLowerCase()
  if (s === 'backoffice' || s === 'office') {
    return { workMode: 'BACKOFFICE', attendancePolicy: 'NO_GEOFENCE' }
  }
  return { workMode: 'STORE_BOUND', attendancePolicy: 'STRICT_GEOFENCE' }
}

/** Mirrors attendance-service `isNonStoreBound` for UX copy (not for server validation). */
export function isNonStoreBoundProfile(input: {
  workMode?: string | null
  attendancePolicy?: string | null
  storeId?: string | null
}): boolean {
  const pol = String(input.attendancePolicy || '').toUpperCase()
  if (pol === 'NO_GEOFENCE') return true
  const wm = String(input.workMode || '').toUpperCase()
  if (wm === 'BACKOFFICE' || wm === 'ROAMING') return true
  const sid = String(input.storeId || '').trim().toLowerCase()
  if (sid === 'backoffice' || sid === 'office') return true
  return false
}

export function attendanceClockInUxHint(input: {
  workMode?: string | null
  attendancePolicy?: string | null
  storeId?: string | null
}): string {
  if (isNonStoreBoundProfile(input)) {
    return 'Your profile is set for relaxed attendance (no store geofence). You do not need to be at a retail store to clock in.'
  }
  return 'Your profile uses store-bound attendance with location checks. Ensure location permission is on; if your org publishes rosters, your shift must be scheduled for today where roster enforcement applies.'
}

export function parseWorkMode(raw: unknown): WorkMode | '' {
  const u = String(raw ?? '').toUpperCase().replace(/[\s-]+/g, '_')
  if (u === 'STORE_BOUND' || u === 'BACKOFFICE' || u === 'ROAMING') return u
  return ''
}

export function parseAttendancePolicy(raw: unknown): AttendancePolicy | '' {
  const u = String(raw ?? '').toUpperCase().replace(/[\s-]+/g, '_')
  if (u === 'STRICT_GEOFENCE' || u === 'NO_GEOFENCE' || u === 'FLEXI_SHIFT') return u
  return ''
}
