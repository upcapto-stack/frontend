'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import { getErrorMessage } from '@/lib/api-utils'
import { apiUtils, toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { toDeptValue } from '@/lib/dept-utils'
import { 
  Clock, 
  ChevronRight,
  Edit,
  Trash2,
  LogIn,
  LogOut,
  MapPin,
  Calendar,
  User,
  Timer,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building2,
  Award,
  Camera,
  Image as ImageIcon
} from 'lucide-react'

export default function AttendanceDetailPage() {
  const router = useRouter()
  const params = useParams()
  const attendanceId = params?.id
  const [isLoading, setIsLoading] = useState(true)
  const [notification, setNotification] = useState({ type: '', message: '' })
  const [attendance, setAttendance] = useState<Record<string, any> | null>(null)

  // Map backend record (employeeId, checkIn: { time, location }, checkOut, etc.) to display shape
  const mapRecordToDisplay = (record: any): Record<string, any> => {
    if (!record || typeof record !== 'object') return {}
    const checkInRaw = record.checkIn ?? record.check_in
    const checkOutRaw = record.checkOut ?? record.check_out
    const dateRaw = record.date
    const dateStr = dateRaw ? (typeof dateRaw === 'string' ? dateRaw.slice(0, 10) : String(dateRaw)) : ''
    const locationStr =
      record.location?.address ??
      record.checkIn?.location?.address ??
      ((typeof record.location === 'string' ? record.location : '') || '')
    return {
      id: record.id ?? record._id,
      employeeId: record.employeeId ?? record.employee_id,
      employee: record.employeeName ?? record.employee?.name ?? record.employeeId ?? record.employee_id ?? '—',
      department: record.department ?? record.employee?.department ?? '—',
      checkIn: checkInRaw ?? null,
      checkOut: checkOutRaw ?? null,
      totalHours: record.totalHours ?? record.total_hours ?? 0,
      status: record.status ?? 'present',
      location: locationStr || record.location,
      overtime: record.overtime ?? 0,
      rating: record.rating ?? null,
      date: dateStr,
      notes: record.notes ?? record.remarks ?? '',
      breakStart: record.breakStart ?? null,
      breakEnd: record.breakEnd ?? null,
      breakDuration: record.breakDuration ?? null,
      checkInPhoto: record.checkIn?.selfie ?? record.check_in?.selfie ?? null,
      checkOutPhoto: record.checkOut?.selfie ?? record.check_out?.selfie ?? null,
      checkInLocation: record.checkIn?.location ?? record.check_in?.location ?? null,
      checkOutLocation: record.checkOut?.location ?? record.check_out?.location ?? null,
    }
  }

  const fetchAttendanceData = async () => {
    if (!attendanceId) return
    try {
      setIsLoading(true)
      setNotification({ type: '', message: '' })
      const response = await apiUtils.get<any>(`/api/attendance/${attendanceId}`)
      const raw = (response as any)?.data ?? response
      const record = raw?.data ?? raw
      if (record && (record.id || record._id)) {
        setAttendance(mapRecordToDisplay(record))
      } else {
        setAttendance(null)
        setNotification({ type: 'error', message: 'Record not found' })
      }
    } catch (error) {
      console.error('Error fetching attendance:', error)
      setAttendance(null)
      setNotification({ type: 'error', message: getErrorMessage(error) || 'Failed to load attendance record' })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAttendanceData()
  }, [attendanceId])

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'present': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'late': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'absent': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'half-day': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this attendance record?')) return
    try {
      await apiUtils.delete(`/api/attendance/${attendanceId}`)
      setNotification({ type: 'success', message: 'Attendance record deleted successfully' })
      setTimeout(() => router.push('/attendance'), 1500)
    } catch (error) {
      console.error('Error deleting attendance:', error)
      setNotification({ type: 'error', message: getErrorMessage(error) || 'Failed to delete attendance record' })
    }
  }

  // Auto-hide notifications
  const hideNotification = () => {
    setNotification({ type: '', message: '' })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading attendance details...</p>
        </div>
      </div>
    )
  }

  if (!attendance) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Record not found</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">This attendance record may have been removed or the ID is invalid.</p>
          <Link
            href="/attendance"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            <span>Back to Attendance</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Notification */}
      {notification.message && (
        <div className="fixed top-4 right-4 z-50">
          <div className={`flex items-center space-x-2 px-4 py-3 rounded-lg shadow-lg ${
            notification.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
            notification.type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' :
            notification.type === 'info' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
            'bg-gray-100 text-gray-800 border border-gray-200'
          }`}>
            {notification.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {notification.type === 'error' && <XCircle className="w-5 h-5" />}
            {notification.type === 'info' && <AlertCircle className="w-5 h-5" />}
            <span className="text-sm font-medium">{notification.message}</span>
            <button onClick={hideNotification} className="ml-2 text-gray-500 hover:text-gray-700">
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/attendance" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Attendance</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Attendance Details</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">View attendance information</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link
                href={`/attendance/${attendanceId}/edit`}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit Attendance
              </Link>
              <button
                onClick={handleDelete}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Attendance Overview Card */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {(attendance.employee || '—').toString().split(' ').filter(Boolean).map((n: string) => n[0]).join('').slice(0, 2) || '—'}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{attendance.employee}</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">{toDeptValue(attendance.department)}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-500">{attendance.date}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(attendance.status)}`}>
                      {attendance.status.toUpperCase()}
                    </span>
                    {attendance.rating != null && attendance.rating !== '' && (
                    <div className="flex items-center space-x-1 mt-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{attendance.rating}</span>
                      <Award className="w-4 h-4 text-yellow-500" />
                    </div>
                  )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Attendance Information Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Time Information */}
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Time Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <LogIn className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Check In</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{toDisplayTime(attendance.checkIn) || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <LogOut className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Check Out</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{toDisplayTime(attendance.checkOut) || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Timer className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Total Hours</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{attendance.totalHours}h</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Overtime</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{attendance.overtime}h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location & Additional Info */}
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Location & Details</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{toDisplayLocation(attendance.location) || (typeof attendance.location === 'string' ? attendance.location : '') || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Building2 className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Department</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{toDeptValue(attendance.department)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Date</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{attendance.date}</p>
                  </div>
                </div>
                {attendance.notes && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Notes</p>
                    <p className="text-sm text-slate-900 dark:text-white">{attendance.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Photo Verification */}
          {(attendance.checkInPhoto || attendance.checkOutPhoto) && (
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Camera className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Photo Verification</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Check In Photo */}
                {attendance.checkInPhoto && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-green-600 mb-2">
                      <LogIn className="w-4 h-4" />
                      <p className="text-sm font-medium">Check In Photo</p>
                    </div>
                    <div className="relative rounded-lg overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                      <img 
                        src={attendance.checkInPhoto} 
                        alt="Check In Photo" 
                        className="w-full h-auto object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                        <p className="text-xs text-white font-medium">{toDisplayTime(attendance.checkIn) || '-'}</p>
                        {attendance.checkInLocation && (
                          <div className="flex items-center space-x-1 text-xs text-white/80 mt-1">
                            <MapPin className="w-3 h-3" />
                            <span>Lat: {attendance.checkInLocation.latitude?.toFixed(4)}, Lng: {attendance.checkInLocation.longitude?.toFixed(4)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Check Out Photo */}
                {attendance.checkOutPhoto && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-red-600 mb-2">
                      <LogOut className="w-4 h-4" />
                      <p className="text-sm font-medium">Check Out Photo</p>
                    </div>
                    <div className="relative rounded-lg overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                      <img 
                        src={attendance.checkOutPhoto} 
                        alt="Check Out Photo" 
                        className="w-full h-auto object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                        <p className="text-xs text-white font-medium">{toDisplayTime(attendance.checkOut) || '-'}</p>
                        {attendance.checkOutLocation && (
                          <div className="flex items-center space-x-1 text-xs text-white/80 mt-1">
                            <MapPin className="w-3 h-3" />
                            <span>Lat: {attendance.checkOutLocation.latitude?.toFixed(4)}, Lng: {attendance.checkOutLocation.longitude?.toFixed(4)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Placeholder if no photos */}
                {!attendance.checkInPhoto && !attendance.checkOutPhoto && (
                  <div className="col-span-2 text-center py-8 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg">
                    <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-500 dark:text-slate-400">No photos available for this attendance record</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Break Information */}
          {attendance.breakStart && attendance.breakEnd && (
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Break Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <LogOut className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">Break Start</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{attendance.breakStart}</p>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <LogIn className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">Break End</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{attendance.breakEnd}</p>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                  <Timer className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">Break Duration</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{attendance.breakDuration}h</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
