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
export declare function resolveJtsBaseUrl(raw: string | undefined | null): string;
