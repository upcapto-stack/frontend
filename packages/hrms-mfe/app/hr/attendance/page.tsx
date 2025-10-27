'use client'

import React, { useState, useEffect } from 'react'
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Attendance Management</h1>
            <p className="text-gray-200 mt-1">Track employee attendance and working hours</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Attendance
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Present Today</p>
                  <p className="text-2xl font-bold text-white">{presentCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Late Arrivals</p>
                  <p className="text-2xl font-bold text-white">{lateCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Absent Today</p>
                  <p className="text-2xl font-bold text-white">{absentCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Timer className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Avg Hours</p>
                  <p className="text-2xl font-bold text-white">{avgHours.toFixed(1)}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Date Filter and Search */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search by employee name, ID, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder-gray-400"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                >
                  <option value="all">All Status</option>
                  <option value="PRESENT">Present</option>
                  <option value="LATE">Late</option>
                  <option value="ABSENT">Absent</option>
                  <option value="HALF_DAY">Half Day</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Data Grid */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAttendance.map((record) => {
                const StatusIcon = getStatusBadge(record.status).icon
                return (
                  <div key={record.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{record.employeeName}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-300">
                            <div className="flex items-center space-x-1">
                              <span>ID: {record.employeeId}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{record.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>{record.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Check In</p>
                          <p className="font-semibold text-green-400">{record.checkIn}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Check Out</p>
                          <p className="font-semibold text-red-400">{record.checkOut}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Total Hours</p>
                          <p className="font-semibold text-blue-400">{record.totalHours}h</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Overtime</p>
                          <p className="font-semibold text-orange-400">{record.overtime}h</p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(record.status).bg}`}>
                            <StatusIcon className="h-3 w-3" />
                            <span>{record.status}</span>
                          </span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewAttendance(record)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditAttendance(record)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          {record.status === 'LATE' && (
                            <>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleApproveAttendance(record)}
                                className="text-green-400"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleRejectAttendance(record)}
                                className="text-red-400"
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteAttendance(record)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

