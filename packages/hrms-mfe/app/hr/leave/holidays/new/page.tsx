'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@etelios/shared'
import { getErrorMessage } from '@/lib/api-utils'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, CalendarPlus, Loader2 } from 'lucide-react'

const HOLIDAY_TYPES = ['National', 'Regional', 'Religious'] as const

export default function NewHolidayPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [type, setType] = useState<(typeof HOLIDAY_TYPES)[number]>('National')
  const [applicableTo, setApplicableTo] = useState('All Stores')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !date) return
    setSaving(true)
    try {
      const isoDate = new Date(date + 'T12:00:00').toISOString()
      const payload = {
        name: name.trim(),
        date: isoDate,
        holidayDate: isoDate,
        type,
        applicableTo: applicableTo.trim() || 'All Stores',
      }
      await apiClient.post('/api/hr/holidays', payload)
      router.push('/hr/leave/holidays')
    } catch (err) {
      alert(getErrorMessage(err) || 'Could not create holiday')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Layout title="Add holiday" subtitle="Create a company holiday for the calendar">
      <div className="max-w-xl space-y-6">
        <Button variant="ghost" type="button" onClick={() => router.push('/hr/leave/holidays')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to holidays
        </Button>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CalendarPlus className="h-5 w-5 text-blue-600" />
              Holiday details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="holiday-name">Holiday name</Label>
                <Input
                  id="holiday-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Republic Day"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="holiday-date">Date</Label>
                <Input
                  id="holiday-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as (typeof HOLIDAY_TYPES)[number])}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {HOLIDAY_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="applicable">Applicable to</Label>
                <Input
                  id="applicable"
                  value={applicableTo}
                  onChange={(e) => setApplicableTo(e.target.value)}
                  placeholder="All Stores, or region / store list"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => router.push('/hr/leave/holidays')}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving || !name.trim() || !date}>
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving…
                    </>
                  ) : (
                    'Save holiday'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
