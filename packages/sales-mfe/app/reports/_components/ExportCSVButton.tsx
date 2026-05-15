'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { downloadReportCsv } from '@/app/reports/_utils/reportExport'

export function ExportCSVButton({
  path,
  params,
  filenameBase,
  disabled,
}: {
  path: string
  params: Record<string, string>
  filenameBase: string
  disabled?: boolean
}) {
  const [pending, setPending] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onClick() {
    setPending(true)
    setErr(null)
    try {
      await downloadReportCsv(path, params, filenameBase)
    } catch (e) {
      console.error(e)
      setErr(e instanceof Error ? e.message : 'Export failed')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <Button type="button" variant="outline" size="sm" disabled={disabled || pending} onClick={onClick}>
        <Download className="mr-2 h-4 w-4" />
        {pending ? 'Exporting…' : 'Export CSV'}
      </Button>
      {err ? <span className="max-w-xs text-xs text-red-600 dark:text-red-400">{err}</span> : null}
    </div>
  )
}
