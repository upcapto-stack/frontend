'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { jtsClient } from '@/lib/api/jts-client'
import { jtsToast } from '@/lib/jts-notify'
import { Loader2 } from 'lucide-react'

function JsonBlock({ value }: { value: unknown }) {
  return (
    <pre className="text-xs overflow-x-auto max-h-72 overflow-y-auto rounded-md border border-border p-3 bg-muted/30 mt-2">
      {value === undefined || value === null
        ? String(value)
        : JSON.stringify(value, null, 2)}
    </pre>
  )
}

export function PolicyApiPanels() {
  const [slaPolicies, setSlaPolicies] = useState<unknown | null>(null)
  const [slaPolicyId, setSlaPolicyId] = useState('')
  const [slaOne, setSlaOne] = useState<unknown | null>(null)
  const [recurrence, setRecurrence] = useState<unknown | null>(null)
  const [perfMetrics, setPerfMetrics] = useState<unknown | null>(null)
  const [catalogSample, setCatalogSample] = useState<unknown | null>(null)
  const [busy, setBusy] = useState<string | null>(null)

  const run = async (key: string, fn: () => Promise<unknown>) => {
    setBusy(key)
    try {
      const v = await fn()
      jtsToast.success('Loaded.')
      return v
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Request failed')
      return null
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">SLA policies (compat)</CardTitle>
          <p className="text-sm text-muted-foreground font-normal">
            <code className="text-xs">GET /jts/sla-policies</code> and{' '}
            <code className="text-xs">GET /jts/sla-policies/:id</code> — manager+ on the service.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            size="sm"
            variant="secondary"
            disabled={busy !== null}
            onClick={async () => {
              const v = await run('sla', () => jtsClient.listSlaPolicies())
              setSlaPolicies(v)
            }}
          >
            {busy === 'sla' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Load policy list'}
          </Button>
          {slaPolicies != null && <JsonBlock value={slaPolicies} />}
          <div className="pt-2 space-y-2">
            <Label htmlFor="sla-policy-id">Policy id</Label>
            <div className="flex flex-wrap gap-2">
              <Input
                id="sla-policy-id"
                placeholder="Mongo id"
                value={slaPolicyId}
                onChange={(e) => setSlaPolicyId(e.target.value)}
                className="max-w-md"
              />
              <Button
                size="sm"
                variant="outline"
                disabled={busy !== null || !slaPolicyId.trim()}
                onClick={async () => {
                  const v = await run('sla1', () => jtsClient.getSlaPolicyById(slaPolicyId.trim()))
                  setSlaOne(v)
                }}
              >
                {busy === 'sla1' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Load one'}
              </Button>
            </div>
            {slaOne != null && <JsonBlock value={slaOne} />}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recurrence rules</CardTitle>
          <p className="text-sm text-muted-foreground font-normal">
            <code className="text-xs">GET /jts/recurrence-rules</code>
          </p>
        </CardHeader>
        <CardContent>
          <Button
            size="sm"
            variant="secondary"
            disabled={busy !== null}
            onClick={async () => {
              const v = await run('rec', () => jtsClient.getRecurrenceRules({ limit: '50' }))
              setRecurrence(v)
            }}
          >
            {busy === 'rec' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Load recurrence rules'}
          </Button>
          {recurrence != null && <JsonBlock value={recurrence} />}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Performance metrics (sample)</CardTitle>
          <p className="text-sm text-muted-foreground font-normal">
            <code className="text-xs">GET /jts/performance/metrics</code>
          </p>
        </CardHeader>
        <CardContent>
          <Button
            size="sm"
            variant="secondary"
            disabled={busy !== null}
            onClick={async () => {
              const v = await run('perf', () => jtsClient.getPerformanceMetrics({ limit: '20' }))
              setPerfMetrics(v)
            }}
          >
            {busy === 'perf' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Load metrics'}
          </Button>
          {perfMetrics != null && <JsonBlock value={perfMetrics} />}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Catalog org nodes (sample)</CardTitle>
          <p className="text-sm text-muted-foreground font-normal">
            Uses <code className="text-xs">jtsClient.getCatalogOrgNodes</code> (same-origin catalog proxy).
          </p>
        </CardHeader>
        <CardContent>
          <Button
            size="sm"
            variant="secondary"
            disabled={busy !== null}
            onClick={async () => {
              const v = await run('cat', () => jtsClient.getCatalogOrgNodes({ limit: '30' }))
              setCatalogSample(v)
            }}
          >
            {busy === 'cat' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Load org nodes'}
          </Button>
          {catalogSample != null && <JsonBlock value={catalogSample} />}
        </CardContent>
      </Card>
    </div>
  )
}
