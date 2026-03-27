/**
 * Normalize NEXT_PUBLIC_JTS_API_URL so jtsClient paths like `/jts/tasks` compose once.
 *
 * Rules:
 * - Strip trailing slashes.
 * - If base already ends with `/jts`, do not append `/jts` again in callers (callers use `/tasks` only) —
 *   this helper returns base WITHOUT a trailing `/jts` for the common pattern base + `/jts/...`.
 * - If base ends with `/api`, result is `.../api` → full URL `.../api/jts/tasks` ✅
 * - If base is origin only `https://host`, result `https://host` → `https://host/jts/tasks` ✅
 */
export function resolveJtsBaseUrl(raw: string | undefined | null): string {
  const trimmedInput = (raw && raw.trim()) || ''
  /** Empty fallback lets caller decide same-origin proxy (`/api`) in browser. */
  const fallback = ''
  const s = trimmedInput || fallback
  const trimmed = s.replace(/\/+$/, '')
  // Avoid .../jts/jts/... when env is mistakenly set to .../jts
  if (trimmed.endsWith('/jts')) {
    return trimmed.slice(0, -4) || trimmed
  }
  return trimmed
}
