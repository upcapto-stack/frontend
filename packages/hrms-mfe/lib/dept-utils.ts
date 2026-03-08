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
    return String(o.name ?? o.code ?? o.id ?? o._id ?? o.label ?? '')
  }
  return String(v)
}

export function toDeptValue(
  dept: string | { id?: string; _id?: string; name?: string; code?: string } | null | undefined
): string {
  if (dept == null) return ''
  if (typeof dept === 'string') return dept
  return toStr(dept.name) || toStr(dept.code) || toStr(dept.id) || toStr(dept._id) || ''
}
