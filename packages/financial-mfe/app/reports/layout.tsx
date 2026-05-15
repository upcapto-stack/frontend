import AdminLayout from '@/components/layout/AdminLayout'
import { ReportsShell } from './_components/ReportsShell'

export default function ReportsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminLayout>
      <ReportsShell>{children}</ReportsShell>
    </AdminLayout>
  )
}
