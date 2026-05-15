'use client'

import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { downloadReportPdf } from '@/app/reports/_utils/reportExport'

/** Set `NEXT_PUBLIC_FINANCIAL_REPORTS_PDF_EXPORT=false` until the financial API implements `?export=pdf`. */
function isPdfExportEnabled(): boolean {
  return process.env.NEXT_PUBLIC_FINANCIAL_REPORTS_PDF_EXPORT !== 'false'
}

export function PdfExportButton({
  path,
  params,
  filenameBase,
  label = 'Download PDF',
  disabled,
}: {
  path: string
  params: Record<string, string>
  filenameBase: string
  label?: string
  disabled?: boolean
}) {
  const [pending, setPending] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  if (!isPdfExportEnabled()) {
    return null
  }

  async function onClick() {
    setPending(true)
    setErr(null)
    try {
      await downloadReportPdf(path, params, filenameBase)
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'PDF export failed')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <Button type="button" variant="outline" size="sm" disabled={disabled || pending} onClick={onClick}>
        <FileDown className="mr-2 h-4 w-4" />
        {pending ? 'Preparing…' : label}
      </Button>
      {err ? <span className="max-w-xs text-xs text-red-600 dark:text-red-400">{err}</span> : null}
    </div>
  )
}
