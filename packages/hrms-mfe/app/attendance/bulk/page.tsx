'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Users, Clock, MapPin, CheckCircle, XCircle, Save, Eye, AlertTriangle, UserCheck, UserX } from 'lucide-react'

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

  const departments = ['Sales', 'HR', 'Finance', 'IT', 'Marketing', 'Operations']
  const stores = ['Store A - Mumbai', 'Store B - Delhi', 'Store C - Bangalore', 'Store D - Chennai', 'Store E - Kolkata']
  const employees = [
    { id: '1', name: 'John Doe', employeeId: 'EMP001', department: 'Sales', store: 'Store A - Mumbai' },
    { id: '2', name: 'Jane Smith', employeeId: 'EMP002', department: 'HR', store: 'Store B - Delhi' },
    { id: '3', name: 'Bob Wilson', employeeId: 'EMP003', department: 'Finance', store: 'Store C - Bangalore' },
    { id: '4', name: 'Alice M.', employeeId: 'EMP004', department: 'IT', store: 'Store D - Chennai' },
    { id: '5', name: 'Mike R.', employeeId: 'EMP005', department: 'Marketing', store: 'Store E - Kolkata' },
    { id: '6', name: 'Sarah K.', employeeId: 'EMP006', department: 'Sales', store: 'Store A - Mumbai' },
    { id: '7', name: 'David L.', employeeId: 'EMP007', department: 'Operations', store: 'Store B - Delhi' },
    { id: '8', name: 'Lisa P.', employeeId: 'EMP008', department: 'HR', store: 'Store C - Bangalore' }
  ]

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

  const handleMarkAttendance = () => {
    if (selectedEmployees.length === 0) {
      alert('Please select employees first')
      return
    }
    alert(`Marking attendance for ${selectedEmployees.length} employees`)
  }

  const handlePreviewChanges = () => {
    if (selectedEmployees.length === 0) {
      alert('Please select employees first')
      return
    }
    alert(`Previewing changes for ${selectedEmployees.length} employees`)
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📝 HR Bulk Attendance Marking</span>
                <span className="sm:hidden">📝 Bulk Marking</span>
              </h1>
            </div>
            <div className="hidden sm:block w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Mark attendance for multiple employees at once with complete HR control
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Select Employees */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Select Employees
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Choose employees for bulk attendance marking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select store" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={handleSelectAllDepartment}
                    className="flex-1 h-10 sm:h-12 text-sm sm:text-base"
                  >
                    <UserCheck className="w-4 h-4 mr-2" />
                    Select All Department
                  </Button>
                </div>
              </div>

              <div className="flex justify-center">
                <Button 
                  variant="outline" 
                  onClick={handleSelectAllStore}
                  className="h-10 sm:h-12 text-sm sm:text-base"
                >
                  <UserCheck className="w-4 h-4 mr-2" />
                  Select All Store
                </Button>
              </div>

              {/* Employee List */}
              <div className="max-h-60 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="p-4">
                  <div className="space-y-2">
                    {filteredEmployees.map((employee) => (
                      <div key={employee.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg">
                        <Checkbox
                          checked={selectedEmployees.includes(employee.id)}
                          onCheckedChange={() => handleSelectEmployee(employee.id)}
                          className="w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">{employee.name}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{employee.employeeId}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                            <span>{employee.department}</span>
                            <span>{employee.store}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedEmployees.length} employees selected
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Attendance Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set attendance information for all selected employees
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</Label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Attendance Status</Label>
                  <Select value={attendanceStatus} onValueChange={setAttendanceStatus}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Present">Present</SelectItem>
                      <SelectItem value="Absent">Absent</SelectItem>
                      <SelectItem value="Half Day">Half Day</SelectItem>
                      <SelectItem value="On Leave">On Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])}
                    className="w-full h-10 sm:h-12 text-sm sm:text-base"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Set Today
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Check In Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="time"
                      value={checkInTime}
                      onChange={(e) => setCheckInTime(e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Check Out Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="time"
                      value={checkOutTime}
                      onChange={(e) => setCheckOutTime(e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-end">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setCheckInTime('09:00')
                      setCheckOutTime('18:00')
                    }}
                    className="w-full h-10 sm:h-12 text-sm sm:text-base"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Set Standard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Break Management */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ☕ Break Management
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set break timing for all selected employees
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Break Start Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="time"
                      value={breakStartTime}
                      onChange={(e) => setBreakStartTime(e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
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
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-end">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setBreakStartTime('13:00')
                      setBreakEndTime('14:00')
                    }}
                    className="w-full h-10 sm:h-12 text-sm sm:text-base"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Set Standard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Overtime Management */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ⏰ Overtime Management
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set overtime hours and reason for all selected employees
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Hours</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="number"
                      value={overtimeHours}
                      onChange={(e) => setOvertimeHours(e.target.value)}
                      placeholder="0"
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4 mr-1" />
                      Auto
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Reason</Label>
                  <Input
                    value={overtimeReason}
                    onChange={(e) => setOvertimeReason(e.target.value)}
                    placeholder="Enter overtime reason..."
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* HR Comments */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                💬 HR Comments
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Add HR comments for this bulk attendance marking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Textarea
                value={hrComments}
                onChange={(e) => setHrComments(e.target.value)}
                placeholder="Enter HR comments here..."
                className="text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
            <Button onClick={handlePreviewChanges} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Eye className="w-4 h-4 mr-2" />
              Preview Changes
            </Button>
            <Button onClick={handleMarkAttendance} className="w-full sm:w-auto bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <UserCheck className="w-4 h-4 mr-2" />
              Mark Attendance for All
            </Button>
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <XCircle className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
