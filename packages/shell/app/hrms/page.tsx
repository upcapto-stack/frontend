import HRMSRedirect from '@/lib/hrms-redirect'

export default function HRMSPage() {
  // Redirect to HRMS root (/) - the HRMSRedirect will handle building the correct URL
  return <HRMSRedirect route="/" />
}

