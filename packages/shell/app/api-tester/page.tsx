'use client'

import { useState } from 'react'
import { useAuthStore } from '@etelios/shared'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@etelios/shared/components/ui'
import { Button } from '@etelios/shared/components/ui'
import { Badge } from '@etelios/shared/components/ui'
import { CheckCircle, XCircle, RefreshCw, ListChecks } from 'lucide-react'

interface ApiResult {
  name: string
  method: string
  url: string
  status: number
  ok: boolean
  message: string
  timeMs: number
}

const getEndpoints = (employeeId: string, date: string): { name: string; method: string; url: string }[] => [
  { name: 'Attendance Today', method: 'GET', url: `/api/attendance/today?employeeId=${employeeId}&date=${date}` },
  { name: 'Attendance Stats', method: 'GET', url: `/api/attendance/stats?employeeId=${employeeId}` },
  { name: 'Attendance List', method: 'GET', url: `/api/attendance?employeeId=${employeeId}&date=${date}` },
  { name: 'Time Tracking', method: 'GET', url: `/api/hr/time-tracking?employeeId=${employeeId}&date=${date}` },
  { name: 'Roster', method: 'GET', url: `/api/roster?employeeId=${employeeId}&date=${date}` },
  { name: 'Performance', method: 'GET', url: `/api/hr/performance/me` },
  { name: 'Leaves / Balance', method: 'GET', url: `/api/attendance/leave/balances` },
  { name: 'Payroll Preview', method: 'GET', url: `/api/payroll/preview?employeeId=${employeeId}` },
  { name: 'Auth Profile', method: 'GET', url: `/api/auth/profile` },
]

export default function APITesterPage() {
  const { token, user, isAuthenticated } = useAuthStore()
  const employeeId = (user as any)?.employeeId ?? (user as any)?.employee_id ?? 'EMP-REQUIRED'
  const today = typeof window !== 'undefined' ? new Date().toISOString().split('T')[0] : ''

  const [results, setResults] = useState<ApiResult[]>([])
  const [loading, setLoading] = useState(false)

  const runTests = async () => {
    setLoading(true)
    setResults([])
    const endpoints = getEndpoints(employeeId, today)
    const next: ApiResult[] = []

    for (const ep of endpoints) {
      const start = Date.now()
      try {
        const url = ep.url.startsWith('http') ? ep.url : `${window.location.origin}${ep.url}`
        const res = await fetch(url, {
          method: ep.method,
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        })
        const timeMs = Date.now() - start
        let message = res.statusText
        try {
          const body = await res.json()
          message = body?.message ?? body?.error ?? body?.hint ?? (body?.required ? `Required: ${(body.required as string[]).join(', ')}` : null) ?? message
        } catch {
          const text = await res.text().catch(() => '')
          if (text) message = text.slice(0, 200)
        }
        next.push({
          name: ep.name,
          method: ep.method,
          url: ep.url,
          status: res.status,
          ok: res.ok,
          message: String(message),
          timeMs,
        })
      } catch (err: any) {
        next.push({
          name: ep.name,
          method: ep.method,
          url: ep.url,
          status: 0,
          ok: false,
          message: err?.message ?? 'Network error',
          timeMs: Date.now() - start,
        })
      }
      setResults([...next])
    }

    setLoading(false)
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <ListChecks className="h-6 w-6" />
              API Tester – Kaunsi API Nahi Chal Rahi
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Login karke &quot;Test all APIs&quot; dabayein. Har API ka status aur error message yahan dikhega.
            </p>
          </div>
          <Button onClick={runTests} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Testing...' : 'Test all APIs'}
          </Button>
        </div>

        {!isAuthenticated && (
          <Card className="mb-6 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
            <CardContent className="pt-6">
              <p className="text-amber-800 dark:text-amber-200">
                Pehle login karein. Tab &quot;Test all APIs&quot; chalega aur saari APIs aapke token se call hongi.
              </p>
            </CardContent>
          </Card>
        )}

        {isAuthenticated && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Logged in as <strong>{user?.email}</strong> • EmployeeId: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">{employeeId}</code>
          </p>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Results</CardTitle>
            <CardDescription>
              200 = OK. 401 = Login required. 403 = Permission missing (galat message yahan dikhega).
            </CardDescription>
          </CardHeader>
          <CardContent>
            {results.length === 0 && !loading && (
              <p className="text-gray-500 dark:text-gray-400 py-8 text-center">
                &quot;Test all APIs&quot; dabayein to yahan result aayega.
              </p>
            )}
            {results.length > 0 && (
              <div className="space-y-3">
                {results.map((r, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-lg border ${
                      r.ok ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'
                    }`}
                  >
                    {r.ok ? (
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 dark:text-white">{r.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{r.method} {r.url}</div>
                      {!r.ok && (
                        <div className="text-sm text-red-700 dark:text-red-300 mt-1">
                          <strong>Galat kya hai:</strong> {r.message}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant={r.ok ? 'default' : 'destructive'}>
                        {r.status || 'ERR'}
                      </Badge>
                      <span className="text-xs text-gray-500">{r.timeMs}ms</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
