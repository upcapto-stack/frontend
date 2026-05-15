'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MonthPicker } from '@/app/reports/_components/MonthPicker'
import { ExportCSVButton } from '@/app/reports/_components/ExportCSVButton'
import { PdfExportButton } from '@/app/reports/_components/PdfExportButton'
import { LoadingSpinner } from '@/app/reports/_components/ReportStates'
import { useClientMounted } from '@/app/reports/_hooks/useClientMounted'
import { useFinanceEntitlements } from './_hooks/useFinanceReports'
import { GSTLiabilityTable } from './_components/GSTLiabilityTable'
import { PLStatement } from './_components/PLStatement'
import { monthKey } from './_utils/monthKeys'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function ReportsFinancePage() {
  const mounted = useClientMounted()
  const { canViewGST: canGst, canViewPL: canPl } = useFinanceEntitlements()
  const [month, setMonth] = useState(monthKey(new Date()))
  const [applied, setApplied] = useState(monthKey(new Date()))
  const [compareMonth, setCompareMonth] = useState(() => {
    const d = new Date()
    d.setMonth(d.getMonth() - 1)
    return monthKey(d)
  })
  const [appliedCompare, setAppliedCompare] = useState(() => {
    const d = new Date()
    d.setMonth(d.getMonth() - 1)
    return monthKey(d)
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Finance reports</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">GST liability and P&amp;L (enterprise)</p>
      </div>

      {!mounted ? (
        <LoadingSpinner label="Loading session…" />
      ) : (
        <Tabs defaultValue="gst">
          <TabsList>
            <TabsTrigger value="gst">GST liability</TabsTrigger>
            <TabsTrigger value="pl">P&amp;L statement</TabsTrigger>
          </TabsList>

          <TabsContent value="gst" className="mt-4 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">GST liability</h3>
            <div className="flex flex-wrap items-end gap-3">
              <MonthPicker value={month} onChange={setMonth} />
              <Button type="button" onClick={() => setApplied(month)}>
                Apply
              </Button>
              <ExportCSVButton
                path="/api/financial/reports/gst-liability"
                params={{ month: applied }}
                filenameBase="gst-liability"
              />
            </div>
            <GSTLiabilityTable appliedMonth={applied} canGst={canGst} />
          </TabsContent>

          <TabsContent value="pl" className="mt-4 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Profit &amp; loss statement</h3>
            <div className="flex flex-wrap items-end gap-3">
              <MonthPicker value={month} onChange={setMonth} label="Month" />
              <MonthPicker value={compareMonth} onChange={setCompareMonth} label="Compare" />
              <Button
                type="button"
                onClick={() => {
                  setApplied(month)
                  setAppliedCompare(compareMonth)
                }}
              >
                Apply
              </Button>
              <ExportCSVButton
                path="/api/financial/reports/pl"
                params={{ month: applied }}
                filenameBase="pl-statement"
                disabled={!canPl}
              />
              <PdfExportButton
                path="/api/financial/reports/pl"
                params={{ month: applied }}
                filenameBase="pl-statement"
                label="Export PDF"
                disabled={!canPl}
              />
            </div>
            <PLStatement appliedMonth={applied} compareMonth={appliedCompare} canPl={canPl} />
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
