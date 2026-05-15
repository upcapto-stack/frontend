export function normalizeRole(role: string | undefined): string {
  return (role ?? '').toLowerCase().replace(/[_-]/g, '')
}

/** Salary / cost columns — guide: admin, hr, finance, superadmin */
export function canViewSalaryColumns(role: string | undefined): boolean {
  const r = normalizeRole(role)
  if (!r) return false
  if (r.includes('superadmin') || r === 'superadmin') return true
  return ['admin', 'hr', 'finance'].includes(r)
}

/** Full staff / technician names in lab breakage tables */
export function canViewFullStaffNames(role: string | undefined): boolean {
  const r = normalizeRole(role)
  return r === 'admin' || r === 'superadmin' || r.includes('storeadmin') || r === 'storeadmin'
}

export function anonymizeTechName(name: string, index: number, canViewFull: boolean): string {
  return canViewFull ? name : `Technician ${String.fromCharCode(65 + index)}`
}
