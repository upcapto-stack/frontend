/**
 * Day 5 doc hook name — implementation lives in `useOpticalOrderMutations`.
 * Uses same-origin `/api/sales/*` + `fetchWithBrowserAuth` (not raw `NEXT_PUBLIC_API_URL`).
 */
export { useCreateOpticalOrder as useCreateOrder } from '@/hooks/useOpticalOrderMutations'
