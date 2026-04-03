'use client'

export const dynamic = 'force-dynamic'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import BackButton from '@/components/BackButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { toDisplayLocation } from '@etelios/shared'
import { 
  Clock, 
  MapPin, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Download,
  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  User,
  Calendar,
  Timer,
  Navigation
} from 'lucide-react'

// Attendance Management Page Component
export default function AttendanceManagementPage() {
  const [attendance, setAttendance] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true)
      try {
        const module = await import('@etelios/shared/lib/api-client')
        const apiClient = module.default ?? module.apiClient
        if (!apiClient?.get) {
          console.error('apiClient not available from @etelios/shared/lib/api-client')
          setAttendance([])
          return
        }
        const response = await apiClient.get('/api/attendance')
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

        if (result.success && result.data) {
          setAttendance(Array.isArray(result.data) ? result.data : [])
        } else {
          setAttendance([])
        }
      } catch (error) {
        console.error('Error loading attendance:', error)
        setAttendance([])
      } finally {
        setLoading(false)
      }
    }

    fetchAttendance()
  }, [])

  const filteredAttendance = attendance.filter(record => {
    const name = typeof record.employeeName === 'string' ? record.employeeName : ''
    const empId = typeof record.employeeId === 'string' ? record.employeeId : ''
    const loc = toDisplayLocation(record.location) || (typeof record.location === 'string' ? record.location : '')
    const term = searchTerm.toLowerCase()
    const matchesSearch = name.toLowerCase().includes(term) || empId.toLowerCase().includes(term) || loc.toLowerCase().includes(term)
    const statusStr = typeof record.status === 'string' ? record.status : ''
    const matchesStatus = filterStatus === 'all' || statusStr === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'PRESENT': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'LATE': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: AlertCircle }
      case 'ABSENT': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      case 'HALF_DAY': return { bg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400', icon: Clock }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: Clock }
    }
  }

  const handleViewAttendance = (record: any) => {
    }

  const handleEditAttendance = (record: any) => {
    }

  const handleApproveAttendance = (record: any) => {
    }

  const handleRejectAttendance = (record: any) => {
    }

  const handleDeleteAttendance = (record: any) => {
    if (confirm('Are you sure you want to delete this attendance record?')) {
      setAttendance(attendance.filter(a => a.id !== record.id))
    }
  }

  const presentCount = attendance.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length
  const lateCount = attendance.filter(a => a.status === 'LATE').length
  const absentCount = attendance.filter(a => a.status === 'ABSENT').length
  const avgHours = attendance.reduce((sum, a) => sum + parseFloat(a.totalHours), 0) / attendance.length

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <BackButton href="/" label="Back to HR Dashboard" />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Attendance Management</h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">Track employee attendance and working hours</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/attendance">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Attendance
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}