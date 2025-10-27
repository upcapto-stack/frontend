'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, CheckCircle, XCircle, Clock, AlertTriangle, UserCheck, UserX, Eye, Edit, Download, Mail, Filter, Search } from 'lucide-react'

export default function LeaveApprovalsPage() {
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedLeaveType, setSelectedLeaveType] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [leaveRequests, setLeaveRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [hrComments, setHrComments] = useState('')

  // Fetch leave requests from backend
  useEffect(() => {
    const fetchLeaveRequests = async () => {
      try {
        setLoading(true)
        
        const params = new URLSearchParams()
        if (selectedStatus && selectedStatus !== 'All') params.append('status', selectedStatus)
        if (selectedLeaveType && selectedLeaveType !== 'All') params.append('leaveType', selectedLeaveType)
        if (selectedEmployee && selectedEmployee !== 'All Employees') params.append('employeeId', selectedEmployee)
        if (selectedDate) params.append('dateFrom', selectedDate)

        const result = await safeFetch(`/api/attendance/leave?${params}`)
        
        if (result.success) {
          setLeaveRequests(result.data)
        } else {
          console.log('Leave requests API not available, using mock data:', result.error || result.message)
        }
      } catch (error) {
        console.error('Error fetching leave requests:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaveRequests()
  }, [selectedStatus, selectedLeaveType, selectedEmployee, selectedDate])

  const statuses = ['All', 'Pending', 'Approved', 'Rejected']
  const leaveTypes = ['All', 'Sick Leave', 'Annual Leave', 'Personal Leave', 'Maternity Leave', 'Emergency Leave']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(leaveRequests.map(record => record.id))
      setSelectAll(true)
    }
  }

  const handleApproveRequest = async (requestId: string) => {
    try {
      const response = await fetch('/api/attendance/leave/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          action: 'approve',
          hrComments,
          approvedBy: 'HR Manager'
        })
      })
      
      const result = await safeFetch('/api/attendance/leave/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId, action: 'approve', hrComments })
      })
      
      if (result.success) {
        alert('Leave request approved successfully!')
        setHrComments('')
        // Refresh data
        window.location.reload()
      } else {
        alert(result.error || result.message || 'Error approving leave request')
      }
    } catch (error) {
      console.error('Error approving request:', error)
      alert('Error approving request')
    }
  }

  const handleRejectRequest = async (requestId: string) => {
    try {
      const response = await fetch('/api/attendance/leave/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          action: 'reject',
          hrComments,
          approvedBy: 'HR Manager'
        })
      })
      
      const result = await safeFetch('/api/attendance/leave/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId, action: 'reject', hrComments })
      })
      
      if (result.success) {
        alert('Leave request rejected successfully!')
        setHrComments('')
        // Refresh data
        window.location.reload()
      } else {
        alert(result.error || result.message || 'Error rejecting leave request')
      }
    } catch (error) {
      console.error('Error rejecting request:', error)
      alert('Error rejecting request')
    }
  }

  const handleBulkApprove = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    
    try {
      for (const requestId of selectedRecords) {
        await handleApproveRequest(requestId)
      }
      setSelectedRecords([])
      setSelectAll(false)
    } catch (error) {
      console.error('Error bulk approving:', error)
      alert('Error bulk approving requests')
    }
  }

  const handleBulkReject = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    
    try {
      for (const requestId of selectedRecords) {
        await handleRejectRequest(requestId)
      }
      setSelectedRecords([])
      setSelectAll(false)
    } catch (error) {
      console.error('Error bulk rejecting:', error)
      alert('Error bulk rejecting requests')
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>
      case 'Rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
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
              <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">✅ HR Leave Approval - Complete Control</span>
                <span className="sm:hidden">✅ Leave Approval</span>
              </h1>
            </div>
            <div className="hidden sm:block w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Approve and manage employee leave requests with complete HR control
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Filter Options */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔍 Filter Options
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Filter leave requests by various criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Leave Type</Label>
                  <Select value={selectedLeaveType} onValueChange={setSelectedLeaveType}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {leaveTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((employee) => (
                        <SelectItem key={employee} value={employee}>
                          {employee}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</Label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leave Requests */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Leave Requests with HR Controls
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                {leaveRequests.length} leave requests found
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Bulk Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                    className="w-4 h-4"
                  />
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select All</Label>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button 
                    onClick={handleBulkApprove}
                    className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Bulk Approve
                  </Button>
                  <Button 
                    onClick={handleBulkReject}
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Bulk Reject
                  </Button>
                </div>
              </div>

              {/* Leave Requests Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">
                        <Checkbox
                          checked={selectAll}
                          onCheckedChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Request ID</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Leave Type</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">From Date</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">To Date</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Days</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">HR Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveRequests.map((request) => (
                      <tr key={request.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Checkbox
                            checked={selectedRecords.includes(request.id)}
                            onCheckedChange={() => handleSelectRecord(request.id)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{request.id}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div>
                            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{request.employeeName}</span>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{request.employeeId}</p>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{request.leaveType}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{request.fromDate}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{request.toDate}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{request.totalDays}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          {getStatusBadge(request.status)}
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button
                              onClick={() => handleApproveRequest(request.id)}
                              size="sm"
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button
                              onClick={() => handleRejectRequest(request.id)}
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <XCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button
                              onClick={() => setSelectedRequest(request)}
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                Add HR comments for leave requests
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
        </div>
      </div>
    </AppLayout>
  )
}
