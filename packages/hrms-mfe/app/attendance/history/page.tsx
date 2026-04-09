'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { apiClient, toDisplayTime } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { getErrorMessage } from '@/lib/api-utils'
import { getCurrentEmployeeId, getCurrentEmployeeIdStrict } from '@/lib/auth-helpers'

type Row = Record<string, unknown>

function listFromResponse(data: unknown): Row[] {
  if (Array.isArray(data)) return data as Row[]
  if (data && typeof data === 'object') {
    const d = data as { data?: unknown; records?: unknown; items?: unknown }
    if (Array.isArray(d.data)) return d.data as Row[]
    if (Array.isArray(d.records)) return d.records as Row[]
    if (Array.isArray(d.items)) return d.items as Row[]
  }
  return []
}

function isoDate(d: Date) {
  return d.toISOString().split('T')[0]
}

export default function AttendanceHistoryPage() {
  const [from, setFrom] = useState(() => {
    const t = new Date()
    t.setDate(t.getDate() - 30)
    return isoDate(t)
  })
  const [to, setTo] = useState(() => isoDate(new Date()))
  const [rows, setRows] = useState<Row[]>([])
  const [summary, setSummary] = useState<unknown>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const employeeId = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId() ?? ''

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const startIso = `${from}T00:00:00.000Z`
      const endIso = `${to}T23:59:59.999Z`

      const historyParams: Record<string, string> = {
        startDate: startIso,
        endDate: endIso,
        limit: '100',
      }
      if (employeeId) {
        historyParams.employeeId = employeeId
      }

      const [histRes, sumRes] = await Promise.allSettled([
        apiClient.get('/api/attendance/history', { params: historyParams }),
        apiClient.get('/api/attendance/summary', {
          params: { startDate: startIso, endDate: endIso, ...(employeeId ? { employeeId } : {}) },
        }),
      ])

      if (histRes.status === 'fulfilled') {
        const body = histRes.value.data as { data?: unknown }
        setRows(listFromResponse(body?.data ?? histRes.value.data))
      } else {
        setRows([])
        setError(getErrorMessage(histRes.reason) || 'History request failed.')
      }

      if (sumRes.status === 'fulfilled') {
        const body = sumRes.value.data as { data?: unknown }
        setSummary(body?.data ?? sumRes.value.data)
      } else {
        setSummary(null)
      }
    } catch (e) {
      setError(getErrorMessage(e) || 'Failed to load attendance.')
    } finally {
      setLoading(false)
    }
  }, [from, to, employeeId])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <AppLayout>
      <div className="container max-w-6xl py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2">
              <Link href="/attendance">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Attendance
              </Link>
            </Button>
            <h1 className="text-2xl font-semibold">Attendance history</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Uses <code className="text-xs">GET /api/attendance/history</code> and{' '}
              <code className="text-xs">GET /api/attendance/summary</code> (ISO date range).
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Range</CardTitle>
            <CardDescription>Summary requires ISO start/end; adjust dates and refresh.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4 items-end">
            <div className="space-y-2">
              <Label htmlFor="from">From</Label>
              <Input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To</Label>
              <Input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
            <Button onClick={() => void load()} disabled={loading}>
              Apply
            </Button>
          </CardContent>
        </Card>

        {summary != null && (
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto max-h-48">
                {JSON.stringify(summary, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-900 text-sm p-3">{error}</div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Records</CardTitle>
            <CardDescription>
              {employeeId ? `Employee: ${employeeId}` : 'JWT-scoped employee (if backend supports).'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading…</p>
            ) : rows.length === 0 ? (
              <p className="text-sm text-muted-foreground">No rows. Backend may return a different JSON shape.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4">Check in</th>
                      <th className="py-2 pr-4">Check out</th>
                      <th className="py-2 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => {
                      const date =
                        (r.date as string) ||
                        (r.workDate as string) ||
                        (r.day as string) ||
                        '—'
                      const cin = r.clockIn ?? r.checkIn ?? r.check_in
                      const cout = r.clockOut ?? r.checkOut ?? r.check_out
                      const st = (r.status as string) || '—'
                      return (
                        <tr key={i} className="border-b border-border/60">
                          <td className="py-2 pr-4">{String(date)}</td>
                          <td className="py-2 pr-4">{toDisplayTime(cin) || '—'}</td>
                          <td className="py-2 pr-4">{toDisplayTime(cout) || '—'}</td>
                          <td className="py-2 pr-4">{st}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
