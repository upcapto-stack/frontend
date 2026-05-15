'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Clock, MapPin, UserCheck, UserX, Loader2, AlertTriangle, CheckCircle } from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { attendanceClockInUxHint } from '@etelios/shared/utils'

interface Employee {
  id: string
  employeeId: string
  fullName: string
  department: string
  workMode?: string | null
  attendancePolicy?: string | null
  workLocation?: {
    storeName?: string
    storeId?: string
  }
}

export default function MarkAttendancePage() {
  const router = useRouter()
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [attendanceType, setAttendanceType] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [checkInTime, setCheckInTime] = useState('')
  const [checkOutTime, setCheckOutTime] = useState('')
  const [breakStartTime, setBreakStartTime] = useState('')
  const [breakEndTime, setBreakEndTime] = useState('')
  const [location, setLocation] = useState('')
  const [notes, setNotes] = useState('')
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Fetch employees from API
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true)
        const { apiUtils } = await import('@etelios/shared')
        const response = (await apiUtils.get('/api/hr/employees', {
          params: { limit: 100, status: 'ACTIVE' }
        })) as { data: unknown }
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          const raw = result.data as Record<string, unknown> | unknown[]
          const list: unknown[] = Array.isArray(raw)
            ? raw
            : Array.isArray((raw as { employees?: unknown[] }).employees)
              ? (raw as { employees: unknown[] }).employees
              : []
          setEmployees(
            list.map((row) => {
              const e = row as Record<string, unknown>
              const wl = (e.workLocation ?? e.work_location) as Record<string, unknown> | undefined
              return {
                id: String(e.id ?? e._id ?? ''),
                employeeId: String(e.employeeId ?? e.employee_id ?? e.code ?? ''),
                fullName: String(
                  e.fullName ??
                    e.full_name ??
                    `${e.firstName ?? e.first_name ?? ''} ${e.lastName ?? e.last_name ?? ''}`.trim()
                ),
                department: String(e.department ?? ''),
                workMode: (e.workMode ?? e.work_mode) as string | null | undefined,
                attendancePolicy: (e.attendancePolicy ?? e.attendance_policy) as string | null | undefined,
                workLocation: wl
                  ? {
                      storeName: wl.storeName != null ? String(wl.storeName) : undefined,
                      storeId: wl.storeId != null ? String(wl.storeId) : undefined
                    }
                  : undefined
              }
            })
          )
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployees()
  }, [])

  const attendanceTypes = [
    { value: 'check-in', label: 'Check In', icon: UserCheck },
    { value: 'check-out', label: 'Check Out', icon: UserX },
    { value: 'full-day', label: 'Full Day', icon: UserCheck }
  ]

  const handleSetCurrentTime = (field: 'checkIn' | 'checkOut' | 'breakStart' | 'breakEnd') => {
    const now = new Date()
    const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    
    switch (field) {
      case 'checkIn':
        setCheckInTime(timeString)
        break
      case 'checkOut':
        setCheckOutTime(timeString)
        break
      case 'breakStart':
        setBreakStartTime(timeString)
        break
      case 'breakEnd':
        setBreakEndTime(timeString)
        break
    }
  }

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude}, ${position.coords.longitude}`)
        },
        (error) => {
          setErrorMessage('Unable to get location: ' + error.message)
          setTimeout(() => setErrorMessage(''), 5000)
        }
      )
    } else {
      setErrorMessage('Geolocation is not supported by this browser')
      setTimeout(() => setErrorMessage(''), 5000)
    }
  }

  const handleMarkAttendance = async () => {
    if (!selectedEmployee) {
      setErrorMessage('Please select an employee')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    if (!date) {
      setErrorMessage('Please select a date')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    const employee = employees.find(emp => emp.id === selectedEmployee || emp.employeeId === selectedEmployee)
    if (!employee) {
      setErrorMessage('Employee not found')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    try {
      setSubmitting(true)
      setErrorMessage('')
      setSuccessMessage('')

      // Determine status based on attendance type
      const status = 'Present'
      let checkIn = checkInTime || null
      let checkOut = checkOutTime || null
      const breakStart = breakStartTime || null
      const breakEnd = breakEndTime || null

      if (attendanceType === 'check-in') {
        if (!checkIn) {
          setErrorMessage('Please set check-in time')
          setTimeout(() => setErrorMessage(''), 3000)
          setSubmitting(false)
          return
        }
        checkOut = null
      } else if (attendanceType === 'check-out') {
        if (!checkOut) {
          setErrorMessage('Please set check-out time')
          setTimeout(() => setErrorMessage(''), 3000)
          setSubmitting(false)
          return
        }
        checkIn = null
      } else if (attendanceType === 'full-day') {
        if (!checkIn || !checkOut) {
          setErrorMessage('Please set both check-in and check-out times')
          setTimeout(() => setErrorMessage(''), 3000)
          setSubmitting(false)
          return
        }
      }

      // Calculate total break time if break times are provided
      let totalBreakTime = 0
      if (breakStart && breakEnd) {
        const [startHours, startMinutes] = breakStart.split(':').map(Number)
        const [endHours, endMinutes] = breakEnd.split(':').map(Number)
        const startTotal = startHours * 60 + startMinutes
        const endTotal = endHours * 60 + endMinutes
        totalBreakTime = (endTotal - startTotal) / 60 // Convert to hours
      }

      const requestBody = {
        employeeId: employee.employeeId || employee.id,
        employeeName: employee.fullName,
        department: employee.department || '',
        store: employee.workLocation?.storeName || employee.workLocation?.storeId || '',
        date: date,
        checkIn: checkIn,
        checkOut: checkOut,
        status: status,
        location: location || '',
        overtime: 0,
        breakStart: breakStart,
        breakEnd: breakEnd,
        totalBreakTime: totalBreakTime,
        hrComments: notes || ''
      }

      const { apiUtils } = await import('@etelios/shared')
      const response = (await apiUtils.post('/api/attendance', requestBody)) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setSuccessMessage('Attendance marked successfully!')
        // Reset form
        setSelectedEmployee('')
        setAttendanceType('')
        setCheckInTime('')
        setCheckOutTime('')
        setBreakStartTime('')
        setBreakEndTime('')
        setLocation('')
        setNotes('')
        setTimeout(() => {
          setSuccessMessage('')
          router.push('/attendance')
        }, 2000)
      } else {
        setErrorMessage(result.error || result.message || 'Failed to mark attendance')
        setTimeout(() => setErrorMessage(''), 5000)
      }
    } catch (error) {
      console.error('Error marking attendance:', error)
      setErrorMessage('An error occurred while marking attendance')
      setTimeout(() => setErrorMessage(''), 5000)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancel = () => {
    router.push('/attendance')
  }

  const selectedEmployeeData = employees.find(emp => emp.id === selectedEmployee || emp.employeeId === selectedEmployee)

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/attendance">
                <Button variant="ghost" size="sm" className="p-2">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <UserCheck className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Mark Attendance
                </h1>
              </div>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Mark attendance for employees with complete HR control
          </p>
        </div>

        {/* Messages */}
        {successMessage && (
          <Card className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                <CheckCircle className="h-5 w-5" />
                <p>{successMessage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {errorMessage && (
          <Card className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                <AlertTriangle className="h-5 w-5" />
                <p>{errorMessage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Employee Selection */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for attendance marking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                      <span className="ml-2 text-gray-600 dark:text-gray-300">Loading employees...</span>
                    </div>
                  ) : (
                    <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                      <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="Choose employee..." />
                      </SelectTrigger>
                      <SelectContent>
                        {employees.map((employee) => (
                          <SelectItem key={employee.id} value={employee.id}>
                            <div className="flex items-center space-x-2">
                              <span>{employee.fullName}</span>
                              <span className="text-xs text-gray-500">({employee.employeeId})</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {selectedEmployeeData && (
                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{selectedEmployeeData.fullName}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-500 dark:text-gray-400">Employee ID:</span>
                          <span className="font-medium text-gray-900 dark:text-white">{selectedEmployeeData.employeeId}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-500 dark:text-gray-400">Department:</span>
                          <span className="font-medium text-gray-900 dark:text-white">{toDeptValue(selectedEmployeeData.department)}</span>
                        </div>
                        {selectedEmployeeData.workLocation && (
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-500 dark:text-gray-400">Store:</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {selectedEmployeeData.workLocation.storeName || selectedEmployeeData.workLocation.storeId}
                            </span>
                          </div>
                        )}
                        <div className="sm:col-span-2 text-xs text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-600 pt-2 mt-1">
                          {attendanceClockInUxHint({
                            workMode: selectedEmployeeData.workMode,
                            attendancePolicy: selectedEmployeeData.attendancePolicy,
                            storeId: selectedEmployeeData.workLocation?.storeId
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Date Selection */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Date
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select the date for attendance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</Label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                />
              </div>
            </CardContent>
          </Card>

          {/* Attendance Type */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Attendance Type
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select the type of attendance to mark
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {attendanceTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <Button
                      key={type.value}
                      variant={attendanceType === type.value ? "default" : "outline"}
                      onClick={() => setAttendanceType(type.value)}
                      className={`h-16 flex flex-col items-center justify-center space-y-2 ${
                        attendanceType === type.value 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'hover:bg-blue-50 dark:hover:bg-blue-900/20'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{type.label}</span>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Time & Location */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Time & Location
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set time and location for attendance marking
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Check In Time */}
              {(attendanceType === 'check-in' || attendanceType === 'full-day') && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Check In Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="time"
                      value={checkInTime}
                      onChange={(e) => setCheckInTime(e.target.value)}
                      className="h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                    <Button 
                      onClick={() => handleSetCurrentTime('checkIn')}
                      variant="outline" 
                      size="sm" 
                      className="h-10 px-3"
                    >
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Check Out Time */}
              {(attendanceType === 'check-out' || attendanceType === 'full-day') && (
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Check Out Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="time"
                      value={checkOutTime}
                      onChange={(e) => setCheckOutTime(e.target.value)}
                      className="h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                    <Button 
                      onClick={() => handleSetCurrentTime('checkOut')}
                      variant="outline" 
                      size="sm" 
                      className="h-10 px-3"
                    >
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Break Times */}
              {attendanceType === 'full-day' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Break Start Time</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="time"
                        value={breakStartTime}
                        onChange={(e) => setBreakStartTime(e.target.value)}
                        className="h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      />
                      <Button 
                        onClick={() => handleSetCurrentTime('breakStart')}
                        variant="outline" 
                        size="sm" 
                        className="h-10 px-3"
                      >
                        <Clock className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Break End Time</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="time"
                        value={breakEndTime}
                        onChange={(e) => setBreakEndTime(e.target.value)}
                        className="h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      />
                      <Button 
                        onClick={() => handleSetCurrentTime('breakEnd')}
                        variant="outline" 
                        size="sm" 
                        className="h-10 px-3"
                      >
                        <Clock className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Location */}
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter location or get GPS..."
                    className="h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                  <Button 
                    onClick={handleGetLocation}
                    variant="outline" 
                    size="sm" 
                    className="h-10 px-3"
                  >
                    <MapPin className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Notes
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Add any additional notes or comments (HR Comments)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter any notes or comments..."
                className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button 
              onClick={handleMarkAttendance} 
              disabled={submitting || !selectedEmployee || !attendanceType}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
              size="lg"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Marking...
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4 mr-2" />
                  Mark Attendance
                </>
              )}
            </Button>
            <Button 
              onClick={handleCancel} 
              variant="outline" 
              disabled={submitting}
              className="w-full sm:w-auto border-gray-300 dark:border-gray-600"
              size="lg"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
