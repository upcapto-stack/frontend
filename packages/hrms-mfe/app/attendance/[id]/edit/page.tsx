'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Save, X, CheckCircle, XCircle, Clock, MapPin, User, Building, Calendar, DollarSign, AlertTriangle } from 'lucide-react'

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
    // Simulate API call to fetch attendance data
    const fetchAttendance = async () => {
      setLoading(true)
      // Mock attendance data
      const mockAttendance = {
        employee: {
          name: 'John Doe',
          employeeId: 'EMP001',
          department: 'Sales',
          store: 'Store A - Mumbai',
          manager: 'Jane Smith'
        },
        date: '2024-01-15',
        status: 'Present',
        checkIn: '09:15 AM',
        checkOut: '06:30 PM',
        totalHours: '9 hours 15 minutes',
        breakStart: '01:00 PM',
        breakEnd: '02:00 PM',
        totalBreakTime: '1 hour 0 minutes',
        overtimeHours: '15 minutes',
        overtimeReason: 'Client meeting extended',
        checkInLocation: 'Mumbai, Maharashtra',
        checkOutLocation: 'Mumbai, Maharashtra',
        hrComments: ''
      }
      
      setTimeout(() => {
        setAttendance(mockAttendance)
        setLoading(false)
      }, 1000)
    }

    fetchAttendance()
  }, [resolvedParams.id])

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setAttendance(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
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
    // Simulate API call
    setTimeout(() => {
      setSaving(false)
      router.push(`/attendance/${resolvedParams.id}`)
    }, 2000)
  }

  const handleApprove = async () => {
    setSaving(true)
    // Simulate API call
    setTimeout(() => {
      setSaving(false)
      alert('Attendance changes approved successfully!')
      router.push('/attendance')
    }, 2000)
  }

  const handleReject = async () => {
    setSaving(true)
    // Simulate API call
    setTimeout(() => {
      setSaving(false)
      alert('Attendance changes rejected!')
      router.push('/attendance')
    }, 2000)
  }

  const handleCancel = () => {
    router.push('/')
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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">✏️ HR Attendance Edit - Complete Control</span>
                <span className="sm:hidden">✏️ Edit Attendance</span>
              </h1>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
              <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <X className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Cancel</span>
                <span className="sm:hidden">Cancel</span>
              </Button>
              <Button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Complete HR control over attendance records and management
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Employee Information */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Information
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Employee details and basic information
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{attendance.employee.name}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">Employee ID: {attendance.employee.employeeId}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">Department: {attendance.employee.department}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">Store: {attendance.employee.store}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">Manager: {attendance.employee.manager}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">Date: {attendance.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Basic Attendance */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📝 Basic Attendance
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Core attendance information and timing
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="status" className="text-sm font-medium text-gray-700 dark:text-gray-300">Attendance Status *</Label>
                  <Select value={attendance.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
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
                <div>
                  <Label htmlFor="checkIn" className="text-sm font-medium text-gray-700 dark:text-gray-300">Check In Time *</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="checkIn"
                      value={attendance.checkIn}
                      onChange={(e) => handleInputChange('checkIn', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="checkOut" className="text-sm font-medium text-gray-700 dark:text-gray-300">Check Out Time *</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="checkOut"
                      value={attendance.checkOut}
                      onChange={(e) => handleInputChange('checkOut', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="col-span-1 sm:col-span-2 lg:col-span-3">
                <Label htmlFor="totalHours" className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Working Hours</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    id="totalHours"
                    value={attendance.totalHours}
                    onChange={(e) => handleInputChange('totalHours', e.target.value)}
                    className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                  <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                    <Clock className="w-4 h-4 mr-1" />
                    Auto Calculate
                  </Button>
                  <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                    Manual Override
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
                Break timing and duration tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="breakStart" className="text-sm font-medium text-gray-700 dark:text-gray-300">Break Start Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="breakStart"
                      value={attendance.breakStart}
                      onChange={(e) => handleInputChange('breakStart', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="breakEnd" className="text-sm font-medium text-gray-700 dark:text-gray-300">Break End Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="breakEnd"
                      value={attendance.breakEnd}
                      onChange={(e) => handleInputChange('breakEnd', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="totalBreakTime" className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Break Time</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="totalBreakTime"
                      value={attendance.totalBreakTime}
                      onChange={(e) => handleInputChange('totalBreakTime', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4 mr-1" />
                      Auto
                    </Button>
                  </div>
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
                Overtime hours and reason tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="overtimeHours" className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Hours</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="overtimeHours"
                      value={attendance.overtimeHours}
                      onChange={(e) => handleInputChange('overtimeHours', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <Clock className="w-4 h-4 mr-1" />
                      Auto
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="overtimeReason" className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Reason</Label>
                  <Input
                    id="overtimeReason"
                    value={attendance.overtimeReason}
                    onChange={(e) => handleInputChange('overtimeReason', e.target.value)}
                    placeholder="Enter overtime reason..."
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Verification */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📍 Location Verification
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                GPS location tracking and verification
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="checkInLocation" className="text-sm font-medium text-gray-700 dark:text-gray-300">Check In Location</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="checkInLocation"
                      value={attendance.checkInLocation}
                      onChange={(e) => handleInputChange('checkInLocation', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="checkOutLocation" className="text-sm font-medium text-gray-700 dark:text-gray-300">Check Out Location</Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="checkOutLocation"
                      value={attendance.checkOutLocation}
                      onChange={(e) => handleInputChange('checkOutLocation', e.target.value)}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <Button variant="outline" size="sm" className="h-10 sm:h-12 px-3">
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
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
                HR notes and comments for this attendance record
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Textarea
                id="hrComments"
                value={attendance.hrComments}
                onChange={(e) => handleInputChange('hrComments', e.target.value)}
                placeholder="Enter HR comments here..."
                className="text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center sm:justify-end space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button onClick={handleApprove} disabled={saving} className="w-full sm:w-auto bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <CheckCircle className="w-4 h-4 mr-2" />
              {saving ? 'Approving...' : 'Approve Changes'}
            </Button>
            <Button onClick={handleReject} disabled={saving} className="w-full sm:w-auto bg-red-600 hover:bg-red-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <XCircle className="w-4 h-4 mr-2" />
              {saving ? 'Rejecting...' : 'Reject Changes'}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}