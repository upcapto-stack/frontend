/**
 * Normalize department to string for form value and display.
 * Prevents "Objects are not valid as a React child" when API returns { id, _id, name, code }.
 * Always returns a string (never an object).
 */
function toStr(v: unknown): string {
  if (v == null) return ''
  if (typeof v === 'string') return v
  if (typeof v === 'number') return String(v)
  if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
    const o = v as Record<string, unknown>
    return String(
      o.name ?? o.storeName ?? o.code ?? o.label ?? o.address ?? o.id ?? o._id ?? ''
    )
  }
  return String(v)
}

const MONGO_OBJECT_ID_RE = /^[a-f0-9]{24}$/i

export function toDeptValue(
  dept: string | { id?: string; _id?: string; name?: string; code?: string } | null | undefined
): string {
  if (dept == null) return ''
  if (typeof dept === 'string') return dept
  return (
    toStr(dept.name) ||
    toStr(dept.code) ||
    toStr((dept as { address?: unknown }).address) ||
    toStr(dept.id) ||
    toStr(dept._id) ||
    ''
  )
}

/** Prefer readable department/store text; hide bare Mongo ids when that is all we have. */
function toDeptDisplay(dept: unknown): string {
  const s = toDeptValue(dept as Parameters<typeof toDeptValue>[0]).trim()
  if (!s) return ''
  if (MONGO_OBJECT_ID_RE.test(s)) return ''
  return s
}

function stringField(v: unknown): string {
  if (v == null) return ''
  if (typeof v === 'string') return v.trim()
  if (typeof v === 'number') return String(v)
  return ''
}

/**
 * Department label for attendance payloads — tries populated refs and denormalized name fields.
 */
export function pickAttendanceDepartmentLabel(data: unknown): string {
  if (data == null || typeof data !== 'object') return ''
  const d = data as Record<string, unknown>
  const emp =
    d.employee != null && typeof d.employee === 'object' && !Array.isArray(d.employee)
      ? (d.employee as Record<string, unknown>)
      : null

  const refCandidates = [
    emp?.department,
    emp?.dept,
    d.department,
    d.dept,
  ]

  for (const c of refCandidates) {
    const s = toDeptDisplay(c)
    if (s) return s
  }

  const nameCandidates = [
    d.departmentName,
    d.deptName,
    d.department_name,
    d.dept_name,
    d.divisionName,
    d.division_name,
    d.teamName,
    d.team_name,
    d.costCenterName,
    d.cost_center_name,
    emp?.departmentName,
    emp?.deptName,
    emp?.department_name,
    emp?.dept_name,
    emp?.divisionName,
    emp?.teamName,
    typeof emp?.division === 'string' ? emp.division : undefined,
    typeof emp?.team === 'string' ? emp.team : undefined,
  ]

  for (const c of nameCandidates) {
    const s = stringField(c)
    if (s) return s
  }

  return ''
}

/**
 * Best-effort department id on an attendance row (for filters when master list uses Mongo ids).
 */
export function pickDepartmentIdFromRecord(rec: Record<string, unknown>): string {
  const candidates: unknown[] = [
    rec.departmentId,
    rec.department_id,
    rec.department,
    (rec.employee as Record<string, unknown> | undefined)?.department,
    (rec.employee as Record<string, unknown> | undefined)?.departmentId,
  ]
  for (const c of candidates) {
    if (typeof c === 'string') {
      const s = c.trim()
      if (MONGO_OBJECT_ID_RE.test(s)) return s
      continue
    }
    if (c && typeof c === 'object' && !Array.isArray(c)) {
      const o = c as Record<string, unknown>
      const id = String(o._id ?? o.id ?? '').trim()
      if (MONGO_OBJECT_ID_RE.test(id)) return id
    }
  }
  return ''
}

/**
 * Label from store-shaped API objects. Avoid using `address` early (often city e.g. Mumbai);
 * avoid treating branch/region blobs as the store before a real store ref.
 */
function entityLabel(v: unknown): string {
  if (v == null) return ''
  if (typeof v === 'string' || typeof v === 'number') {
    const s = String(v).trim()
    if (MONGO_OBJECT_ID_RE.test(s)) return ''
    return s
  }
  if (typeof v === 'object' && !Array.isArray(v)) {
    const o = v as Record<string, unknown>
    const storeName = String(o.storeName ?? '').trim()
    const code = String(o.code ?? '').trim()
    const name = String(o.name ?? '').trim()
    const storeId = String(o.storeId ?? '').trim()
    const label = String(o.label ?? '').trim()
    if (storeName) return storeName
    if (code && name && code !== name) return `${code} — ${name}`
    if (name) return name
    if (code) return code
    if (storeId && !MONGO_OBJECT_ID_RE.test(storeId)) return storeId
    if (label) return label
    return String(o.address ?? '').trim()
  }
  return ''
}

/** Store ref: never show bare Mongo id from unpopulated `{ _id }` via toDeptValue. */
function labelFromStoreCandidate(c: unknown): string {
  if (c === null || c === undefined) return ''
  const el = entityLabel(c)
  if (el.trim()) return el.trim()
  if (typeof c === 'object' && c !== null && !Array.isArray(c)) {
    const o = c as Record<string, unknown>
    const hasHuman = Boolean(o.storeName ?? o.name ?? o.code ?? o.label)
    if (!hasHuman) return ''
  }
  const td = toDeptValue(c as Parameters<typeof toDeptValue>[0]).trim()
  if (!td || MONGO_OBJECT_ID_RE.test(td)) return ''
  return td
}

/**
 * Store label for attendance edit/detail. List/detail rows usually denormalize `storeName` / `storeId` on the
 * attendance document; `employee.store` is sometimes a wrong or stale populated ref — prefer top-level first.
 * `branch` / `branchName` are often city/region (e.g. Mumbai) — try only after real store fields.
 */
export function pickAttendanceStoreLabel(data: unknown): string {
  if (data == null || typeof data !== 'object') return ''
  const d = data as Record<string, unknown>
  const emp =
    d.employee != null && typeof d.employee === 'object' && !Array.isArray(d.employee)
      ? (d.employee as Record<string, unknown>)
      : null

  const firstNonEmpty = (...candidates: unknown[]): string => {
    for (const c of candidates) {
      if (c === null || c === undefined) continue
      const s = labelFromStoreCandidate(c)
      if (s) return s
    }
    return ''
  }

  const main = firstNonEmpty(
    d.storeName,
    d.store_name,
    d.store,
    emp?.store,
    emp?.storeName,
    emp?.store_name,
    d.workLocation,
    emp?.workLocation,
    d.branchName,
    d.branch
  )
  if (main) return main

  const tail = String(d.storeId ?? d.store_id ?? emp?.storeId ?? emp?.store_id ?? '').trim()
  if (tail && !MONGO_OBJECT_ID_RE.test(tail)) return tail
  return stringField(d.storeName) || stringField(emp?.storeName) || ''
}
