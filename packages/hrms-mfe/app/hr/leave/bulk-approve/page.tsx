'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { apiClient } from '@etelios/shared'

interface LeaveApplication {
  id: string
  employee: string
  type: string
  dates: string
  days: number
}

function mapRawToApp(raw: Record<string, unknown>): LeaveApplication {
  const id = (raw.request_id ?? raw.id ?? raw._id ?? '') as string
  const start = (raw.from_date ?? raw.fromDate ?? raw.startDate) as string | undefined
  const end = (raw.to_date ?? raw.toDate ?? raw.endDate) as string | undefined
  const dates = start && end
    ? `${new Date(start).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })} - ${new Date(end).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}`
    : 'N/A'
  const employee = (raw.employee_name ?? raw.employeeName ?? (raw.employee as Record<string, string>)?.name ?? raw.employee_id ?? 'Unknown') as string
  const type = (raw.leave_type ?? raw.leaveType ?? raw.type ?? '—') as string
  const days = Number(raw.days ?? raw.totalDays ?? 0)
  return { id, employee, type, dates, days }
}

export default function BulkApprovalPage() {
  const router = useRouter()
  const [action, setAction] = useState<'approve' | 'reject'>('approve')
  const [comment, setComment] = useState('')
  const [applications, setApplications] = useState<LeaveApplication[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const fetchPending = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await apiClient.get('/api/hr/leaves', { params: { status: 'Pending', limit: 100, page: 1 } })
      const data = res?.data ?? res
      const list = Array.isArray(data) ? data : (data?.data ?? [])
      setApplications(list.map((raw: Record<string, unknown>) => mapRawToApp(raw)))
      setSelectedIds([])
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load pending requests')
      setApplications([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPending()
  }, [fetchPending])

  const toggleId = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  const selectAll = () => setSelectedIds(applications.map(a => a.id))
  const clearSelection = () => setSelectedIds([])

  const selectedApplications = applications.filter(a => selectedIds.includes(a.id))
  const totalDays = selectedApplications.reduce((sum, app) => sum + app.days, 0)

  const handleExecute = async () => {
    if (selectedIds.length === 0) {
      setSubmitMessage({ type: 'error', text: 'Select at least one application.' })
      return
    }
    if (action === 'reject' && !comment.trim()) {
      setSubmitMessage({ type: 'error', text: 'Comment or reason is required for rejection.' })
      return
    }
    setSubmitting(true)
    setSubmitMessage(null)
    try {
      const res = await apiClient.post('/api/hr/leaves/bulk-action', {
        request_ids: selectedIds,
        action,
        comments: comment.trim() || undefined,
        ...(action === 'reject' && { reason: comment.trim() })
      })
      const body = res.data as { success?: boolean; error?: string; message?: string; data?: unknown }
      const ok = body?.success ?? (body?.data != null && !body?.error)
      if (ok) {
        setSubmitMessage({ type: 'success', text: 'Bulk action completed successfully.' })
        await fetchPending()
      } else {
        setSubmitMessage({ type: 'error', text: (body?.message ?? body?.error) ?? 'Bulk action failed.' })
      }
    } catch (e: unknown) {
      setSubmitMessage({ type: 'error', text: e instanceof Error ? e.message : 'Request failed.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Layout title="Bulk Approval" subtitle="Approve or reject multiple leave applications">
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 text-sm text-red-800 dark:text-red-200">
            {error}
            <Button variant="ghost" size="sm" className="ml-2" onClick={() => fetchPending()}>Retry</Button>
          </div>
        )}

        {submitMessage && (
          <div className={`rounded-lg p-3 text-sm ${submitMessage.type === 'success' ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200' : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200'}`}>
            {submitMessage.text}
          </div>
        )}

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              PENDING APPLICATIONS {loading ? '(loading…)' : `(${applications.length})`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
              </div>
            ) : applications.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 py-4">No pending leave requests.</p>
            ) : (
              <>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {applications.map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(app.id)}
                          onChange={() => toggleId(app.id)}
                          className="rounded border-gray-300"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {app.employee} – {app.type} – {app.dates} ({app.days} days)
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" onClick={selectAll}>Select All</Button>
                  <Button variant="outline" size="sm" onClick={clearSelection}>Clear Selection</Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">BULK ACTION</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="approve-all"
                  name="action"
                  value="approve"
                  checked={action === 'approve'}
                  onChange={() => setAction('approve')}
                  className="h-4 w-4 text-blue-600"
                />
                <Label htmlFor="approve-all" className="text-gray-700 dark:text-gray-300">Approve All Selected</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="reject-all"
                  name="action"
                  value="reject"
                  checked={action === 'reject'}
                  onChange={() => setAction('reject')}
                  className="h-4 w-4 text-blue-600"
                />
                <Label htmlFor="reject-all" className="text-gray-700 dark:text-gray-300">Reject All Selected (reason required)</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">COMMENT / REASON</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder={action === 'reject' ? 'Rejection reason (required)' : 'Optional comment for approvals'}
              className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
            />
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Character Count: {comment.length}/500</p>
          </CardContent>
        </Card>

        {selectedIds.length > 0 && (
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">SUMMARY</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Selected:</span>
                  <span className="font-semibold text-gray-900 dark:text-white ml-2">{selectedIds.length}</span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Total days:</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400 ml-2">{totalDays} days</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button
            onClick={handleExecute}
            disabled={submitting || selectedIds.length === 0 || (action === 'reject' && !comment.trim())}
            className={action === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700 text-white'}
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Execute Bulk Action
          </Button>
        </div>
      </div>
    </Layout>
  )
}
