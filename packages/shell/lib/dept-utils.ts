/**
 * Normalize department to string for display.
 * Prevents "Objects are not valid as a React child" when API returns { id, _id, name, code }.
 */
function toStr(v: unknown): string {
  if (v == null) return ''
  if (typeof v === 'string') return v
  if (typeof v === 'number') return String(v)
  if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
    const o = v as Record<string, unknown>
    return String(o.name ?? o.code ?? o.id ?? o._id ?? o.label ?? '')
  }
  return String(v)
}

export function toDeptValue(dept: unknown): string {
  if (dept == null) return ''
  if (typeof dept === 'string') return dept
  if (typeof dept === 'number') return String(dept)
  if (typeof dept === 'object' && dept !== null && !Array.isArray(dept)) {
    const o = dept as Record<string, unknown>
    return toStr(o.name) || toStr(o.code) || toStr(o.id) || toStr(o._id) || ''
  }
  return String(dept)
}

/** Backend profile shapes vary: flat department, nested employee.department, snake_case, etc. */
export function pickDepartmentFromProfile(profile: unknown): unknown {
  if (profile == null || typeof profile !== 'object') return null
  const p = profile as Record<string, unknown>
  const top = [
    p.department,
    p.departmentName,
    p.department_name,
    p.dept,
    p.departmentRef,
    p.userDepartment,
    p.workDepartment,
  ]
  for (const c of top) {
    if (c != null && c !== '') return c
  }
  const emp = p.employee
  if (emp && typeof emp === 'object') {
    const e = emp as Record<string, unknown>
    const ec = e.department ?? e.departmentName ?? e.department_name ?? e.dept
    if (ec != null && ec !== '') return ec
  }
  for (const key of ['workDetails', 'hr', 'hrProfile'] as const) {
    const nest = p[key]
    if (nest && typeof nest === 'object') {
      const n = nest as Record<string, unknown>
      const v = n.department ?? n.departmentName ?? n.department_name
      if (v != null && v !== '') return v
    }
  }
  return null
}

/** Greeting line: department from user / nested employee / workDetails (whatever login or /api/auth/me stored). */
export function displayDepartmentForUser(user: unknown): string {
  if (user == null || typeof user !== 'object') return 'No Department'
  const u = user as Record<string, unknown>
  for (const k of ['department', 'departmentName', 'dept', 'departmentRef', 'userDepartment'] as const) {
    const s = toDeptValue(u[k])
    if (s) return s
  }
  const emp = u.employee
  if (emp && typeof emp === 'object') {
    const e = emp as Record<string, unknown>
    const s = toDeptValue(e.department ?? e.departmentName ?? e.dept)
    if (s) return s
  }
  const wd = u.workDetails
  if (wd && typeof wd === 'object') {
    const w = wd as Record<string, unknown>
    const s = toDeptValue(w.department ?? w.departmentName)
    if (s) return s
  }
  return 'No Department'
}
