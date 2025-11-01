'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Clock, MapPin, UserCheck, UserX } from 'lucide-react'

export default function MarkAttendancePage() {
  const router = useRouter()
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [attendanceType, setAttendanceType] = useState('')
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }))
  const [location, setLocation] = useState('')
  const [notes, setNotes] = useState('')

  const employees = [
    { id: '1', name: 'John Doe', employeeId: 'EMP001', department: 'Sales', store: 'Store A - Mumbai' },
    { id: '2', name: 'Jane Smith', employeeId: 'EMP002', department: 'HR', store: 'Store B - Delhi' },
    { id: '3', name: 'Bob Wilson', employeeId: 'EMP003', department: 'Finance', store: 'Store C - Bangalore' },
    { id: '4', name: 'Alice M.', employeeId: 'EMP004', department: 'IT', store: 'Store D - Chennai' },
    { id: '5', name: 'Mike R.', employeeId: 'EMP005', department: 'Marketing', store: 'Store E - Kolkata' }
  ]

  const attendanceTypes = [
    { value: 'check-in', label: 'Check In', icon: <UserCheck className="w-4 h-4" /> },
    { value: 'check-out', label: 'Check Out', icon: <UserX className="w-4 h-4" /> },
    { value: 'break-start', label: 'Break Start', icon: <Clock className="w-4 h-4" /> },
    { value: 'break-end', label: 'Break End', icon: <Clock className="w-4 h-4" /> }
  ]

  const handleMarkAttendance = () => {
    if (!selectedEmployee || !attendanceType) {
      alert('Please select employee and attendance type')
      return
    }
    alert(`Marking ${attendanceType} for ${selectedEmployee}`)
  }

  const handleSetCurrentTime = () => {
    setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }))
  }

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`)
        },
        (error) => {
          alert('Unable to get location: ' + error.message)
        }
      )
    } else {
      alert('Geolocation is not supported by this browser')
    }
  }

  const handleCancel = () => {
    router.push('/attendance')
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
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
              <UserCheck className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📝 Mark Attendance</span>
                <span className="sm:hidden">📝 Mark</span>
              </h1>
            </div>
            <div className="hidden sm:block w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Mark attendance for employees with complete HR control
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for attendance marking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Choose employee..." />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          <div className="flex items-center space-x-2">
                            <span>{employee.name}</span>
                            <span className="text-xs text-gray-500">({employee.employeeId})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedEmployee && (
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    {(() => {
                      const employee = employees.find(emp => emp.id === selectedEmployee)
                      return employee ? (
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{employee.name}</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500 dark:text-gray-400">Employee ID:</span>
                              <span className="font-medium text-gray-900 dark:text-white">{employee.employeeId}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500 dark:text-gray-400">Department:</span>
                              <span className="font-medium text-gray-900 dark:text-white">{employee.department}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500 dark:text-gray-400">Store:</span>
                              <span className="font-medium text-gray-900 dark:text-white">{employee.store}</span>
                            </div>
                          </div>
                        </div>
                      ) : null
                    })()}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Attendance Type */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Attendance Type
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select the type of attendance to mark
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {attendanceTypes.map((type) => (
                  <Button
                    key={type.value}
                    variant={attendanceType === type.value ? "default" : "outline"}
                    onClick={() => setAttendanceType(type.value)}
                    className={`h-16 flex flex-col items-center justify-center space-y-2 ${
                      attendanceType === type.value 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                        : 'hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    } shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95`}
                  >
                    {type.icon}
                    <span className="text-xs font-medium">{type.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Time & Location */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ⏰ Time & Location
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Set time and location for attendance marking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      type="time"
                      value={currentTime}
                      onChange={(e) => setCurrentTime(e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button 
                      onClick={handleSetCurrentTime}
                      variant="outline" 
                      size="sm" 
                      className="h-10 sm:h-12 px-3"
                    >
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter location or get GPS..."
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button 
                      onClick={handleGetLocation}
                      variant="outline" 
                      size="sm" 
                      className="h-10 sm:h-12 px-3"
                    >
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📝 Notes
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Add any additional notes or comments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter any notes or comments..."
                className="text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button onClick={handleMarkAttendance} className="w-full sm:w-auto bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <UserCheck className="w-4 h-4 mr-2" />
              Mark Attendance
            </Button>
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
