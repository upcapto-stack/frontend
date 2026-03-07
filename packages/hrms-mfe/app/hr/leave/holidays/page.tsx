'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@etelios/shared'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Plus, Download, Upload, Edit, Trash2, Calendar, AlertCircle, ArrowLeft } from 'lucide-react'

interface Holiday {
  id: string
  date: string
  name: string
  type: 'National' | 'Regional' | 'Religious'
  applicableTo: string
}

interface BlackoutPeriod {
  id: string
  startDate: string
  endDate: string
  description: string
  applicableTo: string
  leaveTypes: string[]
}

const DEFAULT_HOLIDAYS: Holiday[] = [
  { id: '1', date: '01 Jan', name: 'New Year', type: 'National', applicableTo: 'All Stores' },
  { id: '2', date: '26 Jan', name: 'Republic Day', type: 'National', applicableTo: 'All Stores' },
  { id: '3', date: '10 Mar', name: 'Holi', type: 'Religious', applicableTo: 'All Stores' },
  { id: '4', date: '15 Aug', name: 'Independence Day', type: 'National', applicableTo: 'All Stores' }
]
const DEFAULT_BLACKOUT: BlackoutPeriod[] = [
  { id: '1', startDate: '01 Dec', endDate: '07 Dec', description: 'Year End Closing', applicableTo: 'All Stores', leaveTypes: ['All Types'] },
  { id: '2', startDate: '15 Oct', endDate: '25 Oct', description: 'Festival Season', applicableTo: 'Store A, B', leaveTypes: ['CL', 'EL'] }
]

export default function HolidayCalendarPage() {
  const router = useRouter()
  const [selectedYear, setSelectedYear] = useState('2024')
  const [holidays, setHolidays] = useState<Holiday[]>(DEFAULT_HOLIDAYS)
  const [blackoutPeriods, setBlackoutPeriods] = useState<BlackoutPeriod[]>(DEFAULT_BLACKOUT)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    Promise.all([
      apiClient.get('/api/hr/holidays', { params: { year: selectedYear } }),
      apiClient.get('/api/hr/leave/blackout', { params: { year: selectedYear } })
    ]).then(([holRes, blackRes]) => {
      if (cancelled) return
      const holBody = (holRes as { data?: Holiday[] | { data?: Holiday[] } }).data
      const h = Array.isArray(holBody) ? holBody : (holBody && typeof holBody === 'object' && (holBody as any).data) ?? []
      if (Array.isArray(h) && h.length > 0) setHolidays(h)
      const blackBody = (blackRes as { data?: BlackoutPeriod[] | { data?: BlackoutPeriod[] } }).data
      const b = Array.isArray(blackBody) ? blackBody : (blackBody && typeof blackBody === 'object' && (blackBody as any).data) ?? []
      if (Array.isArray(b) && b.length > 0) setBlackoutPeriods(b)
    }).catch(() => {}).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [selectedYear])

  return (
    <Layout title="Holiday Calendar" subtitle="Manage holidays and blackout dates">
      <div className="space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Holiday Calendar</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import Holidays
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Holidays
            </Button>
          </div>
        </div>

        {/* Year Selector */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32 bg-white dark:bg-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="ghost" size="sm">← Previous Year</Button>
              <Button variant="ghost" size="sm">Next Year →</Button>
            </div>
          </CardContent>
        </Card>

        {/* Calendar View Placeholder */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">January 2024</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: 31 }).map((_, i) => {
                const date = i + 1
                const holiday = holidays.find(h => h.date === `${String(date).padStart(2, '0')} Jan`)
                return (
                  <div
                    key={date}
                    className={`aspect-square border border-gray-200 dark:border-gray-700 rounded-lg p-2 ${
                      holiday ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                  >
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{date}</div>
                    {holiday && (
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1 truncate">
                        🎉 {holiday.name}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Holidays List */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                HOLIDAYS FOR {selectedYear}
              </CardTitle>
              <Button size="sm" onClick={() => router.push('/hr/leave/holidays/new')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Holiday
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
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
                  {holidays.map((holiday) => (
                    <tr key={holiday.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{holiday.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{holiday.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">{holiday.type}</Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{holiday.applicableTo}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Blackout Periods */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                BLACKOUT PERIODS (No Leave Allowed)
              </CardTitle>
              <Button size="sm" onClick={() => router.push('/hr/leave/holidays/blackout/new')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Blackout Period
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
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
                        {period.startDate} - {period.endDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{period.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{period.applicableTo}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex gap-1">
                          {period.leaveTypes.map((type, idx) => (
                            <Badge key={idx} className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">{type}</Badge>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
