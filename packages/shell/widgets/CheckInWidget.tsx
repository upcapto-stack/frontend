/**
 * Check-In Widget - Enhanced
 * Employee check-in/check-out with GPS validation, photo capture, and roster checking
 */

'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, MapPin, CheckCircle, XCircle, AlertCircle, LogIn, LogOut, Calendar, TrendingUp, Camera, X, RotateCcw, Coffee, Play, Pause } from 'lucide-react'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface CheckInWidgetProps {
  user: User
  onStateChange?: (widgetId: string, state: { expanded?: boolean; height?: number }) => void
  widgetId?: string
}

interface BreakRecord {
  id: string
  startTime: string
  endTime: string | null
  duration: number // in minutes
  type: 'lunch' | 'tea' | 'other'
}

interface AttendanceRecord {
  id: string
  date: string
  checkIn: string | null
  checkOut: string | null
  status: 'Present' | 'Absent' | 'Late' | 'On Leave' | 'Half Day'
  location?: { lat: number; lng: number }
  workingHours?: number
  breaks?: BreakRecord[]
  totalBreakTime?: number // in minutes
  netWorkingHours?: number // working hours minus breaks
}

interface RosterEntry {
  id: string
  date: string
  shiftStart: string
  shiftEnd: string
  storeName?: string
  location?: { lat: number; lng: number; radius?: number } // Expected location with radius in meters
}

interface AttendanceStats {
  thisMonthPresent: number
  totalPresent: number
  averageHours: number
}

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000 // Earth's radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c // Distance in meters
}

