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
