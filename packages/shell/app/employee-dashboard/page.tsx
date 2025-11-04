'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Calendar, 
  FileText, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Plus,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Activity,
  Award,
  Briefcase,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Receipt,
  Target,
  TrendingUp,
  Users,
  Building2,
  Camera,
  Navigation,
  Timer,
  BookOpen,
  Shield,
  Crown,
  Zap,
  Star,
  PlayCircle,
  CheckCircle2,
  XCircle,
  CalendarDays,
  MapPin as LocationIcon,
  UploadCloud,
  BarChart3,
  TrendingDown,
  PieChart
} from 'lucide-react'

interface Permission {
  module: string
  feature: string
  enabled: boolean
}

export default function EmployeeSelfServiceDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [attendanceStatus, setAttendanceStatus] = useState<'checked-in' | 'checked-out' | null>(null)
  const [checkInTime, setCheckInTime] = useState<string | null>(null)
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null)
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [capturedSelfie, setCapturedSelfie] = useState<string | null>(null)
  const [isCapturingSelfie, setIsCapturingSelfie] = useState(false)
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)
  const [autoCheckInReady, setAutoCheckInReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  // Define handleAutoCheckIn before useEffect hooks
  const handleAutoCheckIn = useCallback(async () => {
    if (!currentLocation || !capturedSelfie) {
      return
    }

    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'check-in',
          location: currentLocation,
          selfie: capturedSelfie,
          timestamp: new Date().toISOString(),
          locationAvailable: true,
          autoCheckIn: true
        })
      })

      if (response.ok) {
        setAttendanceStatus('checked-in')
        setCheckInTime(new Date().toLocaleTimeString())
        setAutoCheckInReady(false)
        // Show success message
        alert('✅ Auto Check-In Successful! Location and selfie captured.')
      } else {
        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type')
        let errorMessage = 'Auto check-in failed. Please try manually.'
        
        // Clone response to read both text and JSON if needed
        const responseClone = response.clone()
        
        if (contentType && contentType.includes('application/json')) {
          try {
            const errorData = await response.json()
            errorMessage = errorData.error || errorMessage
          } catch (jsonError) {
            // If JSON parsing fails, try to get text response from clone
            try {
              const textError = await responseClone.text()
              console.error('Server error response (expected JSON but got):', textError.substring(0, 200))
              errorMessage = 'Server error occurred. Please try again.'
            } catch (textError) {
              console.error('Error reading response:', textError)
            }
          }
        } else {
          // Response is not JSON, get text response
          try {
            const textError = await response.text()
            console.error('Server error response (non-JSON):', textError.substring(0, 200))
            if (textError.includes('Internal Server Error') || textError.includes('500')) {
              errorMessage = 'Server error occurred. Please try again later.'
            }
          } catch (textError) {
            console.error('Error reading response:', textError)
          }
        }
        alert(errorMessage)
        setAutoCheckInReady(false)
      }
    } catch (error) {
      console.error('Error in auto check-in:', error)
      alert('Auto check-in failed. Please try manually.')
      setAutoCheckInReady(false)
    }
  }, [currentLocation, capturedSelfie])

  // Fetch location on component mount
  useEffect(() => {
    getCurrentLocation()
    // Fetch user permissions
    fetchUserPermissions()
    
    // Cleanup camera stream on unmount
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop())
        setCameraStream(null)
      }
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach(track => track.stop())
        videoRef.current.srcObject = null
      }
    }
  }, [])

  // Auto check-in when both location and selfie are ready
  useEffect(() => {
    // Check if both location and selfie are ready, and user hasn't checked in yet
    if (currentLocation && capturedSelfie && !autoCheckInReady && attendanceStatus !== 'checked-in') {
      // Set auto check-in ready flag
      setAutoCheckInReady(true)
    }
  }, [currentLocation, capturedSelfie, attendanceStatus, autoCheckInReady])

  // Trigger auto check-in when ready
  useEffect(() => {
    if (autoCheckInReady && currentLocation && capturedSelfie && attendanceStatus !== 'checked-in') {
      // Small delay to show user that auto check-in is happening
      const timer = setTimeout(() => {
        handleAutoCheckIn()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [autoCheckInReady, currentLocation, capturedSelfie, attendanceStatus, handleAutoCheckIn])

  // Initialize video stream when cameraStream is set and video element is ready
  useEffect(() => {
    if (cameraStream && videoRef.current) {
      const videoElement = videoRef.current
      videoElement.srcObject = cameraStream
      videoElement.play().catch(error => {
        console.error('Error playing video:', error)
      })
    }
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach(track => track.stop())
        videoRef.current.srcObject = null
      }
    }
  }, [cameraStream])

  const getCurrentLocation = () => {
    setIsLoadingLocation(true)
    setLocationError(null)
    
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.')
      setIsLoadingLocation(false)
      return
    }

    // Check if permissions API is available
    if ('permissions' in navigator) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        if (result.state === 'denied') {
          setLocationError('Location access is denied. Please enable location permissions in your browser settings.')
          setIsLoadingLocation(false)
          return
        }
        requestLocation()
      }).catch(() => {
        // Permissions API not available, proceed with request
        requestLocation()
      })
    } else {
      // Permissions API not available, proceed with request
      requestLocation()
    }

    function requestLocation() {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
          setIsLoadingLocation(false)
          setLocationError(null)
        },
        (error) => {
          let errorMessage = 'Unable to fetch location. '
          
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage += 'Location access was denied. Please enable location permissions in your browser settings and allow this site to access your location.'
              break
            case error.POSITION_UNAVAILABLE:
              errorMessage += 'Location information is unavailable. Please check your device location settings.'
              break
            case error.TIMEOUT:
              errorMessage += 'Location request timed out. Please try again.'
              break
            default:
              errorMessage += 'An unknown error occurred. Please try again or enable location services.'
              break
          }
          
          console.warn('Geolocation error:', error.code, error.message)
          setLocationError(errorMessage)
          setIsLoadingLocation(false)
        },
        {
          enableHighAccuracy: false, // Changed to false to be less strict
          timeout: 15000, // Increased timeout
          maximumAge: 60000 // Accept cached location up to 1 minute old
        }
      )
    }
  }

  const fetchUserPermissions = async () => {
    try {
      // In production, fetch from backend API
      const response = await fetch('/api/user/permissions')
      if (response.ok) {
        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type')
        if (contentType && contentType.includes('application/json')) {
          try {
            const data = await response.json()
            setPermissions(data.permissions || [])
            return
          } catch (jsonError) {
            console.error('Error parsing permissions JSON:', jsonError)
            // Fall through to mock permissions
          }
        }
      }
      // Mock permissions for development or on error
      setPermissions([
        { module: 'attendance', feature: 'mark_attendance', enabled: true },
        { module: 'leave', feature: 'apply_leave', enabled: true },
        { module: 'training', feature: 'view_training', enabled: true },
        { module: 'performance', feature: 'view_performance', enabled: true },
        { module: 'payroll', feature: 'view_payslip', enabled: true },
        { module: 'reports', feature: 'view_reports', enabled: false },
        { module: 'team', feature: 'manage_team', enabled: false }
      ])
    } catch (error) {
      console.error('Error fetching permissions:', error)
      // Mock permissions fallback
      setPermissions([
        { module: 'attendance', feature: 'mark_attendance', enabled: true },
        { module: 'leave', feature: 'apply_leave', enabled: true },
        { module: 'training', feature: 'view_training', enabled: true },
        { module: 'performance', feature: 'view_performance', enabled: true }
      ])
    }
  }

  const hasPermission = (module: string, feature: string) => {
    return permissions.some(p => p.module === module && p.feature === feature && p.enabled)
  }

  const captureSelfie = async () => {
    setIsCapturingSelfie(true)
    try {
      // Check if getUserMedia is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API is not supported in this browser. Please use a modern browser like Chrome, Firefox, or Safari.')
      }

      // Check permissions first (if available)
      let permissionStatus = null
      if ('permissions' in navigator && 'query' in navigator.permissions) {
        try {
          permissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName })
          if (permissionStatus.state === 'denied') {
            throw new Error('Camera permission is denied. Please enable camera permissions in your browser settings.')
          }
        } catch (permError) {
          // Permissions API might not support 'camera' query, continue anyway
          console.log('Permission check not available, proceeding with request...')
        }
      }

      // Request camera access with better error handling
      let stream: MediaStream
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 }
          },
          audio: false
        })
      } catch (mediaError: any) {
        let errorMessage = 'Unable to access camera. '
        if (mediaError.name === 'NotAllowedError' || mediaError.name === 'PermissionDeniedError') {
          errorMessage += 'Camera permission was denied. Please:\n1. Click the camera icon in your browser\'s address bar\n2. Select "Allow" for camera access\n3. Refresh the page and try again'
        } else if (mediaError.name === 'NotFoundError' || mediaError.name === 'DevicesNotFoundError') {
          errorMessage += 'No camera found. Please connect a camera and try again.'
        } else if (mediaError.name === 'NotReadableError' || mediaError.name === 'TrackStartError') {
          errorMessage += 'Camera is already in use by another application. Please close other applications using the camera.'
        } else if (mediaError.name === 'OverconstrainedError' || mediaError.name === 'ConstraintNotSatisfiedError') {
          errorMessage += 'Camera does not support the requested settings. Trying with default settings...'
          // Try again with simpler constraints
          try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
          } catch (retryError: any) {
            throw new Error(errorMessage + '\n\nRetry failed: ' + retryError.message)
          }
        } else {
          errorMessage += `Error: ${mediaError.message || mediaError.name}`
        }
        throw new Error(errorMessage)
      }

      setCameraStream(stream)
      setIsCapturingSelfie(false)
      
      // Wait for React to render and useEffect to attach stream
      await new Promise(resolve => setTimeout(resolve, 200))
      
      // Verify video element is ready
      const videoElement = videoRef.current || document.getElementById('selfie-video') as HTMLVideoElement
      if (!videoElement) {
        throw new Error('Video element not found in DOM')
      }
      
      // Ensure stream is attached (useEffect should handle this, but double-check)
      if (!videoElement.srcObject) {
        videoElement.srcObject = stream
      }
      
      // Wait for video to be ready
      await videoElement.play()
      
      // Wait for metadata to load
      if (videoElement.readyState < 2) {
        await new Promise<void>((resolve) => {
          const onLoadedMetadata = () => {
            videoElement.removeEventListener('loadedmetadata', onLoadedMetadata)
            resolve()
          }
          videoElement.addEventListener('loadedmetadata', onLoadedMetadata)
          // Fallback timeout
          setTimeout(resolve, 2000)
        })
      }
    } catch (error: any) {
      console.error('Error capturing selfie:', error)
      const errorMessage = error.message || 'Unable to access camera. Please grant camera permissions and make sure your camera is connected.'
      alert(errorMessage)
      setIsCapturingSelfie(false)
      setCameraStream(null)
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop())
        setCameraStream(null)
      }
    }
  }

  const retakeSelfie = () => {
    setCapturedSelfie(null)
    setAutoCheckInReady(false)
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop())
      setCameraStream(null)
    }
  }

  const handleCheckIn = async () => {
    // Allow check-in even without location, but show warning
    if (!currentLocation && !locationError) {
      // Still loading, wait a bit
      alert('Please wait for location to be fetched or allow location access')
      return
    }

    // Show confirmation if location is not available
    if (!currentLocation && locationError) {
      const proceed = confirm(
        'Location is not available. Your attendance will be marked without location data. Continue?'
      )
      if (!proceed) return
    }

    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'check-in',
          location: currentLocation || null,
          selfie: capturedSelfie || null,
          timestamp: new Date().toISOString(),
          locationAvailable: !!currentLocation,
          selfieAvailable: !!capturedSelfie
        })
      })

      if (response.ok) {
        setAttendanceStatus('checked-in')
        setCheckInTime(new Date().toLocaleTimeString())
      } else {
        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type')
        let errorMessage = 'Failed to mark attendance. Please try again.'
        
        if (contentType && contentType.includes('application/json')) {
          try {
            const errorData = await response.json()
            errorMessage = errorData.error || errorMessage
          } catch (jsonError) {
            // If JSON parsing fails, try to get text response
            try {
              const textError = await response.text()
              console.error('Server error response:', textError)
              if (textError.includes('Internal Server Error') || textError.includes('500')) {
                errorMessage = 'Server error occurred. Please try again later.'
              }
            } catch (textError) {
              console.error('Error reading response:', textError)
            }
          }
        } else {
          // Response is not JSON, try to get text
          try {
            const textError = await response.text()
            console.error('Server error response (non-JSON):', textError)
            if (textError.includes('Internal Server Error') || textError.includes('500')) {
              errorMessage = 'Server error occurred. Please try again later.'
            }
          } catch (textError) {
            console.error('Error reading response:', textError)
          }
        }
        alert(errorMessage)
      }
    } catch (error) {
      console.error('Error marking attendance:', error)
      alert('Failed to mark attendance. Please check your connection and try again.')
    }
  }

  const handleCheckOut = async () => {
    // Allow check-out even without location, but show warning
    if (!currentLocation && !locationError) {
      // Still loading, wait a bit
      alert('Please wait for location to be fetched or allow location access')
      return
    }

    // Show confirmation if location is not available
    if (!currentLocation && locationError) {
      const proceed = confirm(
        'Location is not available. Your check-out will be marked without location data. Continue?'
      )
      if (!proceed) return
    }

    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'check-out',
          location: currentLocation || null,
          selfie: capturedSelfie || null,
          timestamp: new Date().toISOString(),
          locationAvailable: !!currentLocation,
          selfieAvailable: !!capturedSelfie
        })
      })

      if (response.ok) {
        setAttendanceStatus('checked-out')
        setCheckOutTime(new Date().toLocaleTimeString())
      } else {
        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type')
        let errorMessage = 'Failed to mark attendance. Please try again.'
        
        if (contentType && contentType.includes('application/json')) {
          try {
            const errorData = await response.json()
            errorMessage = errorData.error || errorMessage
          } catch (jsonError) {
            // If JSON parsing fails, try to get text response
            try {
              const textError = await response.text()
              console.error('Server error response:', textError)
              if (textError.includes('Internal Server Error') || textError.includes('500')) {
                errorMessage = 'Server error occurred. Please try again later.'
              }
            } catch (textError) {
              console.error('Error reading response:', textError)
            }
          }
        } else {
          // Response is not JSON, try to get text
          try {
            const textError = await response.text()
            console.error('Server error response (non-JSON):', textError)
            if (textError.includes('Internal Server Error') || textError.includes('500')) {
              errorMessage = 'Server error occurred. Please try again later.'
            }
          } catch (textError) {
            console.error('Error reading response:', textError)
          }
        }
        alert(errorMessage)
      }
    } catch (error) {
      console.error('Error marking attendance:', error)
      alert('Failed to mark attendance. Please check your connection and try again.')
    }
  }

  // Mock data
  const employeeStats = {
    totalLeaves: 20,
    usedLeaves: 8,
    remainingLeaves: 12,
    pendingRequests: 3,
    completedTasks: 15,
    upcomingMeetings: 4,
    performanceScore: 4.2,
    yearsOfService: 2.5,
    attendanceThisMonth: 22,
    trainingCompleted: 5,
    trainingInProgress: 2
  }

  const personalInfo = {
    name: 'Rajesh Kumar',
    employeeId: 'EMP001',
    department: 'Sales',
    position: 'Sales Executive',
    manager: 'Priya Sharma',
    email: 'rajesh.kumar@company.com',
    phone: '+91 98765 43210',
    address: '123, Bandra West, Mumbai, Maharashtra 400050',
    joinDate: '2022-01-15',
    salary: 65000
  }

  const pendingRequests = [
    { id: 1, type: 'Leave Request', details: 'Vacation - 5 days', status: 'pending', date: '2024-01-15' },
    { id: 2, type: 'Expense Claim', details: 'Travel Expenses - $500', status: 'pending', date: '2024-01-14' },
    { id: 3, type: 'Training Request', details: 'Sales Training Course', status: 'pending', date: '2024-01-13' }
  ]

  const assignedTrainings = [
    { id: 1, title: 'Sales Fundamentals', progress: 75, status: 'in-progress', dueDate: '2024-01-30', category: 'Sales' },
    { id: 2, title: 'Customer Service Excellence', progress: 100, status: 'completed', completedDate: '2024-01-10', category: 'Customer Service' },
    { id: 3, title: 'Product Knowledge Training', progress: 0, status: 'not-started', dueDate: '2024-02-15', category: 'Product' },
    { id: 4, title: 'Communication Skills', progress: 45, status: 'in-progress', dueDate: '2024-02-01', category: 'Soft Skills' }
  ]

  const performanceMetrics = {
    overall: 4.2,
    goals: [
      { id: 1, title: 'Sales Target', target: 100, achieved: 85, progress: 85 },
      { id: 2, title: 'Customer Satisfaction', target: 4.5, achieved: 4.3, progress: 95 },
      { id: 3, title: 'Training Completion', target: 100, achieved: 75, progress: 75 }
    ],
    reviews: [
      { id: 1, reviewer: 'Priya Sharma', rating: 4.5, date: '2024-01-01', comments: 'Excellent performance' },
      { id: 2, reviewer: 'Manager', rating: 4.0, date: '2023-12-01', comments: 'Good progress' }
    ]
  }

  const recentActivities = [
    { id: 1, activity: 'Leave Approved', details: 'Sick Leave - 2 days', type: 'leave', date: '2024-01-15' },
    { id: 2, activity: 'Training Completed', details: 'Customer Service Training', type: 'training', date: '2024-01-14' },
    { id: 3, activity: 'Performance Review', details: 'Q4 2023 Review Completed', type: 'performance', date: '2024-01-13' },
    { id: 4, activity: 'Expense Processed', details: 'Office Supplies - $50', type: 'expense', date: '2024-01-12' }
  ]

  const upcomingEvents = [
    { id: 1, event: 'Team Meeting', date: '2024-01-20', time: '10:00 AM', type: 'meeting' },
    { id: 2, event: 'Performance Review', date: '2024-01-25', time: '2:00 PM', type: 'review' },
    { id: 3, event: 'Training Session', date: '2024-01-30', time: '9:00 AM', type: 'training' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="mr-2 lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Employee Dashboard</h1>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button variant="ghost" size="sm" onClick={() => {}} className="relative">
                <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {employeeStats.pendingRequests}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-slate-500 to-slate-600 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block fixed lg:static inset-y-0 left-0 z-40 lg:z-auto w-64 bg-white shadow-sm h-screen lg:h-auto overflow-y-auto`}>
          <nav className="p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('overview')}>
              <Home className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('attendance')}>
              <Clock className="h-4 w-4 mr-2" />
              Attendance
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('leaves')}>
              <Calendar className="h-4 w-4 mr-2" />
              Leaves
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('training')}>
              <BookOpen className="h-4 w-4 mr-2" />
              Training
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('performance')}>
              <Target className="h-4 w-4 mr-2" />
              Performance
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('expenses')}>
              <DollarSign className="h-4 w-4 mr-2" />
              Expenses
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('payroll')}>
              <CreditCard className="h-4 w-4 mr-2" />
              Payroll
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('profile')}>
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('power-features')}>
              <Crown className="h-4 w-4 mr-2" />
              Power Features
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('settings')}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-3 sm:p-4 lg:p-6 w-full lg:w-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
            <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-1 sm:gap-2 h-auto p-1 overflow-x-auto">
              <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
              <TabsTrigger value="attendance" className="text-xs sm:text-sm">Attendance</TabsTrigger>
              <TabsTrigger value="leaves" className="text-xs sm:text-sm">Leaves</TabsTrigger>
              <TabsTrigger value="training" className="text-xs sm:text-sm">Training</TabsTrigger>
              <TabsTrigger value="performance" className="text-xs sm:text-sm">Performance</TabsTrigger>
              <TabsTrigger value="expenses" className="text-xs sm:text-sm">Expenses</TabsTrigger>
              <TabsTrigger value="payroll" className="text-xs sm:text-sm">Payroll</TabsTrigger>
              <TabsTrigger value="profile" className="text-xs sm:text-sm">Profile</TabsTrigger>
              <TabsTrigger value="power-features" className="text-xs sm:text-sm">Power</TabsTrigger>
              <TabsTrigger value="settings" className="text-xs sm:text-sm">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4 sm:space-y-6">
              {/* Welcome Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Welcome back, {personalInfo.name}!</CardTitle>
                  <CardDescription>Here's your personal dashboard overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <div className="h-16 w-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{personalInfo.position}</h3>
                      <p className="text-gray-600 text-sm sm:text-base">{personalInfo.department} • {personalInfo.employeeId}</p>
                      <p className="text-sm text-gray-500">Manager: {personalInfo.manager}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Remaining Leaves</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.remainingLeaves}</div>
                    <p className="text-xs text-muted-foreground">
                      out of {employeeStats.totalLeaves} total
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Performance Score</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.performanceScore}/5</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.2</span> from last review
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.attendanceThisMonth}</div>
                    <p className="text-xs text-muted-foreground">
                      days this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Training</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{employeeStats.trainingCompleted}</div>
                    <p className="text-xs text-muted-foreground">
                      {employeeStats.trainingInProgress} in progress
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common self-service tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto space-y-2" onClick={() => setActiveTab('attendance')}>
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-xs sm:text-sm">Mark Attendance</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto space-y-2" onClick={() => setActiveTab('leaves')}>
                      <Plus className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-xs sm:text-sm">Request Leave</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto space-y-2" onClick={() => setActiveTab('training')}>
                      <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-xs sm:text-sm">View Training</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto space-y-2" onClick={() => setActiveTab('payroll')}>
                      <FileText className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-xs sm:text-sm">View Payslip</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Requests */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Requests</CardTitle>
                  <CardDescription>Your pending requests and approvals</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    {pendingRequests.map((request) => (
                      <div key={request.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 border rounded-lg gap-3 sm:gap-0">
                        <div className="flex items-center space-x-3 sm:space-x-4 flex-1">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm sm:text-base">{request.type}</p>
                            <p className="text-xs sm:text-sm text-gray-600">{request.details}</p>
                            <p className="text-xs text-gray-500">Submitted: {request.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 w-full sm:w-auto">
                          <Badge variant="secondary" className="text-xs">
                            {request.status}
                          </Badge>
                          <Button size="sm" className="text-xs">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Your recent activities and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 border rounded-lg gap-3 sm:gap-0">
                        <div className="flex items-center space-x-3 sm:space-x-4 flex-1">
                          <div className={`p-2 rounded-lg ${activity.type === 'leave' ? 'bg-green-100' : activity.type === 'expense' ? 'bg-blue-100' : activity.type === 'performance' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                            {activity.type === 'leave' ? (
                              <Calendar className="h-4 w-4 text-green-600" />
                            ) : activity.type === 'expense' ? (
                              <DollarSign className="h-4 w-4 text-blue-600" />
                            ) : activity.type === 'performance' ? (
                              <Target className="h-4 w-4 text-purple-600" />
                            ) : (
                              <Award className="h-4 w-4 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm sm:text-base">{activity.activity}</p>
                            <p className="text-xs sm:text-sm text-gray-600">{activity.details}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {activity.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Attendance Tab */}
            <TabsContent value="attendance" className="space-y-4 sm:space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Mark Attendance
                  </CardTitle>
                  <CardDescription>Mark your attendance with automatic location tracking</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Current Status */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-6 rounded-lg border border-blue-200">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Current Status</h3>
                        <div className="flex items-center space-x-4">
                          {attendanceStatus === 'checked-in' ? (
                            <>
                              <Badge className="bg-green-500 text-white">Checked In</Badge>
                              <span className="text-sm text-gray-600">at {checkInTime}</span>
                            </>
                          ) : attendanceStatus === 'checked-out' ? (
                            <>
                              <Badge className="bg-red-500 text-white">Checked Out</Badge>
                              <span className="text-sm text-gray-600">at {checkOutTime}</span>
                            </>
                          ) : (
                            <Badge className="bg-gray-500 text-white">Not Checked In</Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Current Time</p>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900">
                          {new Date().toLocaleTimeString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date().toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Location Status */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base sm:text-lg flex items-center">
                        <LocationIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                        Location Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isLoadingLocation ? (
                        <div className="flex items-center space-x-2 text-blue-600">
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span className="text-sm">Fetching location...</span>
                        </div>
                      ) : locationError ? (
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="flex items-center space-x-2 text-yellow-800 mb-2 sm:mb-0">
                            <AlertCircle className="h-4 w-4" />
                            <span className="text-sm">{locationError}</span>
                          </div>
                          <Button size="sm" onClick={getCurrentLocation} variant="outline">
                            <RefreshCw className="h-3 w-3 mr-1" />
                            Retry
                          </Button>
                        </div>
                      ) : currentLocation ? (
                        <div className="space-y-4">
                          <div className="flex items-center space-x-2 text-green-600">
                            <CheckCircle className="h-4 w-4" />
                            <span className="text-sm font-medium">Location verified successfully</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-xs text-gray-600 mb-1">Latitude</p>
                              <p className="font-semibold text-gray-900">{currentLocation.lat.toFixed(6)}</p>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-xs text-gray-600 mb-1">Longitude</p>
                              <p className="font-semibold text-gray-900">{currentLocation.lng.toFixed(6)}</p>
                            </div>
                          </div>
                          <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                            <p className="text-xs sm:text-sm text-green-800">
                              ✓ You are within the allowed radius of your workplace
                            </p>
                          </div>
                          <Button variant="outline" size="sm" onClick={getCurrentLocation} className="w-full sm:w-auto">
                            <RefreshCw className="h-3 w-3 mr-1" />
                            Refresh Location
                          </Button>
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>

                  {/* Selfie Capture Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base sm:text-lg flex items-center">
                        <Camera className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                        Selfie Verification
                      </CardTitle>
                      <CardDescription>Capture your selfie for attendance verification</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {capturedSelfie ? (
                        <div className="space-y-4">
                          <div className="flex items-center space-x-2 text-green-600">
                            <CheckCircle className="h-4 w-4" />
                            <span className="text-sm font-medium">Selfie captured successfully</span>
                          </div>
                          <div className="relative mx-auto w-48 h-48 sm:w-64 sm:h-64 rounded-lg overflow-hidden border-2 border-green-500 bg-gray-100">
                            <img 
                              src={capturedSelfie} 
                              alt="Captured selfie" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <Button 
                              variant="outline" 
                              onClick={retakeSelfie}
                              className="flex-1"
                            >
                              <Camera className="h-4 w-4 mr-2" />
                              Retake Selfie
                            </Button>
                            {currentLocation && capturedSelfie && !autoCheckInReady && (
                              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg flex-1">
                                <p className="text-xs sm:text-sm text-blue-800 text-center">
                                  ✓ Location & Selfie ready! Auto check-in will start shortly...
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : isCapturingSelfie || cameraStream ? (
                        <div className="space-y-4">
                          <div className="flex items-center justify-center space-x-2 text-blue-600">
                            <RefreshCw className="h-4 w-4 animate-spin" />
                            <span className="text-sm">Camera active - Say Cheese! 📸</span>
                          </div>
                          <div className="relative mx-auto w-48 h-48 sm:w-64 sm:h-64 rounded-lg overflow-hidden border-2 border-blue-500 bg-gray-100">
                            <video
                              ref={videoRef}
                              id="selfie-video"
                              autoPlay
                              playsInline
                              muted
                              className="w-full h-full object-cover"
                              style={{ transform: 'scaleX(-1)' }} // Mirror effect
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Button
                                onClick={async () => {
                                  const videoElement = videoRef.current || document.getElementById('selfie-video') as HTMLVideoElement
                                  if (videoElement && (videoElement.readyState >= 2 || videoElement.videoWidth > 0)) {
                                    const canvas = document.createElement('canvas')
                                    canvas.width = videoElement.videoWidth || 640
                                    canvas.height = videoElement.videoHeight || 480
                                    const ctx = canvas.getContext('2d')
                                    if (ctx) {
                                      // Flip horizontally for selfie (mirror effect)
                                      ctx.translate(canvas.width, 0)
                                      ctx.scale(-1, 1)
                                      ctx.drawImage(videoElement, 0, 0)
                                      const imageDataUrl = canvas.toDataURL('image/jpeg', 0.8)
                                      setCapturedSelfie(imageDataUrl)
                                      
                                      // Stop camera stream
                                      if (cameraStream) {
                                        cameraStream.getTracks().forEach(track => track.stop())
                                        setCameraStream(null)
                                        videoElement.srcObject = null
                                      }
                                      
                                      setIsCapturingSelfie(false)
                                      
                                      // Check if auto check-in should be triggered
                                      if (currentLocation && imageDataUrl) {
                                        setAutoCheckInReady(true)
                                      }
                                    }
                                  } else {
                                    alert('Camera is not ready yet. Please wait a moment.')
                                  }
                                }}
                                size="lg"
                                className="bg-white text-blue-600 hover:bg-blue-50 border-2 border-blue-500"
                              >
                                <Camera className="h-5 w-5 mr-2" />
                                Capture Now
                              </Button>
                            </div>
                          </div>
                          <p className="text-xs text-center text-gray-600">
                            Position yourself and click "Capture Now" button
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="text-center">
                            <div className="mx-auto w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                              <Camera className="h-12 w-12 sm:h-16 sm:w-16 text-gray-400" />
                            </div>
                            <p className="text-sm text-gray-600 mb-4">
                              Capture your selfie for attendance verification
                            </p>
                            <Button onClick={captureSelfie} className="w-full sm:w-auto">
                              <Camera className="h-4 w-4 mr-2" />
                              Capture Selfie
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Auto Check-In Status */}
                  {autoCheckInReady && currentLocation && capturedSelfie && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-300 p-4 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
                        <div className="flex-1">
                          <p className="font-semibold text-green-900">Auto Check-In In Progress...</p>
                          <p className="text-sm text-green-700 mt-1">
                            Location ✓ | Selfie ✓ | Processing check-in...
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Attendance Actions */}
                  {!currentLocation && locationError && (
                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-yellow-900">Location Not Available</p>
                          <p className="text-xs text-yellow-800 mt-1">
                            You can still mark attendance, but your location will not be recorded. 
                            For better accuracy, please enable location permissions and try again.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button
                      size="lg"
                      className="w-full h-auto py-6 sm:py-8 text-base sm:text-lg"
                      onClick={handleCheckIn}
                      disabled={attendanceStatus === 'checked-in' || isLoadingLocation}
                    >
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6 mr-2" />
                      Check In
                      {!currentLocation && !isLoadingLocation && (
                        <span className="ml-2 text-xs opacity-75">(No Location)</span>
                      )}
                    </Button>
                    <Button
                      size="lg"
                      variant="destructive"
                      className="w-full h-auto py-6 sm:py-8 text-base sm:text-lg"
                      onClick={handleCheckOut}
                      disabled={attendanceStatus !== 'checked-in' || isLoadingLocation}
                    >
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6 mr-2" />
                      Check Out
                      {!currentLocation && !isLoadingLocation && (
                        <span className="ml-2 text-xs opacity-75">(No Location)</span>
                      )}
                    </Button>
                  </div>

                  {/* Attendance History */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base sm:text-lg">Today's Attendance History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {attendanceStatus ? (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className={`w-3 h-3 rounded-full ${attendanceStatus === 'checked-in' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                              <span className="font-medium text-sm sm:text-base">
                                {attendanceStatus === 'checked-in' ? 'Check In' : 'Check Out'}
                              </span>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-sm sm:text-base">
                                {attendanceStatus === 'checked-in' ? checkInTime : checkOutTime}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <p className="text-center text-gray-500 text-sm py-4">No attendance records for today</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Leaves Tab */}
            <TabsContent value="leaves" className="space-y-4 sm:space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg sm:text-xl">Leave Management</CardTitle>
                      <CardDescription>Request and track your leaves with location-based approval</CardDescription>
                    </div>
                    <Button onClick={() => window.location.href = '/leaves/apply'}>
                      <Plus className="h-4 w-4 mr-2" />
                      Apply for Leave
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Leave Balance */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-2xl font-bold text-blue-600">{employeeStats.remainingLeaves}</div>
                        <p className="text-sm text-gray-600 mt-1">Remaining Leaves</p>
                        <p className="text-xs text-gray-500 mt-1">Out of {employeeStats.totalLeaves} total</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-2xl font-bold text-orange-600">{employeeStats.usedLeaves}</div>
                        <p className="text-sm text-gray-600 mt-1">Used Leaves</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-2xl font-bold text-red-600">{pendingRequests.filter(r => r.type === 'Leave Request').length}</div>
                        <p className="text-sm text-gray-600 mt-1">Pending Requests</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Leave Request Form Preview */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base sm:text-lg">Quick Apply Leave</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                          <div className="flex items-start space-x-3">
                            <LocationIcon className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div className="flex-1">
                              <h4 className="font-semibold text-blue-900 mb-1">Location-based Leave Approval</h4>
                              <p className="text-sm text-blue-800">
                                When you apply for leave, your current location will be automatically captured for verification and approval workflow.
                              </p>
                            </div>
                          </div>
                        </div>
                        <Button className="w-full sm:w-auto" onClick={() => window.location.href = '/leaves/apply'}>
                          <Plus className="h-4 w-4 mr-2" />
                          Apply for Leave
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Leave History */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base sm:text-lg">Leave History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {pendingRequests.filter(r => r.type === 'Leave Request').map((request) => (
                          <div key={request.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg gap-3 sm:gap-0">
                            <div className="flex-1">
                              <p className="font-medium text-sm sm:text-base">{request.details}</p>
                              <p className="text-xs sm:text-sm text-gray-600 mt-1">Submitted: {request.date}</p>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {request.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Training Tab */}
            <TabsContent value="training" className="space-y-4 sm:space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl flex items-center">
                    <BookOpen className="h-5 w-5 mr-2" />
                    My Training
                  </CardTitle>
                  <CardDescription>Training assigned by HR that you can access and complete</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Training Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-2xl font-bold text-green-600">{employeeStats.trainingCompleted}</div>
                        <p className="text-sm text-gray-600 mt-1">Completed</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-2xl font-bold text-blue-600">{employeeStats.trainingInProgress}</div>
                        <p className="text-sm text-gray-600 mt-1">In Progress</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-2xl font-bold text-gray-600">
                          {assignedTrainings.filter(t => t.status === 'not-started').length}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Not Started</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Training List */}
                  <div className="space-y-4">
                    {assignedTrainings.map((training) => (
                      <Card key={training.id}>
                        <CardContent className="pt-6">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <BookOpen className="h-5 w-5 text-blue-600" />
                                <h3 className="font-semibold text-base sm:text-lg">{training.title}</h3>
                              </div>
                              <div className="flex flex-wrap items-center gap-2 mb-3">
                                <Badge variant="outline" className="text-xs">{training.category}</Badge>
                                {training.status === 'completed' && (
                                  <Badge className="bg-green-500 text-white text-xs">Completed</Badge>
                                )}
                                {training.status === 'in-progress' && (
                                  <Badge className="bg-blue-500 text-white text-xs">In Progress</Badge>
                                )}
                                {training.status === 'not-started' && (
                                  <Badge className="bg-gray-500 text-white text-xs">Not Started</Badge>
                                )}
                              </div>
                              {training.status === 'in-progress' && (
                                <div className="mt-3">
                                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                                    <span className="text-gray-600">Progress</span>
                                    <span className="font-semibold">{training.progress}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-blue-600 h-2 rounded-full transition-all"
                                      style={{ width: `${training.progress}%` }}
                                    />
                                  </div>
                                </div>
                              )}
                              {training.dueDate && (
                                <p className="text-xs text-gray-500 mt-2">
                                  Due: {new Date(training.dueDate).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                              {training.status === 'not-started' && (
                                <Button size="sm" className="w-full sm:w-auto">
                                  <PlayCircle className="h-4 w-4 mr-1" />
                                  Start
                                </Button>
                              )}
                              {training.status === 'in-progress' && (
                                <Button size="sm" className="w-full sm:w-auto">
                                  <PlayCircle className="h-4 w-4 mr-1" />
                                  Continue
                                </Button>
                              )}
                              {training.status === 'completed' && (
                                <Button size="sm" variant="outline" className="w-full sm:w-auto">
                                  <Eye className="h-4 w-4 mr-1" />
                                  Review
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-4 sm:space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Dashboard
                  </CardTitle>
                  <CardDescription>View your performance metrics and goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Overall Performance Score */}
                  <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                    <CardContent className="pt-6">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-2">Overall Performance Score</p>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-4xl font-bold text-blue-600">{performanceMetrics.overall}</span>
                            <span className="text-gray-500">/ 5.0</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-6 w-6 ${i < Math.floor(performanceMetrics.overall) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Goals Progress */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Goals Progress</h3>
                    <div className="space-y-4">
                      {performanceMetrics.goals.map((goal) => (
                        <Card key={goal.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-sm sm:text-base">{goal.title}</h4>
                              <span className="text-sm font-semibold text-gray-600">
                                {goal.achieved} / {goal.target}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                              <div 
                                className="bg-blue-600 h-3 rounded-full transition-all"
                                style={{ width: `${goal.progress}%` }}
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">{goal.progress}% complete</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Recent Reviews */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Recent Performance Reviews</h3>
                    <div className="space-y-4">
                      {performanceMetrics.reviews.map((review) => (
                        <Card key={review.id}>
                          <CardContent className="pt-6">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-semibold text-sm sm:text-base">{review.reviewer}</h4>
                                  <div className="flex items-center space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                      <Star 
                                        key={i} 
                                        className={`h-4 w-4 ${i < Math.floor(review.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm font-semibold text-gray-600">{review.rating}</span>
                                </div>
                                <p className="text-sm text-gray-600">{review.comments}</p>
                                <p className="text-xs text-gray-500 mt-2">{review.date}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Power Features Tab */}
            <TabsContent value="power-features" className="space-y-4 sm:space-y-6">
              <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl flex items-center">
                    <Crown className="h-5 w-5 mr-2 text-purple-600" />
                    Power Features
                  </CardTitle>
                  <CardDescription>Advanced features available based on your permissions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border border-purple-200">
                    <p className="text-sm text-gray-600 mb-4">
                      These features are unlocked based on permissions granted by higher authority. Contact your administrator to request access to additional features.
                    </p>
                  </div>

                  {/* Permission-based Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Reports */}
                    {hasPermission('reports', 'view_reports') && (
                      <Card className="border-green-300 bg-green-50">
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-3 mb-3">
                            <BarChart3 className="h-6 w-6 text-green-600" />
                            <h3 className="font-semibold">Advanced Reports</h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">Access detailed analytics and reports</p>
                          <Button size="sm" className="w-full">
                            <Eye className="h-4 w-4 mr-1" />
                            View Reports
                          </Button>
                        </CardContent>
                      </Card>
                    )}

                    {/* Team Management */}
                    {hasPermission('team', 'manage_team') && (
                      <Card className="border-blue-300 bg-blue-50">
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-3 mb-3">
                            <Users className="h-6 w-6 text-blue-600" />
                            <h3 className="font-semibold">Team Management</h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">Manage your team members</p>
                          <Button size="sm" className="w-full">
                            <Users className="h-4 w-4 mr-1" />
                            Manage Team
                          </Button>
                        </CardContent>
                      </Card>
                    )}

                    {/* Budget Management */}
                    {hasPermission('budget', 'manage_budget') && (
                      <Card className="border-yellow-300 bg-yellow-50">
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-3 mb-3">
                            <DollarSign className="h-6 w-6 text-yellow-600" />
                            <h3 className="font-semibold">Budget Management</h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">View and manage budgets</p>
                          <Button size="sm" className="w-full">
                            <DollarSign className="h-4 w-4 mr-1" />
                            View Budget
                          </Button>
                        </CardContent>
                      </Card>
                    )}

                    {/* Advanced Analytics */}
                    {hasPermission('analytics', 'view_analytics') && (
                      <Card className="border-purple-300 bg-purple-50">
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-3 mb-3">
                            <TrendingUp className="h-6 w-6 text-purple-600" />
                            <h3 className="font-semibold">Advanced Analytics</h3>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">Deep insights and analytics</p>
                          <Button size="sm" className="w-full">
                            <TrendingUp className="h-4 w-4 mr-1" />
                            View Analytics
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  {/* Locked Features */}
                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-gray-600 mb-3">Request Access</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {!hasPermission('reports', 'view_reports') && (
                        <Card className="opacity-60 border-gray-300">
                          <CardContent className="pt-6">
                            <div className="flex items-center space-x-3 mb-3">
                              <Shield className="h-6 w-6 text-gray-400" />
                              <h3 className="font-semibold text-gray-500">Advanced Reports</h3>
                            </div>
                            <p className="text-sm text-gray-500 mb-3">Request permission to unlock</p>
                            <Button size="sm" variant="outline" className="w-full" disabled>
                              <Shield className="h-4 w-4 mr-1" />
                              Locked
                            </Button>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs remain similar, keeping existing structure */}
            <TabsContent value="expenses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Expense Management</CardTitle>
                  <CardDescription>Submit and track your expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Expense management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payroll" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payroll Information</CardTitle>
                  <CardDescription>View your salary and payslips</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Payroll interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Your personal and contact details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                        <p className="text-lg">{personalInfo.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Employee ID</label>
                        <p className="text-lg">{personalInfo.employeeId}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Department</label>
                        <p className="text-lg">{personalInfo.department}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Position</label>
                        <p className="text-lg">{personalInfo.position}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <p className="text-lg">{personalInfo.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Phone</label>
                        <p className="text-lg">{personalInfo.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Address</label>
                        <p className="text-lg">{personalInfo.address}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Join Date</label>
                        <p className="text-lg">{personalInfo.joinDate}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button onClick={() => {}}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Account settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
