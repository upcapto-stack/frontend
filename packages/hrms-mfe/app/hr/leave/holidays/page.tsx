'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@etelios/shared'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Plus, Download, Upload, Edit, Trash2, Calendar, AlertCircle, ArrowLeft, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

type HolidayType = 'National' | 'Regional' | 'Religious'

interface HolidayRow {
  id: string
  /** YYYY-MM-DD in local calendar for matching */
  isoDateKey: string
  /** Formatted for table */
  dateLabel: string
  name: string
  type: HolidayType
  applicableTo: string
}

interface BlackoutRow {
  id: string
  startLabel: string
  endLabel: string
  description: string
  applicableTo: string
  leaveTypes: string[]
}

function parseToDate(raw: unknown): Date | null {
  if (raw == null) return null
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : raw
  const s = String(raw).trim()
  if (!s) return null
  const d = new Date(s)
  return Number.isNaN(d.getTime()) ? null : d
}

function toIsoDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function formatDisplayDate(d: Date): string {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(d)
  } catch {
    return d.toLocaleDateString()
  }
}

function coerceHolidayType(raw: unknown): HolidayType {
  const s = String(raw ?? '').trim()
  if (s === 'National' || s === 'Regional' || s === 'Religious') return s
  return 'National'
}

function normalizeHolidayRecord(item: Record<string, unknown>, index: number): HolidayRow | null {
  const rawDate = item.date ?? item.holidayDate ?? item.holiday_date
  const d = parseToDate(rawDate)
  if (!d) return null
  const id = String(item.id ?? item._id ?? `holiday-${index}-${toIsoDateKey(d)}`)
  const name = String(item.name ?? item.title ?? item.holidayName ?? item.holiday_name ?? 'Holiday')
  const applicableTo = String(
    item.applicableTo ?? item.applicable_to ?? item.region ?? item.scope ?? 'All Stores'
  )
  return {
    id,
    isoDateKey: toIsoDateKey(d),
    dateLabel: formatDisplayDate(d),
    name,
    type: coerceHolidayType(item.type ?? item.holidayType ?? item.holiday_type),
    applicableTo,
  }
}

function unwrapAxiosData(res: unknown): unknown[] {
  const outer = res as { data?: unknown }
  const body = outer?.data
  if (Array.isArray(body)) return body
  if (body && typeof body === 'object' && 'data' in body && Array.isArray((body as { data: unknown }).data)) {
    return (body as { data: unknown[] }).data
  }
  if (body && typeof body === 'object' && 'success' in body && Array.isArray((body as { data?: unknown[] }).data)) {
    const d = (body as { data?: unknown[] }).data
    return Array.isArray(d) ? d : []
  }
  return []
}

function normalizeBlackoutRecord(item: Record<string, unknown>, index: number): BlackoutRow | null {
  const id = String(item.id ?? item._id ?? `blackout-${index}`)
  const startRaw = item.startDate ?? item.start_date ?? item.from ?? item.start
  const endRaw = item.endDate ?? item.end_date ?? item.to ?? item.end
  const sd = parseToDate(startRaw)
  const ed = parseToDate(endRaw)
  const startLabel = sd ? formatDisplayDate(sd) : String(startRaw ?? '—')
  const endLabel = ed ? formatDisplayDate(ed) : String(endRaw ?? '—')
  const description = String(item.description ?? item.name ?? item.reason ?? '—')
  const applicableTo = String(item.applicableTo ?? item.applicable_to ?? item.scope ?? 'All Stores')
  let leaveTypes: string[] = []
  const lt = item.leaveTypes ?? item.leave_types
  if (Array.isArray(lt)) leaveTypes = lt.map((x) => String(x))
  else if (typeof lt === 'string' && lt) leaveTypes = [lt]
  if (leaveTypes.length === 0) leaveTypes = ['All Types']
  return { id, startLabel, endLabel, description, applicableTo, leaveTypes }
}

function buildYearOptions(): string[] {
  const y = new Date().getFullYear()
  const years: string[] = []
  for (let i = y - 3; i <= y + 2; i++) years.push(String(i))
  return years
}

