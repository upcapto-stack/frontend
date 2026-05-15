'use client'

import { useEffect, useMemo, useState } from 'react'
import { ExportCSVButton } from '@/app/reports/_components/ExportCSVButton'
import { PdfExportButton } from '@/app/reports/_components/PdfExportButton'
import { EmptyReportState, ErrorBanner, LoadingSpinner } from '@/app/reports/_components/ReportStates'
import { PlanGateMessage } from '@/app/reports/_components/PlanGateMessage'
import { useGstLiabilityQuery } from '../_hooks/useFinanceReports'
import { buildModuleUrl } from '@etelios/shared/lib/cross-module-navigation'

export function GSTLiabilityTable({ appliedMonth, canGst }: { appliedMonth: string; canGst: boolean }) {
  const gstQ = useGstLiabilityQuery(appliedMonth, canGst)
  const [gstPayUrl, setGstPayUrl] = useState('')

  useEffect(() => {
    setGstPayUrl(buildModuleUrl('financial', 'expenses/payments'))
  }, [])

  const gstSlabRows = useMemo(() => {
    const l = gstQ.data?.liability
    if (!l?.cgst) return []
    return Object.entries(l.cgst).map(([key, cg]) => {
      const sg = l.sgst[key as keyof typeof l.sgst] as { taxableValue: number; tax: number } | undefined
      return { key, cg, sg }
    })
  }, [gstQ.data])

  if (!canGst) {
    return <PlanGateMessage feature="GST Engine reports" requiredPlan="ENTERPRISE" />
  }
  if (gstQ.isLoading) {
    return <LoadingSpinner />
  }
  if (gstQ.error) {
    return <ErrorBanner message={gstQ.error.message} onRetry={() => void gstQ.refetch()} />
  }
  if (!gstQ.data) {
    return <EmptyReportState />
  }

  return (
    <>
      <p className="text-sm text-gray-700 dark:text-gray-200">
        GSTIN: {gstQ.data.gstin} | Month: {gstQ.data.month}
      </p>
      <div className="overflow-x-auto rounded-lg border dark:border-gray-700">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-2 py-2 text-left">Description</th>
              <th className="px-2 py-2 text-right">Taxable</th>
              <th className="px-2 py-2 text-right">CGST</th>
              <th className="px-2 py-2 text-right">SGST</th>
              <th className="px-2 py-2 text-right">IGST</th>
            </tr>
          </thead>
          <tbody>
            {gstSlabRows.map(({ key, cg, sg }) => (
              <tr key={key} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-2 py-2">{key.replace(/_/g, ' ')}</td>
                <td className="px-2 py-2 text-right">₹{cg.taxableValue.toLocaleString('en-IN')}</td>
                <td className="px-2 py-2 text-right">₹{cg.tax.toLocaleString('en-IN')}</td>
                <td className="px-2 py-2 text-right">₹{(sg?.tax ?? 0).toLocaleString('en-IN')}</td>
                <td className="px-2 py-2 text-right">—</td>
              </tr>
            ))}
            <tr className="border-t-2 border-gray-300 font-semibold dark:border-gray-600">
              <td className="px-2 py-2">Total</td>
              <td className="px-2 py-2 text-right">₹{gstQ.data.liability.totalTaxableValue.toLocaleString('en-IN')}</td>
              <td className="px-2 py-2 text-right" colSpan={2}>
                Tax: ₹{gstQ.data.liability.totalTax.toLocaleString('en-IN')} | ITC: ₹
                {gstQ.data.liability.inputTaxCredit.toLocaleString('en-IN')}
              </td>
              <td className="px-2 py-2 text-right">IGST ₹{gstQ.data.liability.igst.total}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-lg font-semibold text-gray-900 dark:text-white">
        Net GST payable: ₹{gstQ.data.liability.netPayable.toLocaleString('en-IN')}
      </p>
      {gstPayUrl ? (
        <p className="text-sm">
          <a
            href={gstPayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 underline hover:text-blue-800 dark:text-blue-400"
          >
            Pay via Bank ↗
          </a>
        </p>
      ) : null}
      <div className="overflow-x-auto rounded-lg border dark:border-gray-700">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-2 py-2 text-left">HSN</th>
              <th className="px-2 py-2 text-left">Description</th>
              <th className="px-2 py-2 text-right">Taxable</th>
              <th className="px-2 py-2 text-right">Rate</th>
              <th className="px-2 py-2 text-right">Tax</th>
            </tr>
          </thead>
          <tbody>
            {gstQ.data.byCategory.map((c) => (
              <tr key={c.hsnCode} className="border-t border-gray-100 dark:border-gray-800">
                <td className="px-2 py-2">{c.hsnCode}</td>
                <td className="px-2 py-2">{c.description}</td>
                <td className="px-2 py-2 text-right">₹{c.taxableValue.toLocaleString('en-IN')}</td>
                <td className="px-2 py-2 text-right">{c.gstRate}%</td>
                <td className="px-2 py-2 text-right">₹{c.tax.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <ExportCSVButton path="/api/financial/reports/gst-liability" params={{ month: appliedMonth }} filenameBase="gstr-3b" />
        <PdfExportButton
          path="/api/financial/reports/gst-liability"
          params={{ month: appliedMonth }}
          filenameBase="gst-liability"
          label="Download PDF"
        />
      </div>
    </>
  )
}
