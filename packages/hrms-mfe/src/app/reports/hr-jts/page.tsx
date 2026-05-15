'use client'

import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts'
import AdminLayout from '@/components/layout/AdminLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useStoresList } from '@/hooks/useStoresList'
import {
  anonymizeName,
  canViewSalary,
  canViewTechnicianNames,
  useAttendancePayroll,
  useJTSProductivity,
  useTechnicianBreakage,
} from '../_hooks/useHRJTSReports'
import { useAuth } from '@etelios/shared/hooks/useAuth'

const STORE_SELECT_NONE = '__report_store_none__'

const TABS = ['Attendance & Payroll', 'JTS Productivity', 'Technician Breakage'] as const
type Tab = (typeof TABS)[number]

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default function HrJtsReportsPage() {
  const { user } = useAuth()
  const canSalary = canViewSalary(user?.role)
  const canTechNames = canViewTechnicianNames(user?.role)
  const [activeTab, setActiveTab] = useState<Tab>('Attendance & Payroll')
  const [storeId, setStoreId] = useState('')
  const [month, setMonth] = useState(monthKey(new Date()))
  const { stores: rawStores, loading: storesLoading } = useStoresList()
  const storeOptions = useMemo(
    () =>
      rawStores
        .map((s: Record<string, unknown>) => ({
          // Analytics endpoints expect store code-like IDs (e.g. WH001, LT-11), not DB object ids.
          id: String(s.code ?? s.storeId ?? s.id ?? '').trim(),
          name:
            String(s.name ?? s.storeName ?? '').trim() ||
            String(s.code ?? s.storeId ?? s.id ?? '').trim(),
        }))
        .filter((s) => s.id),
    [rawStores]
  )
  const storeSelectValue = storeId.trim() ? storeId : STORE_SELECT_NONE

  const apQ = useAttendancePayroll(storeId, month)
  const jtsQ = useJTSProductivity(storeId, month)
  const techQ = useTechnicianBreakage(storeId, month)

  return (
    <AdminLayout>
      <div className="space-y-4 p-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">HR &amp; JTS reports</h1>

        <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div className="space-y-1">
            <Label className="text-xs text-gray-500">Store</Label>
            <Select
              value={storeSelectValue}
              onValueChange={(v) => setStoreId(v === STORE_SELECT_NONE ? '' : v)}
              disabled={storesLoading}
            >
              <SelectTrigger className="w-[min(100%,280px)]">
                <SelectValue placeholder={storesLoading ? 'Loading stores…' : 'Select store'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={STORE_SELECT_NONE}>
                  {storesLoading ? 'Loading stores…' : 'Select store…'}
                </SelectItem>
                {storeOptions.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-gray-500">Month</Label>
            <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="mt-1 w-44" />
          </div>
        </div>

        {activeTab === 'Attendance & Payroll' ? (
          <AttendancePayrollPanel q={apQ} canSalary={canSalary} />
        ) : null}
        {activeTab === 'JTS Productivity' ? <JtsProductivityPanel q={jtsQ} /> : null}
        {activeTab === 'Technician Breakage' ? (
          <TechnicianBreakagePanel q={techQ} canSalary={canSalary} canTechNames={canTechNames} />
        ) : null}
      </div>
    </AdminLayout>
  )
}

function AttendancePayrollPanel({
  q,
  canSalary,
}: {
  q: ReturnType<typeof useAttendancePayroll>
  canSalary: boolean
}) {
  if (!q.data && !q.loading && !q.error) {
    return <p className="text-sm text-gray-400">Enter store and month.</p>
  }
  if (q.loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      </div>
    )
  }
  if (q.error) {
    return (
      <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
        ⚠ {q.error}
        <button type="button" className="ml-2 underline" onClick={() => void q.refetch()}>
          Retry
        </button>
      </div>
    )
  }
  if (!q.data) return null
  const d = q.data
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 text-sm">
        <div className="rounded border p-2 dark:border-gray-700">Staff: {d.summary.totalStaff}</div>
        <div className="rounded border p-2 dark:border-gray-700">Working days: {d.workingDays}</div>
        <div className="rounded border p-2 dark:border-gray-700">Avg attendance: {d.summary.avgAttendancePct}%</div>
        <div className="rounded border p-2 dark:border-gray-700">
          Payroll: {canSalary ? `₹${d.summary.totalPayrollCost.toLocaleString('en-IN')}` : '—'}
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Staff × day heatmap needs per-day attendance from the API; until then, use the table and chart below.
      </p>
      {canSalary && d.staff.length > 0 ? (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
              <XAxis type="number" dataKey="attendancePct" name="Attendance %" unit="%" domain={[0, 100]} />
              <YAxis type="number" dataKey="netPayroll" name="Net payroll" tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <ZAxis type="number" dataKey="daysPresent" range={[40, 400]} />
              <Tooltip
                formatter={(value: number, name: string) =>
                  name === 'netPayroll' ? `₹${value.toLocaleString('en-IN')}` : value
                }
              />
              <Scatter name="Staff" data={d.staff.map((s) => ({ ...s }))} fill="#6366f1" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      ) : null}
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full min-w-[800px] text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Name</th>
              <th className="p-2">Attendance %</th>
              <th className="p-2">OT (h)</th>
              {canSalary ? (
                <>
                  <th className="p-2">Gross</th>
                  <th className="p-2">Net</th>
                </>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {d.staff.map((s) => (
              <tr key={s.employeeId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.attendancePct}%</td>
                <td className="p-2">{s.overtimeHours}</td>
                {canSalary ? (
                  <>
                    <td className="p-2">₹{s.grossSalary.toLocaleString('en-IN')}</td>
                    <td className="p-2">₹{s.netPayroll.toLocaleString('en-IN')}</td>
                  </>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function JtsProductivityPanel({ q }: { q: ReturnType<typeof useJTSProductivity> }) {
  if (!q.data && !q.loading && !q.error) {
    return <p className="text-sm text-gray-400">Enter store and month.</p>
  }
  if (q.loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      </div>
    )
  }
  if (q.error) {
    return (
      <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
        ⚠ {q.error}
        <button type="button" className="ml-2 underline" onClick={() => void q.refetch()}>
          Retry
        </button>
      </div>
    )
  }
  if (!q.data) return null
  const d = q.data
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-2 text-sm md:grid-cols-5">
        <div className="rounded border p-2 dark:border-gray-700">Created: {d.summary.totalTasksCreated}</div>
        <div className="rounded border p-2 dark:border-gray-700">Completed: {d.summary.totalTasksCompleted}</div>
        <div className="rounded border p-2 dark:border-gray-700">Completion: {d.summary.completionRate}%</div>
        <div className="rounded border p-2 dark:border-gray-700">Avg resolve (h): {d.summary.avgResolutionHours}</div>
        <div className="rounded border p-2 dark:border-gray-700">SLA breach: {d.summary.slaBreachRate}%</div>
      </div>
      <div className="rounded border p-2 text-sm dark:border-gray-700">Overdue: {d.summary.overdueTasks}</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={d.weeklyTrend}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="created" name="Created" fill="#6366f1" />
            <Bar dataKey="completed" name="Completed" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Assignee</th>
              <th className="p-2">Assigned</th>
              <th className="p-2">Done</th>
              <th className="p-2">Rate</th>
            </tr>
          </thead>
          <tbody>
            {d.byAssignee.map((a) => (
              <tr key={a.employeeId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{a.name}</td>
                <td className="p-2">{a.assigned}</td>
                <td className="p-2">{a.completed}</td>
                <td className="p-2">{a.completionRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function TechnicianBreakagePanel({
  q,
  canSalary,
  canTechNames,
}: {
  q: ReturnType<typeof useTechnicianBreakage>
  canSalary: boolean
  canTechNames: boolean
}) {
  if (!q.data && !q.loading && !q.error) {
    return <p className="text-sm text-gray-400">Enter store and month.</p>
  }
  if (q.loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      </div>
    )
  }
  if (q.error) {
    return (
      <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
        ⚠ {q.error}
        <button type="button" className="ml-2 underline" onClick={() => void q.refetch()}>
          Retry
        </button>
      </div>
    )
  }
  if (!q.data) return null
  const d = q.data
  const chartRows = d.technicians.slice(0, 12).map((t, i) => ({
    label: anonymizeName(t.name, i, canTechNames).slice(0, 14),
    breakages: t.breakages,
    value: t.breakageValue,
  }))
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Total breakages: <strong>{d.summary.totalBreakages}</strong>
        {canSalary ? (
          <>
            {' '}
            · Value ₹{d.summary.totalValue.toLocaleString('en-IN')}
          </>
        ) : null}
      </p>
      {chartRows.length > 0 ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartRows}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={0} angle={-18} textAnchor="end" height={56} />
              <YAxis yAxisId="left" allowDecimals={false} />
              {canSalary ? <YAxis yAxisId="right" orientation="right" tickFormatter={(v) => `₹${v}`} /> : null}
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="breakages" name="Breakages" fill="#f97316" />
              {canSalary ? <Bar yAxisId="right" dataKey="value" name="Value (₹)" fill="#6366f1" /> : null}
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : null}
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Technician</th>
              <th className="p-2">Orders</th>
              <th className="p-2">Breakages</th>
              <th className="p-2">Rate</th>
            </tr>
          </thead>
          <tbody>
            {d.technicians.map((t, i) => (
              <tr key={t.employeeId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{anonymizeName(t.name, i, canTechNames)}</td>
                <td className="p-2">{t.ordersHandled}</td>
                <td className="p-2">{t.breakages}</td>
                <td className="p-2">{t.breakageRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
