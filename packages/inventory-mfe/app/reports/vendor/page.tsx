'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ReportLayout } from '../_components/ReportLayout'
import { VendorScorecard } from './_components/VendorScorecard'
import { ReturnsPendingTable } from './_components/ReturnsPendingTable'

export default function VendorReportsPage() {
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const filters = (
    <>
      <div>
        <Label className="text-xs text-gray-500">From</Label>
        <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="mt-1" />
      </div>
      <div>
        <Label className="text-xs text-gray-500">To</Label>
        <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="mt-1" />
      </div>
    </>
  )

  return (
    <AdminLayout>
      <ReportLayout
        title="Vendor reports"
        description="Vendor scorecard and returns pending — date range applies to the scorecard."
        filters={filters}
      >
        <div className="space-y-8">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-gray-800 dark:text-gray-200">Vendor scorecard</h2>
            <VendorScorecard dateFrom={dateFrom} dateTo={dateTo} />
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-gray-800 dark:text-gray-200">Returns pending</h2>
            <ReturnsPendingTable />
          </section>
        </div>
      </ReportLayout>
    </AdminLayout>
  )
}