export default function CheckInWidget({ user, onStateChange, widgetId = 'checkin' }: CheckInWidgetProps) {
  const [attendance, setAttendance] = useState<AttendanceRecord | null>(null)
  const [roster, setRoster] = useState<RosterEntry | null>(null)
  const [stats, setStats] = useState<AttendanceStats | null>(null)
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [checkingIn, setCheckingIn] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [photo, setPhoto] = useState<string | null>(null)
  const [showCamera, setShowCamera] = useState(false)
  const [capturingPhoto, setCapturingPhoto] = useState(false)
  const [locationMatch, setLocationMatch] = useState<boolean | null>(null)
  const [locationDistance, setLocationDistance] = useState<number | null>(null)
  const [currentBreak, setCurrentBreak] = useState<BreakRecord | null>(null)
  const [elapsedTime, setElapsedTime] = useState<string>('00:00:00')
  const [breakElapsedTime, setBreakElapsedTime] = useState<string>('00:00:00')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const breakTimerIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const { socket, isConnected } = useWorkforceSocket({
    events: ['attendance.checked_in', 'attendance.checked_out']
  })

  // Get current location
  const getLocation = async (): Promise<{ lat: number; lng: number } | null> => {
    return new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const loc = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
            setCurrentLocation(loc)
            resolve(loc)
          },
          (error) => {
            setLocationError('Location access denied')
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

  // Check if location matches roster location
  useEffect(() => {
    if (!currentLocation || !roster?.location) {
      setLocationMatch(null)
      setLocationDistance(null)
      return
    }

    const distance = calculateDistance(
      currentLocation.lat,
      currentLocation.lng,
      roster.location.lat,
      roster.location.lng
    )

    setLocationDistance(distance)
    const allowedRadius = roster.location.radius || 100 // Default 100 meters
    const matches = distance <= allowedRadius
    setLocationMatch(matches)
  }, [currentLocation, roster])

  // Load today's attendance, roster, stats, and history
  useEffect(() => {
    const loadData = async () => {
      try {
        const today = new Date().toISOString().split('T')[0]
        const employeeId = user.id

        const [attendanceRes, rosterRes, statsRes] = await Promise.all([
          workforceApi.getAttendance(employeeId, today),
          workforceApi.getRoster(employeeId, today),
          workforceApi.getAttendanceStats(employeeId)
        ])

        if (attendanceRes.success && attendanceRes.data) {
          setAttendance(attendanceRes.data[0] || null)
        }

        if (rosterRes.success && rosterRes.data) {
          const rosterData = rosterRes.data[0]
          // Add default location if not provided (for mock data)
          if (rosterData && !rosterData.location) {
            rosterData.location = { lat: 28.6139, lng: 77.2090, radius: 100 } // Default Delhi location
          }
          setRoster(rosterData || null)
          console.log('CheckInWidget - Roster loaded:', rosterData)
        } else {
          console.log('CheckInWidget - Roster not found, creating default')
          // Set default roster if not found
          setRoster({
            id: `roster_default_${Date.now()}`,
            date: today,
            shiftStart: '09:00',
            shiftEnd: '18:00',
            storeName: 'Head Office',
            location: { lat: 28.6139, lng: 77.2090, radius: 100 }
          })
        }

        if (statsRes.success && statsRes.data) {
          setStats(statsRes.data)
        }

        // Load attendance history (last 30 days)
        const historyPromises = []
        for (let i = 0; i < 30; i++) {
          const date = new Date()
          date.setDate(date.getDate() - i)
          const dateStr = date.toISOString().split('T')[0]
          historyPromises.push(workforceApi.getAttendance(employeeId, dateStr))
        }
        const historyResults = await Promise.all(historyPromises)
        const history = historyResults
          .filter(r => r.success && r.data && r.data[0])
          .map(r => r.data[0])
          .filter(record => record.checkIn || record.status !== 'Absent') // Only show records with check-in or non-absent status
          .reverse()
        setAttendanceHistory(history)
      } catch (error) {
        console.error('Error loading attendance data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user.id])

  // Listen to WebSocket events
  useEffect(() => {
    if (!socket || !isConnected) return

    const handleCheckIn = (data: any) => {
      if (data.employeeId === user.id) {
        setAttendance(prev => prev ? { ...prev, checkIn: data.checkIn || data.time, status: 'Present' } : {
          id: data.id,
          date: new Date().toISOString().split('T')[0],
          checkIn: data.checkIn || data.time,
          checkOut: null,
          status: 'Present'
        })
      }
    }

    const handleCheckOut = (data: any) => {
      if (data.employeeId === user.id) {
        setAttendance(prev => prev ? { ...prev, checkOut: data.checkOut || data.time } : null)
      }
    }

    socket.on('attendance.checked_in', handleCheckIn)
    socket.on('attendance.checked_out', handleCheckOut)

    return () => {
      socket.off('attendance.checked_in', handleCheckIn)
      socket.off('attendance.checked_out', handleCheckOut)
    }
  }, [socket, isConnected, user.id])

  // Start camera
  const startCamera = async () => {
    try {
      // Check if camera is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported in this browser')
      }
      
      // Set showCamera first so the video element is rendered
      setShowCamera(true)
      setPhoto(null) // Reset photo when opening camera
      
      // Notify parent to expand widget
      if (onStateChange) {
        onStateChange(widgetId, { expanded: true, height: 12 }) // Expand to height 12 when camera opens
      }
      
      // Wait for video element to be rendered in DOM
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // Check if video element exists
      if (!videoRef.current) {
        throw new Error('Video element not found')
      }
      
      // Get location first (non-blocking)
      getLocation().catch(err => console.warn('Location error:', err))
      
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      })
      
      streamRef.current = stream
      
      // Set stream to video element
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        
        // Wait for video metadata to load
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
          
          // Start playing
          video.play().catch(reject)
        })
      }
    } catch (error: any) {
      console.error('Error accessing camera:', error)
      setShowCamera(false) // Hide camera on error
      // Notify parent to reset widget size
      if (onStateChange) {
        onStateChange(widgetId, { expanded: false, height: 4 })
      }
      
      // Stop any existing stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
      
      // Show user-friendly error message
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
      
      // Get location after photo is captured
      await getLocation()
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
    // Don't reset widget size here - keep expanded until successful check-in or user cancels
  }

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  // Handle check-in button click - opens camera
  const handleCheckInClick = async () => {
    await startCamera()
  }

  // Handle final check-in submission
  const handleCheckInSubmit = async () => {
    if (!photo || !currentLocation) {
      alert('Please capture photo and allow location access')
      return
    }

    if (locationMatch === false) {
      alert('You are not at the required location. Please move to the correct location.')
      return
    }

    setCheckingIn(true)
    try {
      const result = await workforceApi.checkIn(user.id, currentLocation, photo)
      if (result.success) {
        setAttendance(result.data)
        setPhoto(null)
        setShowCamera(false)
        // Keep widget expanded until successful check-in, then resize to show timer
        if (onStateChange) {
          onStateChange(widgetId, { expanded: false, height: 6 }) // Slightly larger to show timer and buttons
        }
        // Start timer for working hours
        startWorkingTimer()
      }
    } catch (error) {
      console.error('Check-in error:', error)
      alert('Failed to check in. Please try again.')
    } finally {
      setCheckingIn(false)
    }
  }

  // Start working timer after check-in
  const startWorkingTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current)
    }
    
    timerIntervalRef.current = setInterval(() => {
      if (attendance?.checkIn && !attendance.checkOut) {
        const checkInTime = new Date(`${attendance.date}T${attendance.checkIn}`)
        const now = new Date()
        const diff = now.getTime() - checkInTime.getTime()
        
        // Subtract break time
        const totalBreakMs = (attendance.totalBreakTime || 0) * 60 * 1000
        const netDiff = diff - totalBreakMs
        
        const hours = Math.floor(netDiff / (1000 * 60 * 60))
        const minutes = Math.floor((netDiff % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((netDiff % (1000 * 60)) / 1000)
        
        setElapsedTime(
          `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
        )
      }
    }, 1000)
  }

  // Start break timer
  const startBreakTimer = () => {
    if (breakTimerIntervalRef.current) {
      clearInterval(breakTimerIntervalRef.current)
    }
    
    const breakStartTime = currentBreak?.startTime ? new Date(currentBreak.startTime) : new Date()
    
    breakTimerIntervalRef.current = setInterval(() => {
      const now = new Date()
      const diff = now.getTime() - breakStartTime.getTime()
      
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      
      setBreakElapsedTime(
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      )
    }, 1000)
  }

  // Handle break start
  const handleBreakStart = async () => {
    if (!attendance?.id) return
    
    const breakRecord: BreakRecord = {
      id: `break_${Date.now()}`,
      startTime: new Date().toISOString(),
      endTime: null,
      duration: 0,
      type: 'lunch'
    }
    
    setCurrentBreak(breakRecord)
    startBreakTimer()
    
    // Stop working timer during break
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current)
    }
    
    // Update attendance with break
    setAttendance(prev => {
      if (!prev) return prev
      const breaks = prev.breaks || []
      return {
        ...prev,
        breaks: [...breaks, breakRecord]
      }
    })
  }

  // Handle break over
  const handleBreakOver = async () => {
    if (!currentBreak || !attendance?.id) return
    
    const endTime = new Date().toISOString()
    const startTime = new Date(currentBreak.startTime)
    const duration = Math.floor((new Date(endTime).getTime() - startTime.getTime()) / (1000 * 60))
    
    const updatedBreak: BreakRecord = {
      ...currentBreak,
      endTime,
      duration
    }
    
    // Update attendance with break end
    setAttendance(prev => {
      if (!prev) return prev
      const breaks = (prev.breaks || []).map(b => 
        b.id === currentBreak.id ? updatedBreak : b
      )
      const totalBreakTime = breaks.reduce((sum, b) => sum + (b.duration || 0), 0)
      
      return {
        ...prev,
        breaks,
        totalBreakTime,
        netWorkingHours: prev.workingHours ? (prev.workingHours * 60 - totalBreakTime) / 60 : 0
      }
    })
    
    setCurrentBreak(null)
    if (breakTimerIntervalRef.current) {
      clearInterval(breakTimerIntervalRef.current)
      breakTimerIntervalRef.current = null
    }
    setBreakElapsedTime('00:00:00')
    
    // Restart working timer
    startWorkingTimer()
  }

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
      if (breakTimerIntervalRef.current) {
        clearInterval(breakTimerIntervalRef.current)
      }
    }
  }, [])

  // Start timer when attendance is loaded
  useEffect(() => {
    if (attendance?.checkIn && !attendance.checkOut) {
      startWorkingTimer()
    }
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }, [attendance?.checkIn, attendance?.checkOut, attendance?.totalBreakTime])

  const handleCheckOut = async () => {
    if (!attendance?.id) return
    setCheckingIn(true)
    try {
      const result = await workforceApi.checkOut(attendance.id)
      if (result.success) {
        setAttendance(prev => prev ? { ...prev, checkOut: result.data.checkOut } : null)
      }
    } catch (error) {
      console.error('Check-out error:', error)
      alert('Failed to check out. Please try again.')
    } finally {
      setCheckingIn(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const canCheckIn = !attendance?.checkIn
  const canCheckOut = attendance?.checkIn && !attendance?.checkOut
  const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="space-y-4">
      {/* Shift Timing & Location Info Widget - Always show */}
      <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs text-indigo-600 dark:text-indigo-400 mb-2 font-semibold">Today's Shift & Location</p>
            {roster ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <p className="text-xs text-indigo-500 dark:text-indigo-400">Shift Timing</p>
                    <p className="text-sm font-bold text-indigo-900 dark:text-indigo-100">
                      {roster.shiftStart} - {roster.shiftEnd}
                    </p>
                  </div>
                </div>
                {roster.storeName && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <div>
                      <p className="text-xs text-indigo-500 dark:text-indigo-400">Store Location</p>
                      <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-100">
                        {roster.storeName}
                      </p>
                    </div>
                  </div>
                )}
                {roster.location && (
                  <div className="pt-1 border-t border-indigo-200 dark:border-indigo-700">
                    <p className="text-xs text-indigo-500 dark:text-indigo-400 mb-1">Check-in Location</p>
                    <p className="text-xs font-mono text-indigo-700 dark:text-indigo-300">
                      {roster.location.lat.toFixed(6)}, {roster.location.lng.toFixed(6)}
                    </p>
                    {roster.location.radius && (
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1">
                        Allowed radius: {roster.location.radius}m
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-indigo-500 dark:text-indigo-400">
                {loading ? 'Loading shift information...' : 'No shift scheduled for today'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Current Status Card */}
      <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">Today's Status</p>
            <p className="text-xl font-bold text-blue-900 dark:text-blue-100">
              {attendance?.status || 'Not Checked In'}
            </p>
          </div>
          {attendance?.status === 'Present' ? (
            <div className="p-3 bg-green-500 rounded-full">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
          ) : (
            <div className="p-3 bg-gray-300 dark:bg-gray-700 rounded-full">
              <XCircle className="h-6 w-6 text-gray-600 dark:text-gray-300" />
            </div>
          )}
        </div>

        {/* Check In/Out Times and Timer */}
        {attendance?.checkIn && (
          <div className="space-y-3 pt-3 border-t border-blue-200 dark:border-blue-700">
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-700 dark:text-blue-300 flex items-center gap-1">
                <LogIn className="h-3 w-3" />
                Check In
              </span>
              <span className="font-bold text-blue-900 dark:text-blue-100">{attendance.checkIn}</span>
            </div>
            
            {/* Working Timer */}
            {!attendance.checkOut && (
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-blue-600 dark:text-blue-400">Working Time</span>
                  <span className="text-2xl font-bold text-blue-900 dark:text-blue-100 font-mono">
                    {elapsedTime}
                  </span>
                </div>
                {attendance.totalBreakTime && attendance.totalBreakTime > 0 && (
                  <div className="mt-2 pt-2 border-t border-blue-200 dark:border-blue-700">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-blue-600 dark:text-blue-400">Break Time</span>
                      <span className="text-blue-900 dark:text-blue-100">
                        {Math.floor(attendance.totalBreakTime / 60)}h {attendance.totalBreakTime % 60}m
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="text-blue-600 dark:text-blue-400">Net Working</span>
                      <span className="font-semibold text-blue-900 dark:text-blue-100">
                        {attendance.netWorkingHours?.toFixed(2) || '0.00'} hrs
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {attendance.checkOut && (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-blue-700 dark:text-blue-300 flex items-center gap-1">
                    <LogOut className="h-3 w-3" />
                    Check Out
                  </span>
                  <span className="font-bold text-blue-900 dark:text-blue-100">{attendance.checkOut}</span>
                </div>
                {attendance.workingHours !== undefined && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-700 dark:text-blue-300">Total Hours</span>
                    <span className="font-bold text-blue-900 dark:text-blue-100">
                      {attendance.workingHours.toFixed(1)} hrs
                    </span>
                  </div>
                )}
                {attendance.netWorkingHours !== undefined && attendance.totalBreakTime && attendance.totalBreakTime > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-700 dark:text-blue-300">Net Working</span>
                    <span className="font-bold text-blue-900 dark:text-blue-100">
                      {attendance.netWorkingHours.toFixed(1)} hrs
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>


      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">This Month</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.thisMonthPresent}</p>
          </div>
          <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">Total</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.totalPresent}</p>
          </div>
          <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">Avg Hours</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.averageHours}h</p>
          </div>
        </div>
      )}

      {/* Camera Module */}
      {(showCamera || photo) && (
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border-2 border-blue-200 dark:border-blue-800 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Check-In Verification</h3>
            {!photo && showCamera && (
              <Button
                variant="ghost"
                size="sm"
                onClick={stopCamera}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Camera Preview */}
          {showCamera && !photo && (
            <div className="space-y-3">
              <div className="relative w-full bg-black rounded-lg overflow-hidden" style={{ minHeight: '256px', position: 'relative' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-64 object-cover bg-black rounded-lg"
                  style={{ display: 'block', width: '100%', minHeight: '256px', maxHeight: '400px' }}
                  onLoadedMetadata={() => {
                    if (videoRef.current) {
                      videoRef.current.play().catch(err => console.error('Play error:', err))
                    }
                  }}
                  onCanPlay={() => {
                    if (videoRef.current) {
                      videoRef.current.play().catch(err => console.error('Play error:', err))
                    }
                  }}
                />
                <canvas ref={canvasRef} className="hidden" />
                {!streamRef.current && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                      <p className="text-sm">Starting camera...</p>
                    </div>
                  </div>
                )}
              </div>
              <Button
                onClick={capturePhoto}
                disabled={capturingPhoto || !streamRef.current}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-400"
                size="sm"
              >
                <Camera className="h-4 w-4 mr-2" />
                {capturingPhoto ? 'Capturing...' : streamRef.current ? 'Capture Photo' : 'Loading Camera...'}
              </Button>
            </div>
          )}

          {/* Photo Preview with Location */}
          {photo && (
            <div className="space-y-3">
              <div className="relative w-full rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                <img 
                  src={photo} 
                  alt="Check-in photo" 
                  className="w-full h-64 object-cover"
                />
              </div>
              
              {/* Retake Button */}
              <Button
                onClick={retakePhoto}
                variant="outline"
                className="w-full border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                size="sm"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Retake Photo
              </Button>

              {/* Location Verification - Always show when photo is captured */}
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Location Verification</p>
                </div>
                
                {/* Get location if not already fetched */}
                {!currentLocation && (
                  <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800">
                    <p className="text-xs text-yellow-700 dark:text-yellow-300 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      Getting location...
                    </p>
                  </div>
                )}
                
                {currentLocation && (
                  <div className="space-y-2">
                    <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded text-xs">
                      <p className="text-gray-600 dark:text-gray-400 mb-1">Current Location:</p>
                      <p className="font-mono text-gray-900 dark:text-white">
                        {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                      </p>
                    </div>
                    
                    {roster?.location && (
                      <>
                        <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded text-xs">
                          <p className="text-gray-600 dark:text-gray-400 mb-1">Required Location:</p>
                          <p className="font-mono text-gray-900 dark:text-white">
                            {roster.location.lat.toFixed(6)}, {roster.location.lng.toFixed(6)}
                          </p>
                          {roster.storeName && (
                            <p className="text-gray-500 dark:text-gray-400 mt-1">
                              {roster.storeName}
                            </p>
                          )}
                        </div>
                        
                        {locationDistance !== null && (
                          <div className={`p-2 rounded text-xs border ${
                            locationMatch 
                              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                              : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                          }`}>
                            <div className="flex items-center gap-2">
                              {locationMatch ? (
                                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                              ) : (
                                <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                              )}
                              <div>
                                <p className={`font-semibold ${
                                  locationMatch 
                                    ? 'text-green-700 dark:text-green-300' 
                                    : 'text-red-700 dark:text-red-300'
                                }`}>
                                  {locationMatch ? 'Location Verified ✓' : 'Location Mismatch ✗'}
                                </p>
                                <p className="text-gray-600 dark:text-gray-400 mt-0.5">
                                  Distance: {locationDistance.toFixed(0)}m 
                                  {roster.location.radius && ` (Allowed: ${roster.location.radius}m)`}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Location Verification</p>
                </div>
                
                {/* Submit Button */}
                <Button
                  onClick={handleCheckInSubmit}
                  disabled={checkingIn || !photo || !currentLocation || locationMatch === false}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white"
                  size="sm"
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  {checkingIn ? 'Checking In...' : 'Submit Check-In'}
                </Button>

                {locationMatch === false && (
                  <p className="text-xs text-red-600 dark:text-red-400 text-center mt-2">
                    Please move to the required location to check in
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      {!showCamera && !photo && (
        <div className="space-y-2">
          {canCheckIn && (
            <Button
              onClick={handleCheckInClick}
              disabled={checkingIn}
              className="w-full bg-green-600 hover:bg-green-700"
              size="sm"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Check In
            </Button>
          )}
          
          {canCheckOut && (
            <>
              {/* Break Controls */}
              <div className="flex gap-2">
                {!currentBreak ? (
                  <Button
                    onClick={handleBreakStart}
                    variant="outline"
                    className="flex-1 border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                    size="sm"
                  >
                    <Coffee className="h-4 w-4 mr-2" />
                    Break Start
                  </Button>
                ) : (
                  <Button
                    onClick={handleBreakOver}
                    variant="outline"
                    className="flex-1 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                    size="sm"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Break Over
                  </Button>
                )}
                
                <Button
                  onClick={handleCheckOut}
                  disabled={checkingIn || currentBreak !== null}
                  variant="destructive"
                  className="flex-1"
                  size="sm"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {checkingIn ? 'Checking Out...' : 'Check Out'}
                </Button>
              </div>
              
              {/* Break Timer Display */}
              {currentBreak && (
                <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-orange-700 dark:text-orange-300 flex items-center gap-1">
                      <Coffee className="h-3 w-3" />
                      On Break
                    </span>
                    <span className="text-lg font-bold text-orange-900 dark:text-orange-100 font-mono">
                      {breakElapsedTime}
                    </span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Attendance History */}
      {attendanceHistory.length > 0 && !showCamera && !photo && (
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Attendance History
            </p>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Last {attendanceHistory.length} days
            </span>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
            {attendanceHistory.map((record) => {
              const recordDate = new Date(record.date)
              const isToday = recordDate.toDateString() === new Date().toDateString()
              const dayName = recordDate.toLocaleDateString('en-US', { weekday: 'short' })
              const dateStr = recordDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              
              // Calculate working hours
              let workingHours = 0
              if (record.checkIn && record.checkOut) {
                const checkInTime = new Date(`${record.date}T${record.checkIn}`)
                const checkOutTime = new Date(`${record.date}T${record.checkOut}`)
                const diff = checkOutTime.getTime() - checkInTime.getTime()
                workingHours = diff / (1000 * 60 * 60) // Convert to hours
                // Subtract break time if available
                if (record.totalBreakTime) {
                  workingHours -= record.totalBreakTime / 60
                }
              } else if (record.workingHours) {
                workingHours = record.workingHours
              }
              
              return (
                <div 
                  key={record.id} 
                  className={`p-3 rounded-lg border ${
                    isToday 
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' 
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-gray-900 dark:text-white">
                          {dayName}, {dateStr}
                        </span>
                        {isToday && (
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs px-1.5 py-0">
                            Today
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        {record.checkIn && (
                          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                            <LogIn className="h-3 w-3" />
                            <span className="font-medium">{record.checkIn}</span>
                          </div>
                        )}
                        {record.checkOut && (
                          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                            <LogOut className="h-3 w-3" />
                            <span className="font-medium">{record.checkOut}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {record.status === 'Present' ? (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs px-2 py-0.5">
                          Present
                        </Badge>
                      ) : record.status === 'Absent' ? (
                        <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs px-2 py-0.5">
                          Absent
                        </Badge>
                      ) : record.status === 'Late' ? (
                        <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 text-xs px-2 py-0.5">
                          Late
                        </Badge>
                      ) : record.status === 'On Leave' ? (
                        <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 text-xs px-2 py-0.5">
                          On Leave
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 text-xs px-2 py-0.5">
                          {record.status}
                        </Badge>
                      )}
                      {workingHours > 0 && (
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                          {workingHours.toFixed(1)}h
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Break information */}
                  {record.breaks && record.breaks.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          <Coffee className="h-3 w-3" />
                          Breaks: {record.breaks.length}
                        </span>
                        {record.totalBreakTime && record.totalBreakTime > 0 && (
                          <span className="text-gray-600 dark:text-gray-400">
                            {Math.floor(record.totalBreakTime / 60)}h {record.totalBreakTime % 60}m
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Net working hours if breaks exist */}
                  {record.netWorkingHours && record.netWorkingHours > 0 && (
                    <div className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                      Net: {record.netWorkingHours.toFixed(1)}h
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          
          {/* Scroll indicator */}
          {attendanceHistory.length > 5 && (
            <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
              Scroll to see more
            </p>
          )}
        </div>
      )}

      {/* Real-time Indicator */}
      {isConnected && !showCamera && !photo && (
        <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      )}
    </div>
  )
}
