import HRMSRedirect from '@/lib/hrms-redirect'

/**
 * Deep links on shell origin: `/hrms/employees/...`, `/hrms/tasks/...`, etc.
 * `app/hrms/page.tsx` only matches `/hrms`; this optional catch-all covers nested paths.
 */
export default function HRMSDeepLinkPage() {
  return <HRMSRedirect />
}