function monthCalendarCells(year: number, monthIndex: number): (number | null)[] {
  const first = new Date(year, monthIndex, 1)
  const lastDay = new Date(year, monthIndex + 1, 0).getDate()
  const startPad = first.getDay()
  const cells: (number | null)[] = []
  for (let i = 0; i < startPad; i++) cells.push(null)
  for (let d = 1; d <= lastDay; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

export default function HolidayCalendarPage() {
  const router = useRouter()
  const currentYear = new Date().getFullYear()
  const [selectedYear, setSelectedYear] = useState(String(currentYear))
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth())
  const [holidays, setHolidays] = useState<HolidayRow[]>([])
  const [blackoutPeriods, setBlackoutPeriods] = useState<BlackoutRow[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)

  const yearNum = Number.parseInt(selectedYear, 10) || currentYear

  const holidaysByIsoKey = useMemo(() => {
    const map = new Map<string, HolidayRow[]>()
    for (const h of holidays) {
      if (!h.isoDateKey.startsWith(`${yearNum}-`)) continue
      const list = map.get(h.isoDateKey) ?? []
      list.push(h)
      map.set(h.isoDateKey, list)
    }
    return map
  }, [holidays, yearNum])

  const sortedHolidays = useMemo(() => {
    return [...holidays].filter((h) => h.isoDateKey.startsWith(`${yearNum}-`)).sort((a, b) => a.isoDateKey.localeCompare(b.isoDateKey))
  }, [holidays, yearNum])

  const loadData = useCallback(() => {
    let cancelled = false
    setLoading(true)
    setFetchError(null)
    Promise.all([
      apiClient.get('/api/hr/holidays', { params: { year: selectedYear } }),
      apiClient.get('/api/hr/leave/blackout', { params: { year: selectedYear } }),
    ])
      .then(([holRes, blackRes]) => {
        if (cancelled) return
        const holRaw = unwrapAxiosData(holRes).map((x, i) =>
          typeof x === 'object' && x !== null ? normalizeHolidayRecord(x as Record<string, unknown>, i) : null
        )
        const holidaysList = holRaw.filter((x): x is HolidayRow => x != null)

        const blackRaw = unwrapAxiosData(blackRes).map((x, i) =>
          typeof x === 'object' && x !== null ? normalizeBlackoutRecord(x as Record<string, unknown>, i) : null
        )
        const blackList = blackRaw.filter((x): x is BlackoutRow => x != null)

        setHolidays(holidaysList)
        setBlackoutPeriods(blackList)
      })
      .catch((e: unknown) => {
        if (!cancelled) setFetchError(e instanceof Error ? e.message : 'Failed to load data')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [selectedYear])

  useEffect(() => {
    const cleanup = loadData()
    return cleanup
  }, [loadData])

  const calendarCells = useMemo(() => monthCalendarCells(yearNum, viewMonth), [yearNum, viewMonth])

  const goPrevMonth = () => {
    if (viewMonth <= 0) {
      setViewMonth(11)
      setSelectedYear(String(yearNum - 1))
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const goNextMonth = () => {
    if (viewMonth >= 11) {
      setViewMonth(0)
      setSelectedYear(String(yearNum + 1))
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  const yearOptions = useMemo(() => buildYearOptions(), [])

  return (
    <Layout title="Holiday Calendar" subtitle="Manage holidays and blackout dates">
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Holiday Calendar</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" type="button" disabled>
              <Upload className="h-4 w-4 mr-2" />
              Import Holidays
            </Button>
            <Button variant="outline" size="sm" type="button" disabled>
              <Download className="h-4 w-4 mr-2" />
              Export Holidays
            </Button>
          </div>
        </div>

        {fetchError && (
          <p className="text-sm text-amber-700 dark:text-amber-400" role="alert">
            {fetchError} — showing empty lists until the API is available.
          </p>
        )}

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Year</span>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-[120px] bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {yearOptions.map((y) => (
                      <SelectItem key={y} value={y}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" size="sm" type="button" onClick={() => setSelectedYear(String(yearNum - 1))}>
                ← Year
              </Button>
              <Button variant="outline" size="sm" type="button" onClick={() => setSelectedYear(String(yearNum + 1))}>
                Year →
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              {MONTH_NAMES[viewMonth]} {yearNum}
            </CardTitle>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" type="button" onClick={goPrevMonth} aria-label="Previous month">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" type="button" onClick={goNextMonth} aria-label="Next month">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 py-12 justify-center">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading calendar…
              </div>
            ) : (
              <div className="grid grid-cols-7 gap-2">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2">
                    {day}
                  </div>
                ))}
                {calendarCells.map((dayNum, idx) => {
                  if (dayNum == null) {
                    return <div key={`pad-${idx}`} className="aspect-square min-h-[4rem]" />
                  }
                  const mm = String(viewMonth + 1).padStart(2, '0')
                  const dd = String(dayNum).padStart(2, '0')
                  const isoKey = `${yearNum}-${mm}-${dd}`
                  const dayHolidays = holidaysByIsoKey.get(isoKey) ?? []
                  return (
                    <div
                      key={isoKey}
                      className={`aspect-square min-h-[4rem] border border-gray-200 dark:border-gray-700 rounded-lg p-2 ${
                        dayHolidays.length > 0 ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                      }`}
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{dayNum}</div>
                      {dayHolidays.length > 0 && (
                        <div className="text-xs text-blue-600 dark:text-blue-400 mt-1 space-y-0.5">
                          {dayHolidays.slice(0, 2).map((h) => (
                            <div key={h.id} className="truncate" title={h.name}>
                              {h.name}
                            </div>
                          ))}
                          {dayHolidays.length > 2 && (
                            <div className="text-[10px] opacity-80">+{dayHolidays.length - 2} more</div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Holidays for {selectedYear}
              </CardTitle>
              <Button size="sm" type="button" onClick={() => router.push('/hr/leave/holidays/new')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Holiday
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 py-12 px-6 justify-center">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading…
              </div>
            ) : sortedHolidays.length === 0 ? (
              <p className="text-sm text-gray-600 dark:text-gray-400 py-8 px-6">
                No holidays for {selectedYear}. Add one or check the HR API.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Holiday Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Applicable To</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {sortedHolidays.map((holiday) => (
                      <tr key={holiday.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{holiday.dateLabel}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{holiday.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">{holiday.type}</Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{holiday.applicableTo}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" type="button" disabled>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600" type="button" disabled>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                Blackout periods (no leave allowed)
              </CardTitle>
              <Button size="sm" type="button" onClick={() => router.push('/hr/leave/holidays/blackout/new')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Blackout Period
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 py-12 px-6 justify-center">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading…
              </div>
            ) : blackoutPeriods.length === 0 ? (
              <p className="text-sm text-gray-600 dark:text-gray-400 py-8 px-6">No blackout periods for {selectedYear}.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Period</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Applicable To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Leave Types</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {blackoutPeriods.map((period) => (
                      <tr key={period.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {period.startLabel} – {period.endLabel}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{period.description}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{period.applicableTo}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-wrap gap-1">
                            {period.leaveTypes.map((type, idx) => (
                              <Badge key={idx} className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">
                                {type}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" type="button" disabled>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600" type="button" disabled>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
