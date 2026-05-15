'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import { useAuth } from '@etelios/shared/hooks/useAuth'
import { downloadCSV } from '@etelios/shared/utils'
import { Button } from '@/components/ui/button'

function cleanParams(params: Record<string, string>) {
  return Object.fromEntries(Object.entries(params).filter(([, v]) => Boolean(v)))
}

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
  const { token, user, isReady } = useAuth()
  const [pending, setPending] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onClick() {
    setPending(true)
    setErr(null)
    try {
      const tenantId = user?.tenantId
      if (!isReady || !token || !tenantId) {
        setErr('Sign in required')
        return
      }
      await downloadCSV(path, cleanParams(params), filenameBase, token, tenantId)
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
