'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { ArrowLeft, Users, CheckCircle, XCircle, Clock, AlertTriangle, UserCheck, UserX, Plus, Edit, Settings, BarChart3, Search, Filter, Download, Mail, Bell, MapPin, Calendar, Eye, CalendarDays, Timer, DollarSign, LogIn, LogOut, TrendingUp, Camera, X, RotateCcw } from 'lucide-react'
import { CrossModuleLink } from '@etelios/shared/components/navigation'
import { handleBackToShell } from '@/lib/back-navigation'

// Helper function to get user role
function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.role || null
    }
  } catch (e) {
    console.warn('Error getting user role:', e)
  }
  return null
}

// Helper function to get current employee ID
function getCurrentEmployeeId(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.employeeId || user.id || user.userId || null
    }
  } catch (e) {
    console.warn('Error getting employee ID:', e)
  }
  return null
}

function AttendanceDashboardContent() {
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7))
  // NO MOCK DATA - Will be populated from API
  const [attendanceStats, setAttendanceStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0,
    lateArrivals: 0,
    onLeave: 0,
    pendingApprovals: 0,
    overtime: 0,
    earlyDeparture: 0
  })
  const [employeeStats, setEmployeeStats] = useState({
    thisMonthPresent: 0,
    thisMonthAbsent: 0,
    totalPresent: 0,
    averageHours: 0,
    totalHours: 0
  })
  const [loading, setLoading] = useState(true)
  const [todayAttendance, setTodayAttendance] = useState<any[]>([])
  const [myTodayAttendance, setMyTodayAttendance] = useState<any | null>(null)
  const [attendanceHistory, setAttendanceHistory] = useState<any[]>([])
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [showCheckInModal, setShowCheckInModal] = useState(false)
  const [photo, setPhoto] = useState<string | null>(null)
  const [showCamera, setShowCamera] = useState(false)
  const [capturingPhoto, setCapturingPhoto] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    const empId = getCurrentEmployeeId()
    setUserRole(role)
    setEmployeeId(empId)
    if (empId) {
      getCurrentLocation()
    }
  }, [])

  const getCurrentLocation = async (): Promise<{ lat: number; lng: number } | null> => {
    return new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const loc = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
            setCurrentLocation(loc)
            setLocationError(null)
            resolve(loc)
          },
          (error) => {
            setLocationError('Location access denied. Please enable location permissions.')
            console.error('Location error:', error)
            resolve(null)
          }
        )
      } else {
        setLocationError('Geolocation not supported')
        resolve(null)
      }
    })
  }

  // Start camera
  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported in this browser')
      }
      
      setShowCamera(true)
      setPhoto(null)
      
      // Get location automatically
      await getCurrentLocation()
      
      await new Promise(resolve => setTimeout(resolve, 300))
      
      if (!videoRef.current) {
        throw new Error('Video element not found')
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      })
      
      streamRef.current = stream
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        
        await new Promise((resolve, reject) => {
          if (!videoRef.current) {
            reject(new Error('Video element not found'))
            return
          }
          
          const video = videoRef.current
          
          const onLoadedMetadata = () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata)
            resolve(null)
          }
          
          const onError = (err: Event) => {
            video.removeEventListener('error', onError)
            reject(err)
          }
          
          video.addEventListener('loadedmetadata', onLoadedMetadata)
          video.addEventListener('error', onError)
          
          video.play().catch(reject)
        })
      }
    } catch (error: any) {
      console.error('Error accessing camera:', error)
      setShowCamera(false)
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
      
      const errorMessage = error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError'
        ? 'Camera access denied. Please enable camera permissions in your browser settings.'
        : error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError'
        ? 'No camera found. Please connect a camera and try again.'
        : error.message || 'Failed to access camera. Please try again.'
      
      alert(errorMessage)
    }
  }

  // Capture photo
  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return
    
    setCapturingPhoto(true)
    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    
    if (context && video.videoWidth > 0 && video.videoHeight > 0) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)
      
      const photoData = canvas.toDataURL('image/jpeg', 0.8)
      setPhoto(photoData)
      stopCamera()
    }
    setCapturingPhoto(false)
  }

  // Retake photo
  const retakePhoto = () => {
    setPhoto(null)
    startCamera()
  }

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setShowCamera(false)
  }

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null
      }
    }
  }, [])

  // Fetch attendance data from backend
  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        setLoading(true)
        
        if (isEmployee && employeeId) {
          // Employee view: Fetch only their own data
          const today = new Date().toISOString().split('T')[0]
          
          // Fetch today's attendance
          const todayResult = await safeFetch(`/api/attendance?employeeId=${employeeId}&date=${today}`)
          if (todayResult.success && todayResult.data?.length > 0) {
            setMyTodayAttendance(todayResult.data[0])
          }

          // Fetch attendance history for selected month
          const monthStart = `${selectedMonth}-01`
          const monthEnd = `${selectedMonth}-31`
          const historyResult = await safeFetch(`/api/attendance?employeeId=${employeeId}&startDate=${monthStart}&endDate=${monthEnd}`)
          if (historyResult.success) {
            setAttendanceHistory(historyResult.data || [])
          }

          // Fetch employee stats
          const statsResult = await safeFetch(`/api/attendance/stats?employeeId=${employeeId}`)
          if (statsResult.success) {
            setEmployeeStats(statsResult.data || {
              thisMonthPresent: 0,
              thisMonthAbsent: 0,
              totalPresent: 0,
              averageHours: 0,
              totalHours: 0
            })
          }
        } else {
          // Admin/Manager view: Fetch all employees data
          const statsResult = await safeFetch('/api/attendance/stats')
          if (statsResult.success) {
            setAttendanceStats(statsResult.data.overall || attendanceStats)
          }

          const attendanceResult = await safeFetch('/api/attendance?page=1&limit=5')
          if (attendanceResult.success) {
            setTodayAttendance(attendanceResult.data || [])
          }
        }
      } catch (error) {
        console.error('Error fetching attendance data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendanceData()
  }, [selectedDate, selectedMonth, isEmployee, employeeId])

  // Open check-in modal
  const openCheckInModal = async () => {
    setShowCheckInModal(true)
    setPhoto(null)
    setCurrentLocation(null)
    setLocationError(null)
    await startCamera()
  }

  // Close check-in modal
  const closeCheckInModal = () => {
    stopCamera()
    setShowCheckInModal(false)
    setPhoto(null)
    setLocationError(null)
  }

  const handleCheckIn = async () => {
    if (!employeeId) return
    
    if (!photo) {
      alert('Please capture a photo first')
      return
    }
    
    if (!currentLocation) {
      alert('Please allow location access')
      return
    }
    
    setIsCheckingIn(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
      
      const locationStr = `${currentLocation.lat}, ${currentLocation.lng}`

      const result = await safeFetch('/api/attendance', {
        method: 'POST',
        body: JSON.stringify({
          employeeId,
          employeeName: 'Employee', // You may want to get this from user data
          date: today,
          checkIn: now,
          status: 'Present',
          location: locationStr,
          photo: photo // Include photo in the request
        })
      })

      if (result.success) {
        closeCheckInModal()
        // Refresh data
        const todayResult = await safeFetch(`/api/attendance?employeeId=${employeeId}&date=${today}`)
        if (todayResult.success && todayResult.data?.length > 0) {
          setMyTodayAttendance(todayResult.data[0])
        }
        alert('Check-in successful!')
      } else {
        alert(result.error || 'Failed to check in. Please try again.')
      }
    } catch (error) {
      console.error('Error checking in:', error)
      alert('An error occurred while checking in. Please try again.')
    } finally {
      setIsCheckingIn(false)
    }
  }

  const handleCheckOut = async () => {
    if (!employeeId || !myTodayAttendance?.id) {
      alert('Attendance record not found. Please refresh the page.')
      return
    }
    
    if (!confirm('Are you sure you want to check out?')) {
      return
    }
    
    setIsCheckingOut(true)
    try {
      const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
      
      const result = await safeFetch(`/api/attendance/${myTodayAttendance.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          checkOut: now
        })
      })

      if (result.success) {
        // Refresh data
        const today = new Date().toISOString().split('T')[0]
        const todayResult = await safeFetch(`/api/attendance?employeeId=${employeeId}&date=${today}`)
        if (todayResult.success && todayResult.data?.length > 0) {
          setMyTodayAttendance(todayResult.data[0])
        }
        alert('Check-out successful!')
      } else {
        alert(result.error || 'Failed to check out. Please try again.')
      }
    } catch (error) {
      console.error('Error checking out:', error)
      alert('An error occurred while checking out. Please try again.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  // Export attendance data
  const handleExport = () => {
    if (attendanceHistory.length === 0) {
      alert('No attendance data to export')
      return
    }

    // Create CSV content
    const headers = ['Date', 'Check In', 'Check Out', 'Hours', 'Status', 'Location']
    const rows = attendanceHistory.map(record => [
      new Date(record.date).toLocaleDateString('en-US'),
      record.checkIn || '--',
      record.checkOut || '--',
      record.totalHours ? `${record.totalHours}h` : '--',
      record.status || '--',
      record.location || '--'
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `attendance_${selectedMonth}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Present</Badge>
      case 'Absent':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Absent</Badge>
      case 'Late':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Late</Badge>
      case 'On Leave':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">On Leave</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const formatTime = (time: string | null) => {
    if (!time) return '--'
    return time
  }

  // Employee View
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex flex-col gap-4 mb-4">
              <div className="flex items-center justify-between">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleBackToShell('hrms_referrer')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                  <span className="sm:hidden">Back</span>
                </Button>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  My Attendance
                </h1>
                <div className="w-[100px] sm:w-auto"></div>
              </div>
            </div>
          </div>

          {/* Today's Attendance Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Today's Attendance
              </CardTitle>
              <CardDescription>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Status Display */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                      {myTodayAttendance ? getStatusBadge(myTodayAttendance.status) : (
                        <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">Not Marked</Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {myTodayAttendance?.totalHours ? `${myTodayAttendance.totalHours}h` : '--'}
                      </p>
                    </div>
                  </div>

                  {/* Check In/Out Times */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <LogIn className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Check In</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {formatTime(myTodayAttendance?.checkIn || null)}
                      </p>
                      {myTodayAttendance?.location && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {myTodayAttendance.location}
                        </p>
                      )}
                    </div>
                    <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <LogOut className="h-4 w-4 text-red-600" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Check Out</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {formatTime(myTodayAttendance?.checkOut || null)}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {!myTodayAttendance?.checkIn && (
                      <Button 
                        onClick={openCheckInModal} 
                        disabled={isCheckingIn}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      >
                        <LogIn className="h-4 w-4 mr-2" />
                        Check In
                      </Button>
                    )}
                    {myTodayAttendance?.checkIn && !myTodayAttendance?.checkOut && (
                      <Button 
                        onClick={handleCheckOut} 
                        disabled={isCheckingOut}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        {isCheckingOut ? 'Checking Out...' : 'Check Out'}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {employeeStats.thisMonthPresent} / {employeeStats.thisMonthPresent + employeeStats.thisMonthAbsent}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Present Days</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Present</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.totalPresent}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Days</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Average Hours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.averageHours.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Per Day</p>
                  </div>
                  <Timer className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.totalHours.toFixed(0)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">This Month</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Attendance History */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarDays className="h-5 w-5" />
                    Attendance History
                  </CardTitle>
                  <CardDescription>View your attendance records for the selected month</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <Button variant="outline" size="sm" onClick={handleExport} disabled={attendanceHistory.length === 0}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : attendanceHistory.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No attendance records found for this month
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Check In</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Check Out</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Hours</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceHistory.map((record) => (
                        <tr key={record.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                            {new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{formatTime(record.checkIn)}</td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{formatTime(record.checkOut)}</td>
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                            {record.totalHours ? `${record.totalHours}h` : '--'}
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(record.status)}</td>
                          <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                            {record.location ? (
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {record.location.length > 20 ? `${record.location.substring(0, 20)}...` : record.location}
                              </span>
                            ) : '--'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Check-In Modal */}
          <Modal
            isOpen={showCheckInModal}
            onClose={closeCheckInModal}
            title="Check In"
            size="lg"
          >
            <div className="space-y-4">
              {/* Camera/Photo Section */}
              {!photo ? (
                <div className="space-y-4">
                  {showCamera && (
                    <div className="relative bg-black rounded-lg overflow-hidden">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-auto max-h-[400px]"
                      />
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                        <Button
                          onClick={capturePhoto}
                          disabled={capturingPhoto}
                          className="bg-white text-black hover:bg-gray-200"
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          {capturingPhoto ? 'Capturing...' : 'Capture Photo'}
                        </Button>
                      </div>
                    </div>
                  )}
                  {!showCamera && (
                    <div className="text-center py-8">
                      <p className="text-gray-600 dark:text-gray-400">Starting camera...</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <img src={photo} alt="Captured" className="w-full h-auto max-h-[400px] object-contain" />
                  </div>
                  <Button
                    onClick={retakePhoto}
                    variant="outline"
                    className="w-full"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Retake Photo
                  </Button>
                </div>
              )}

              {/* Location Section */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-900 dark:text-white">Location</span>
                </div>
                {currentLocation ? (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                  </p>
                ) : locationError ? (
                  <p className="text-sm text-red-600 dark:text-red-400">{locationError}</p>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-500">Fetching location...</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={closeCheckInModal}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCheckIn}
                  disabled={!photo || !currentLocation || isCheckingIn}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  {isCheckingIn ? 'Checking In...' : 'Confirm Check In'}
                </Button>
              </div>
            </div>
          </Modal>
          
          {/* Hidden canvas for photo capture */}
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
      </div>
    )
  }

  // Admin/Manager View (existing code)
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col gap-4 mb-4">
            {/* Top row: Back button and Title */}
            <div className="flex items-center justify-between">
              <Link href="/">
                <Button variant="outline" size="sm" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Attendance Dashboard
              </h1>
              <div className="w-[100px] sm:w-auto"></div> {/* Spacer for alignment */}
            </div>
            
            {/* Bottom row: Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-2">
              <Link href="/attendance/mark" className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-200">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm sm:text-base font-medium">Mark Attendance</span>
                </Button>
              </Link>
              <Link href="/attendance/list" className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center space-x-2 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm sm:text-base font-medium">View All</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Total Employees</CardTitle>
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{attendanceStats.totalEmployees}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">All registered employees</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-green-300 dark:hover:border-green-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Present Today</CardTitle>
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{attendanceStats.presentToday}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {((attendanceStats.presentToday / attendanceStats.totalEmployees) * 100).toFixed(1)}% attendance rate
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-red-300 dark:hover:border-red-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Absent Today</CardTitle>
              <XCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 dark:text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{attendanceStats.absentToday}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Requires attention</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-yellow-300 dark:hover:border-yellow-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Late Arrivals</CardTitle>
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 dark:text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{attendanceStats.lateArrivals}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Arrived after time</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">On Leave</CardTitle>
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{attendanceStats.onLeave}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Approved leave</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-orange-300 dark:hover:border-orange-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Pending Approvals</CardTitle>
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{attendanceStats.pendingApprovals}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting review</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-purple-300 dark:hover:border-purple-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Overtime</CardTitle>
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{attendanceStats.overtime}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Employees today</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-pink-300 dark:hover:border-pink-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Early Departure</CardTitle>
              <UserX className="h-4 w-4 sm:h-5 sm:w-5 text-pink-600 dark:text-pink-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-pink-600 dark:text-pink-400">{attendanceStats.earlyDeparture}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Left early today</p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Attendance */}
        <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Today's Attendance</CardTitle>
                <CardDescription className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Recent attendance records for {selectedDate}</CardDescription>
              </div>
              <div className="flex items-center flex-wrap gap-2 w-full sm:w-auto">
                <Link href="/attendance/list" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs sm:text-sm border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    View All
                  </Button>
                </Link>
                <Link href="/attendance/reports" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs sm:text-sm border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Reports
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
              </div>
            ) : todayAttendance.length > 0 ? (
              <div className="space-y-3 sm:space-y-4">
                {todayAttendance.map((record: any, index: number) => (
                  <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50/50 dark:bg-gray-900/30 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm sm:text-base truncate text-gray-900 dark:text-white">{record.employeeName || record.employee?.name || 'Unknown'}</p>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                          {record.department || record.employee?.department || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
                      <div className="text-left sm:text-right w-full sm:w-auto">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Check In:</span> <span className="text-gray-600 dark:text-gray-400">{record.checkIn || 'N/A'}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Check Out:</span> <span className="text-gray-600 dark:text-gray-400">{record.checkOut || 'N/A'}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="flex-1 sm:flex-none">
                          {getStatusBadge(record.status || 'Unknown')}
                        </div>
                        <Link href={`/attendance/${record.id || index}`} className="flex-shrink-0">
                          <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-10 sm:w-10 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">No attendance records found for today.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
          <Link href="/attendance/mark">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                  <span>Mark Attendance</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Record check-in/check-out for employees</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/attendance/list">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-green-300 dark:hover:border-green-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
                  <span>View All Records</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Browse and filter attendance records</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/attendance/reports">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                  <span>Reports & Analytics</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Generate attendance reports and insights</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* Cross-Module Links */}
        <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mt-4 sm:mt-6">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Related Modules</CardTitle>
            <CardDescription className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Quick access to related workforce modules</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              <CrossModuleLink module="hrms" href="/roster">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                      <span>View Roster</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Manage employee schedules and shifts</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>

              <CrossModuleLink module="hrms" href="/hr/time-tracking">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700 shadow-sm hover:shadow-md hover:border-green-300 dark:hover:border-green-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                      <Timer className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400" />
                      <span>Time Tracking</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Track detailed work hours and projects</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>

              <CrossModuleLink module="hrms" href="/payroll">
                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700 shadow-sm hover:shadow-md hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />
                      <span>Payroll</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Process payroll based on attendance</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

export default function AttendanceDashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    }>
      <AttendanceDashboardContent />
    </Suspense>
  )
}
