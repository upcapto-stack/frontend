'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { safeFetch, fetchHRMSApi, getErrorMessage } from '@/lib/api-utils'
import { HRMS_ENDPOINTS } from '@/lib/api-config'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save, X, CheckCircle, XCircle, Clock, MapPin, User, Building, Calendar } from 'lucide-react'
import { toDisplayTime, toDisplayLocation } from '@etelios/shared'

export default function AttendanceEditPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [attendance, setAttendance] = useState({
    employee: {
      name: '',
      employeeId: '',
      department: '',
      store: '',
      manager: ''
    },
    date: '',
    status: '',
    checkIn: '',
    checkOut: '',
    totalHours: '',
    breakStart: '',
    breakEnd: '',
    totalBreakTime: '',
    overtimeHours: '',
    overtimeReason: '',
    checkInLocation: '',
    checkOutLocation: '',
    hrComments: ''
  })

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true)
      try {
        // Try to fetch from backend API
        const result = await fetchHRMSApi(`${HRMS_ENDPOINTS.attendanceRecord(resolvedParams.id)}`, {
          headers: {
            'Content-Type': 'application/json'
          }
        })
        
        if (result.success && result.data) {
          const data = result.data
          setAttendance({
            employee: {
              name: data.employee?.name || data.employeeName || '',
              employeeId: data.employee?.employeeId || data.employeeId || '',
              department: data.employee?.department || data.department || '',
              store: data.employee?.store || data.store || '',
              manager: data.employee?.manager || data.manager || ''
            },
            date: data.date || '',
            status: data.status || '',
            checkIn: toDisplayTime(data.checkIn) || (typeof data.checkIn === 'string' ? data.checkIn : ''),
            checkOut: toDisplayTime(data.checkOut) || (typeof data.checkOut === 'string' ? data.checkOut : ''),
            totalHours: data.totalHours?.toString() || '',
            breakStart: data.breakStart || '',
            breakEnd: data.breakEnd || '',
            totalBreakTime: data.totalBreakTime?.toString() || '',
            overtimeHours: data.overtimeHours?.toString() || data.overtime?.toString() || '',
            overtimeReason: data.overtimeReason || '',
            checkInLocation: toDisplayLocation(data.checkInLocation ?? data.location) || (typeof (data.checkInLocation ?? data.location) === 'string' ? (data.checkInLocation ?? data.location) : ''),
            checkOutLocation: toDisplayLocation(data.checkOutLocation ?? data.location) || (typeof (data.checkOutLocation ?? data.location) === 'string' ? (data.checkOutLocation ?? data.location) : ''),
            hrComments: data.hrComments || ''
          })
        } else {
          }
      } catch (error) {
        console.error('Error fetching attendance:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendance()
  }, [resolvedParams.id])

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setAttendance(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }))
    } else {
      setAttendance(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const result = await fetchHRMSApi(`${HRMS_ENDPOINTS.attendanceRecord(resolvedParams.id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(attendance)
      })
      
      if (result.success) {
        router.push(`/attendance/${resolvedParams.id}`)
      } else {
        alert(result.error || result.message || 'Failed to save attendance')
      }
    } catch (error) {
      alert(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    router.push('/attendance')
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading attendance data...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </Link>
            <div className="flex space-x-2">
              <Button onClick={handleCancel} variant="outline">
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
          <h1 className="text-2xl font-bold">Edit Attendance</h1>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Employee Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Employee: {attendance.employee.name}</Label>
              </div>
              <div>
                <Label>Department: {attendance.employee.department}</Label>
              </div>
              <div>
                <Label>Store: {attendance.employee.store}</Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={attendance.status} onValueChange={(value) => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Present">Present</SelectItem>
                    <SelectItem value="Absent">Absent</SelectItem>
                    <SelectItem value="Half Day">Half Day</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="checkIn">Check In</Label>
                  <Input
                    id="checkIn"
                    value={typeof attendance.checkIn === 'string' ? attendance.checkIn : (toDisplayTime(attendance.checkIn) || '')}
                    onChange={(e) => handleInputChange('checkIn', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="checkOut">Check Out</Label>
                  <Input
                    id="checkOut"
                    value={typeof attendance.checkOut === 'string' ? attendance.checkOut : (toDisplayTime(attendance.checkOut) || '')}
                    onChange={(e) => handleInputChange('checkOut', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="hrComments">HR Comments</Label>
                <Textarea
                  id="hrComments"
                  value={attendance.hrComments}
                  onChange={(e) => handleInputChange('hrComments', e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}