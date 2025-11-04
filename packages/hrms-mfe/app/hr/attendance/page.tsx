'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import BackButton from '@/components/BackButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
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
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  // Mock data for demonstration
  const mockAttendance = [
    {
      id: '1',
      employeeName: 'Ramesh Gupta',
      employeeId: 'EMP001',
      date: '2024-01-15',
      checkIn: '09:00 AM',
      checkOut: '06:30 PM',
      totalHours: '9.5',
      overtime: '1.5',
      status: 'PRESENT',
      location: 'Mumbai Central Store',
      gpsLocation: { lat: 19.0760, lng: 72.8777 },
      notes: 'Regular attendance'
    },
    {
      id: '2',
      employeeName: 'Kavita Singh',
      employeeId: 'EMP002',
      date: '2024-01-15',
      checkIn: '09:15 AM',
      checkOut: '06:00 PM',
      totalHours: '8.75',
      overtime: '0.75',
      status: 'PRESENT',
      location: 'Delhi NCR Store',
      gpsLocation: { lat: 28.6139, lng: 77.2090 },
      notes: 'On time'
    },
    {
      id: '3',
      employeeName: 'Suresh Kumar',
      employeeId: 'EMP003',
      date: '2024-01-15',
      checkIn: '10:30 AM',
      checkOut: '06:00 PM',
      totalHours: '7.5',
      overtime: '0',
      status: 'LATE',
      location: 'Bangalore Central Store',
      gpsLocation: { lat: 12.9716, lng: 77.5946 },
      notes: 'Late arrival due to traffic'
    },
    {
      id: '4',
      employeeName: 'Anita Desai',
      employeeId: 'EMP004',
      date: '2024-01-15',
      checkIn: '-',
      checkOut: '-',
      totalHours: '0',
      overtime: '0',
      status: 'ABSENT',
      location: '-',
      gpsLocation: null,
      notes: 'Sick leave'
    },
    {
      id: '5',
      employeeName: 'Amit Patel',
      employeeId: 'EMP005',
      date: '2024-01-15',
      checkIn: '09:00 AM',
      checkOut: '01:00 PM',
      totalHours: '4',
      overtime: '0',
      status: 'HALF_DAY',
      location: 'Chennai Express Store',
      gpsLocation: { lat: 13.0827, lng: 80.2707 },
      notes: 'Half day for personal work'
    }
  ]

  useEffect(() => {
    setAttendance(mockAttendance)
  }, [])

  const filteredAttendance = attendance.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus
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
    console.log('View attendance:', record)
  }

  const handleEditAttendance = (record: any) => {
    console.log('Edit attendance:', record)
  }

  const handleApproveAttendance = (record: any) => {
    console.log('Approve attendance:', record)
  }

  const handleRejectAttendance = (record: any) => {
    console.log('Reject attendance:', record)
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