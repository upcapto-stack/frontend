/**
 * Strip empty-string GPS fields before proxying to attendance-service.
 * Backend middleware strips "" before Joi; clients should omit or strip to avoid
 * false validation failures when policy allows relaxed clock-in.
 */
export function stripEmptyStringGpsFields(body: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...body }
  for (const k of ['latitude', 'longitude'] as const) {
    const v = out[k]
    if (v === '' || (typeof v === 'string' && v.trim() === '')) {
      delete out[k]
    }
  }
  return out
}
