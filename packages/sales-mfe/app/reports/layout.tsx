import AdminLayout from '@/components/layout/AdminLayout'
import { SalesReportsShell } from './_components/SalesReportsShell'

export default function SalesReportsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminLayout>
      <SalesReportsShell>{children}</SalesReportsShell>
    </AdminLayout>
  )
}
