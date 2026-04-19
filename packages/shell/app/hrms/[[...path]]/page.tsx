import HRMSRedirect from '@/lib/hrms-redirect'

/**
 * Shell-origin HRMS entry: `/hrms`, `/hrms/employees/...`, `/hrms/tasks/...`, etc.
 * Single optional catch-all (no sibling `hrms/page.tsx` — Next.js forbids that pairing).
 */
export default function HRMSDeepLinkPage() {
  return <HRMSRedirect />
}
