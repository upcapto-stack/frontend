'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense, useMemo, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  ArrowLeft,
  Loader2,
  RefreshCw,
  Lock,
  Send,
  ShieldAlert,
  CheckCircle2,
  XCircle,
} from 'lucide-react'
import {
  buildPayrollCycleRef,
  getPayrollCycle,
  getPayrollCycleReconcile,
  freezePayrollCycle,
  postPayrollCycleToFinance,
  submitPayrollCycleToHr,
  startFinanceReview,
  postFinanceDecision,
  getPayrollCycleAuditTrail,
  getEmployeeMasterGate,
  getAttendanceLeaveGate,
  getPayrollValidationGate,
  gatesAllOk,
  canPerformAction,
  allowedActionsMode,
} from '@/lib/services/payroll-workflow-api'
import {
  interpretPayrollWorkflowFailure,
  interpretPayrollRunAxiosError,
} from '@/lib/payroll-workflow-errors'
import { getFinancialExpensesBySource } from '@/lib/services/financial-api'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'
import type { ApiResponse } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'

function readReconcileMatched(payload: unknown): boolean | null {
  if (payload == null || typeof payload !== 'object') return null
  const o = payload as Record<string, unknown>
  if (typeof o.matched === 'boolean') return o.matched
  const inner = o.data
  if (inner && typeof inner === 'object' && 'matched' in (inner as object)) {
    const m = (inner as Record<string, unknown>).matched
    return typeof m === 'boolean' ? m : null
  }
  return null
}

function PayrollProcessPreviewContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const month = searchParams.get('month') || String(new Date().getMonth() + 1)
  const year = searchParams.get('year') || String(new Date().getFullYear())
  const monthNum = parseInt(String(month), 10) || 1
  const yearNum = parseInt(String(year), 10) || new Date().getFullYear()
  const payrollDate =
    searchParams.get('payrollDate') || new Date().toISOString().split('T')[0]

  const cycleRef = useMemo(() => buildPayrollCycleRef(monthNum, yearNum), [monthNum, yearNum])

  const [cycle, setCycle] = useState<PayrollCycleSnapshot | null>(null)
  const [cycleLoadError, setCycleLoadError] = useState<string | null>(null)
  const [loadingCycle, setLoadingCycle] = useState(true)

  const [gEm, setGEm] = useState<unknown>(null)
  const [gAl, setGAl] = useState<unknown>(null)
  const [gVal, setGVal] = useState<unknown>(null)
  const [gatesLoading, setGatesLoading] = useState(false)
  const [gatesError, setGatesError] = useState<string | null>(null)

  const [financeStoreId, setFinanceStoreId] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('BANK_TRANSFER')
  const [financeComment, setFinanceComment] = useState('')
  const [decisionBusy, setDecisionBusy] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [auditPreview, setAuditPreview] = useState<unknown>(null)
  const [reconcilePreview, setReconcilePreview] = useState<unknown>(null)

  useEffect(() => {
    const v = process.env.NEXT_PUBLIC_PAYROLL_FINANCE_STORE_ID?.trim()
    if (v) setFinanceStoreId(v)
  }, [])

  const refreshCycle = useCallback(async () => {
    setLoadingCycle(true)
    setCycleLoadError(null)
    const res = await getPayrollCycle(cycleRef)
    if (res.success && res.data) {
      setCycle(res.data as PayrollCycleSnapshot)
    } else {
      setCycle(null)
      setCycleLoadError(
        (res.error as string) || res.message || 'Could not load payroll cycle (backend may be down).'
      )
    }
    setLoadingCycle(false)
  }, [cycleRef])

  useEffect(() => {
    void refreshCycle()
  }, [refreshCycle])

  const refreshGates = useCallback(async () => {
    setGatesLoading(true)
    setGatesError(null)
    try {
      const [a, b, c] = await Promise.all([
        getEmployeeMasterGate(monthNum, yearNum),
        getAttendanceLeaveGate(monthNum, yearNum),
        getPayrollValidationGate(monthNum, yearNum),
      ])
      const err: string[] = []
      if (!a.success) err.push(String(a.message || a.error || 'employee-master gate'))
      if (!b.success) err.push(String(b.message || b.error || 'attendance-leave gate'))
      if (!c.success) err.push(String(c.message || c.error || 'validation gate'))
      setGatesError(err.length ? err.join(' · ') : null)
      setGEm(a.data)
      setGAl(b.data)
      setGVal(c.data)
    } finally {
      setGatesLoading(false)
    }
  }, [monthNum, yearNum])

  useEffect(() => {
    void refreshGates()
  }, [refreshGates])

  const version = cycle?.version
  const allowed = cycle?.allowedActions
  const allowedMode = allowedActionsMode(allowed)

  const gatesOk = gatesAllOk(gEm, gAl, gVal)
  const canDryRun = canPerformAction(allowed, 'dry_run')
  const canFinalRun = gatesOk && canPerformAction(allowed, 'final_run')

  const statusStr = String(cycle?.status ?? '')
  /** HR / finance approval steps only — frozen/posted cycles must not re-submit HR or re-approve. */
  const approvalPhaseClosed = /FROZEN|POSTED|RECONCILED/i.test(statusStr)
  /** Posting already completed. */
  const postingComplete = /POSTED|RECONCILED/i.test(statusStr)

  const showMsg = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 10000)
  }

  const startRun = async (dryRun: boolean) => {
    if (!dryRun && !gatesOk) {
      showMsg('error', 'All gates must pass before a final run.')
      return
    }
    if (dryRun && !canDryRun) {
      showMsg('error', 'Dry run is not permitted for this cycle state.')
      return
    }
    if (!dryRun && !canFinalRun) {
      showMsg('error', 'Final run is not permitted (gates or allowedActions).')
      return
    }
    try {
      setDecisionBusy(true)
      await apiClient.post('/api/payroll/process', {
        month: monthNum,
        year: yearNum,
        payrollDate,
        dryRun,
      })
      showMsg('success', dryRun ? 'Dry run started.' : 'Payroll run started.')
      void refreshCycle()
    } catch (e: unknown) {
      const interp = interpretPayrollRunAxiosError(e)
      showMsg('error', interp.message)
      if (interp.shouldRefreshCycle) void refreshCycle()
    } finally {
      setDecisionBusy(false)
    }
  }

  const runWorkflow = async (label: string, fn: () => Promise<ApiResponse<unknown>>) => {
    try {
      setDecisionBusy(true)
      const res = await fn()
      if (res.success) {
        showMsg('success', `${label} succeeded.`)
        await refreshCycle()
      } else {
        const interp = interpretPayrollWorkflowFailure(res)
        const ref = res._debug?.requestId
        showMsg('error', ref ? `${interp.message} (ref: ${ref})` : interp.message)
        if (interp.shouldRefreshCycle) await refreshCycle()
      }
    } finally {
      setDecisionBusy(false)
    }
  }

  const hrUserId =
    typeof cycle?.hrSubmittedBy === 'string' ? cycle.hrSubmittedBy : null

  return (
    <AppLayout>
      <div className="w-full max-w-5xl mx-auto px-3 sm:px-4 md:px-6 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Link href="/payroll/process">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payroll workflow</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Cycle {cycleRef} · Month {monthNum}/{yearNum}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => void refreshCycle()} disabled={loadingCycle}>
            {loadingCycle ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            <span className="ml-2">Refresh cycle</span>
          </Button>
        </div>

        {message && (
          <div
            role="alert"
            className={`mb-4 rounded-lg px-4 py-3 text-sm ${
              message.type === 'success'
                ? 'bg-green-50 text-green-900 dark:bg-green-900/30 dark:text-green-100'
                : 'bg-red-50 text-red-900 dark:bg-red-900/30 dark:text-red-100'
            }`}
          >
            {message.text}
          </div>
        )}

        {approvalPhaseClosed && cycle && (
          <div
            role="status"
            className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100"
          >
            Cycle status <strong>{String(cycle.status)}</strong>: HR approval and finance decision actions are
            closed. Use <strong>Post to finance</strong> / <strong>Reconcile</strong> / <strong>Audit</strong> as
            allowed by the server.
          </div>
        )}

        {allowedMode === 'unknown' && cycle && !cycleLoadError && (
          <div
            role="note"
            className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-950 dark:border-blue-800 dark:bg-blue-950/30 dark:text-blue-100"
          >
            The server did not return <code className="text-xs">allowedActions</code>. Actions are shown; the
            gateway will still enforce RBAC, MFA, and state rules.
          </div>
        )}

        {allowedMode === 'empty' && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-950 dark:border-red-800 dark:bg-red-950/30 dark:text-red-100"
          >
            The server returned an empty <code className="text-xs">allowedActions</code> list — no workflow
            transitions are available for this cycle in the current state.
          </div>
        )}

        <Card className="mb-4 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" />
              Cycle state (backend)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {loadingCycle && <p className="text-gray-500">Loading…</p>}
            {!loadingCycle && cycleLoadError && (
              <p className="text-amber-700 dark:text-amber-300">{cycleLoadError}</p>
            )}
            {!loadingCycle && cycle && (
              <>
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-gray-600 dark:text-gray-400">Status:</span>
                  <Badge variant="secondary">{String(cycle.status ?? 'unknown')}</Badge>
                  {cycle.version !== undefined && (
                    <span className="text-gray-500">version: {String(cycle.version)}</span>
                  )}
                </div>
                {Array.isArray(allowed) && allowed.length > 0 && (
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Allowed actions: </span>
                    {allowed.join(', ')}
                  </div>
                )}
                {hrUserId && (
                  <p className="text-xs text-gray-500">HR submitted by: {hrUserId}</p>
                )}
              </>
            )}
          </CardContent>
        </Card>

        <Card className="mb-4 border border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Gates</CardTitle>
            <Button size="sm" variant="outline" onClick={() => void refreshGates()} disabled={gatesLoading}>
              {gatesLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Recheck'}
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {gatesError && <p className="text-amber-700 text-sm">{gatesError}</p>}
            <GateRow label="Employee master" payload={gEm} />
            <GateRow label="Attendance & leave" payload={gAl} />
            <GateRow label="Salary / validation" payload={gVal} />
            <div className="flex items-center gap-2 pt-2">
              {gatesOk ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-amber-600" />
              )}
              <span>{gatesOk ? 'All gates report OK — final run allowed (if cycle permits).' : 'Fix failing gates before final run.'}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-4 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg">Run engine</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              disabled={decisionBusy || !canDryRun}
              variant="outline"
              onClick={() => void startRun(true)}
              title={!canDryRun ? 'Not allowed for this cycle' : undefined}
            >
              Dry run
            </Button>
            <Button
              disabled={decisionBusy || !canFinalRun}
              onClick={() => void startRun(false)}
              title={!canFinalRun ? 'Requires gates green and allowedActions' : undefined}
            >
              Start final run
            </Button>
            {!gatesOk && (
              <span className="text-xs text-amber-700 self-center">Final run disabled until gates pass.</span>
            )}
          </CardContent>
        </Card>

        <Card className="mb-4 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg">Approvals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={decisionBusy || !canPerformAction(allowed, 'hr_submit') || approvalPhaseClosed}
                onClick={() =>
                  runWorkflow('HR submit', () => submitPayrollCycleToHr(cycleRef, {}, version))
                }
              >
                HR submit
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={decisionBusy || !canPerformAction(allowed, 'finance_review') || approvalPhaseClosed}
                onClick={() =>
                  runWorkflow('Finance review', () => startFinanceReview(cycleRef, {}, version))
                }
              >
                Finance review
              </Button>
            </div>
            <div className="space-y-2">
              <Label>Finance comment</Label>
              <Textarea value={financeComment} onChange={(e) => setFinanceComment(e.target.value)} rows={2} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                className="bg-green-700 hover:bg-green-800"
                disabled={decisionBusy || !canPerformAction(allowed, 'finance_approve') || approvalPhaseClosed}
                onClick={() =>
                  runWorkflow('Finance approve', () =>
                    postFinanceDecision(cycleRef, { decision: 'approve', comment: financeComment }, version)
                  )
                }
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="destructive"
                disabled={decisionBusy || !canPerformAction(allowed, 'finance_reject') || approvalPhaseClosed}
                onClick={() =>
                  runWorkflow('Finance reject', () =>
                    postFinanceDecision(cycleRef, { decision: 'reject', comment: financeComment }, version)
                  )
                }
              >
                Reject
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              If your account is the HR submitter, finance approval should be blocked by the backend (4-eyes).
            </p>
          </CardContent>
        </Card>

        <Card className="mb-4 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Freeze & post to finance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label>Store ID</Label>
                <Input value={financeStoreId} onChange={(e) => setFinanceStoreId(e.target.value)} placeholder="Store / cost center" />
              </div>
              <div>
                <Label>Payment method</Label>
                <Input value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                disabled={
                  decisionBusy ||
                  !canPerformAction(allowed, 'freeze') ||
                  /FROZEN|POSTED|RECONCILED/i.test(statusStr)
                }
                onClick={() =>
                  runWorkflow('Freeze', () => freezePayrollCycle(cycleRef, version))
                }
              >
                Freeze cycle
              </Button>
              <Button
                disabled={decisionBusy || !canPerformAction(allowed, 'post') || postingComplete}
                onClick={async () => {
                  const store = financeStoreId.trim()
                  if (!store) {
                    showMsg('error', 'Set store ID (or NEXT_PUBLIC_PAYROLL_FINANCE_STORE_ID).')
                    return
                  }
                  await runWorkflow('Post to finance', () =>
                    postPayrollCycleToFinance(cycleRef, { store_id: store, payment_method: paymentMethod }, version)
                  )
                }}
              >
                <Send className="h-4 w-4 mr-2" />
                Post to finance
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-4 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg">Reconcile & audit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={decisionBusy}
                onClick={async () => {
                  setDecisionBusy(true)
                  try {
                    const rec = await getPayrollCycleReconcile(cycleRef)
                    setReconcilePreview(rec.data)
                    const matched = readReconcileMatched(rec.data)
                    if (rec.success) {
                      showMsg(
                        matched === true ? 'success' : 'error',
                        matched === true
                          ? 'Reconciliation matched.'
                          : 'Reconciliation did not match — review payload.'
                      )
                    } else {
                      const interp = interpretPayrollWorkflowFailure(rec)
                      showMsg('error', interp.message)
                      if (interp.shouldRefreshCycle) void refreshCycle()
                    }
                    const exp = await getFinancialExpensesBySource(cycleRef)
                    if (exp.success) setAuditPreview({ reconcile: rec.data, expenses: exp.data })
                  } finally {
                    setDecisionBusy(false)
                  }
                }}
              >
                Load reconcile
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={decisionBusy}
                onClick={async () => {
                  const a = await getPayrollCycleAuditTrail(cycleRef)
                  if (a.success) showMsg('success', 'Audit trail loaded.')
                  else {
                    const interp = interpretPayrollWorkflowFailure(a)
                    showMsg('error', interp.message)
                    if (interp.shouldRefreshCycle) void refreshCycle()
                  }
                  setAuditPreview(a.data)
                }}
              >
                Audit trail
              </Button>
            </div>
            {reconcilePreview != null && (
              <pre className="text-xs bg-gray-50 dark:bg-gray-900 p-3 rounded overflow-auto max-h-48">
                {JSON.stringify(reconcilePreview, null, 2)}
              </pre>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

function gatePayloadOk(payload: unknown): boolean {
  if (payload == null || typeof payload !== 'object') return false
  const o = payload as Record<string, unknown>
  const data =
    o.data && typeof o.data === 'object' ? (o.data as Record<string, unknown>) : o
  if (typeof data.ok === 'boolean') return data.ok
  if (typeof data.passed === 'boolean') return data.passed
  if (data.status === 'PASS' || data.status === 'OK') return true
  return false
}

function GateRow({ label, payload }: { label: string; payload: unknown }) {
  const ok = gatePayloadOk(payload)
  return (
    <div className="rounded-md border border-gray-200 dark:border-gray-700 p-3">
      <div className="flex items-center justify-between mb-1">
        <span className="font-medium">{label}</span>
        {ok ? (
          <Badge className="bg-green-100 text-green-800">OK</Badge>
        ) : (
          <Badge variant="destructive">Check</Badge>
        )}
      </div>
      {payload != null && (
        <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto max-h-24">
          {JSON.stringify(payload, null, 2)}
        </pre>
      )}
    </div>
  )
}

export default function PayrollProcessPreviewPage() {
  return (
    <Suspense
      fallback={
        <AppLayout>
          <div className="p-8 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        </AppLayout>
      }
    >
      <PayrollProcessPreviewContent />
    </Suspense>
  )
}
