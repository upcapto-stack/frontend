'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { fetchHRMSApi, getErrorMessage } from '@/lib/api-utils'
import { apiUtils } from '@etelios/shared'
import { HRMS_ENDPOINTS } from '@/lib/api-config'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Users, Clock, MapPin, CheckCircle, XCircle, Save, Eye, AlertTriangle, UserCheck, UserX } from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function BulkAttendancePage() {
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [attendanceStatus, setAttendanceStatus] = useState('')
  const [checkInTime, setCheckInTime] = useState('09:00')
  const [checkOutTime, setCheckOutTime] = useState('18:00')
  const [breakStartTime, setBreakStartTime] = useState('13:00')
  const [breakEndTime, setBreakEndTime] = useState('14:00')
  const [overtimeHours, setOvertimeHours] = useState('0')
  const [overtimeReason, setOvertimeReason] = useState('')
  const [hrComments, setHrComments] = useState('')
  const [selectAllDepartment, setSelectAllDepartment] = useState(false)
  const [selectAllStore, setSelectAllStore] = useState(false)
  const [employees, setEmployees] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true)
        const result = await fetchHRMSApi(HRMS_ENDPOINTS.employees, {
          method: 'GET'
        })
        if (result.success && result.data) {
          setEmployees(result.data)
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchEmployees()
  }, [])

  const departments = ['Sales', 'HR', 'Finance', 'IT', 'Marketing', 'Operations']
  const stores = ['Store A - Mumbai', 'Store B - Delhi', 'Store C - Bangalore', 'Store D - Chennai', 'Store E - Kolkata']
  const statuses = ['Present', 'Absent', 'Late', 'On Leave', 'Half Day']

  const filteredEmployees = employees.filter(employee => {
    const matchesDepartment = !selectedDepartment || employee.department === selectedDepartment
    const matchesStore = !selectedStore || employee.store === selectedStore
    return matchesDepartment && matchesStore
  })

  const handleSelectEmployee = (employeeId: string) => {
    if (selectedEmployees.includes(employeeId)) {
      setSelectedEmployees(selectedEmployees.filter(id => id !== employeeId))
    } else {
      setSelectedEmployees([...selectedEmployees, employeeId])
    }
  }

  const handleSelectAllDepartment = () => {
    if (selectAllDepartment) {
      setSelectedEmployees([])
      setSelectAllDepartment(false)
    } else {
      const departmentEmployees = filteredEmployees.map(emp => emp.id)
      setSelectedEmployees(departmentEmployees)
      setSelectAllDepartment(true)
    }
  }

  const handleSelectAllStore = () => {
    if (selectAllStore) {
      setSelectedEmployees([])
      setSelectAllStore(false)
    } else {
      const storeEmployees = filteredEmployees.map(emp => emp.id)
      setSelectedEmployees(storeEmployees)
      setSelectAllStore(true)
    }
  }

  const handleMarkAttendance = async () => {
    if (selectedEmployees.length === 0) {
      alert('Please select employees first')
      return
    }

    try {
      const response = (await apiUtils.post('/api/attendance/bulk', {
        employeeIds: selectedEmployees,
        date: selectedDate,
        status: attendanceStatus,
        checkIn: checkInTime,
        checkOut: checkOutTime,
        breakStart: breakStartTime,
        breakEnd: breakEndTime,
        overtimeHours: parseFloat(overtimeHours) || 0,
        overtimeReason,
        hrComments
      })) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        alert(`Successfully marked attendance for ${selectedEmployees.length} employees`)
        handleCancel()
      } else {
        alert(result.error || result.message || 'Error marking attendance')
      }
    } catch (error) {
      console.error('Error marking attendance:', error)
      alert(getErrorMessage(error))
    }
  }

  const handleCancel = () => {
    setSelectedDepartment('')
    setSelectedStore('')
    setSelectedEmployees([])
    setSelectedDate(new Date().toISOString().split('T')[0])
    setAttendanceStatus('')
    setCheckInTime('09:00')
    setCheckOutTime('18:00')
    setBreakStartTime('13:00')
    setBreakEndTime('14:00')
    setOvertimeHours('0')
    setOvertimeReason('')
    setHrComments('')
    setSelectAllDepartment(false)
    setSelectAllStore(false)
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-bold">Bulk Attendance Marking</h1>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Employees</CardTitle>
              <CardDescription>Choose employees for bulk attendance marking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <Label>Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Store</Label>
                  <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select store" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>{store}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button variant="outline" onClick={handleSelectAllDepartment} className="w-full">
                    <UserCheck className="w-4 h-4 mr-2" />
                    Select All Department
                  </Button>
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto border rounded-lg p-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                    <p>Loading employees...</p>
                  </div>
                ) : filteredEmployees.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No employees found</p>
                ) : (
                  <div className="space-y-2">
                    {filteredEmployees.map((employee) => (
                      <div key={employee.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                        <Checkbox
                          checked={selectedEmployees.includes(employee.id)}
                          onCheckedChange={() => handleSelectEmployee(employee.id)}
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{employee.name || employee.employeeName}</span>
                            <span className="text-xs text-gray-500">{employee.employeeId || employee.id}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>{toDeptValue(employee.department)}</span>
                            <span>{employee.store}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600">{selectedEmployees.length} employees selected</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Details</CardTitle>
              <CardDescription>Set attendance information for all selected employees</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Attendance Status</Label>
                  <Select value={attendanceStatus} onValueChange={setAttendanceStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map(status => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Check In Time</Label>
                  <Input
                    type="time"
                    value={checkInTime}
                    onChange={(e) => setCheckInTime(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Check Out Time</Label>
                  <Input
                    type="time"
                    value={checkOutTime}
                    onChange={(e) => setCheckOutTime(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Break Start</Label>
                  <Input
                    type="time"
                    value={breakStartTime}
                    onChange={(e) => setBreakStartTime(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Break End</Label>
                  <Input
                    type="time"
                    value={breakEndTime}
                    onChange={(e) => setBreakEndTime(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Overtime Hours</Label>
                  <Input
                    type="number"
                    step="0.25"
                    value={overtimeHours}
                    onChange={(e) => setOvertimeHours(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label>Overtime Reason</Label>
                <Textarea
                  value={overtimeReason}
                  onChange={(e) => setOvertimeReason(e.target.value)}
                  rows={2}
                />
              </div>
              <div>
                <Label>HR Comments</Label>
                <Textarea
                  value={hrComments}
                  onChange={(e) => setHrComments(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleMarkAttendance} disabled={selectedEmployees.length === 0}>
              <Save className="w-4 h-4 mr-2" />
              Mark Attendance
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}








