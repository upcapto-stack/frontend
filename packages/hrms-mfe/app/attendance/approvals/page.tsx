'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { fetchHRMSApi, getErrorMessage } from '@/lib/api-utils'
import { apiUtils } from '@etelios/shared'
import { HRMS_ENDPOINTS } from '@/lib/api-config'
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
  const [leaveRequests, setLeaveRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRequest, setSelectedRequest] = useState<any>(null)
  const [hrComments, setHrComments] = useState('')

  useEffect(() => {
    const fetchLeaveRequests = async () => {
      try {
        setLoading(true)
        const params = new URLSearchParams()
        if (selectedStatus && selectedStatus !== 'All') params.append('status', selectedStatus)
        if (selectedLeaveType && selectedLeaveType !== 'All') params.append('leaveType', selectedLeaveType)
        if (selectedEmployee && selectedEmployee !== 'All Employees') params.append('employeeId', selectedEmployee)
        if (selectedDate) params.append('dateFrom', selectedDate)

        const response = (await apiUtils.get('/api/attendance/leave', {
          params: Object.fromEntries(params)
        })) as { data: unknown }
        const result = response.data

        if (result) {
          const requestsData = Array.isArray(result)
            ? result
            : (typeof result === 'object' && result !== null && 'data' in result
                ? (result as { data?: unknown }).data
                : [])
          setLeaveRequests(Array.isArray(requestsData) ? requestsData : [])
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
  const [leaveTypes, setLeaveTypes] = useState<string[]>(['All'])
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
      const response = (await apiUtils.post('/api/attendance/leave/approve', {
        requestId,
        action: 'approve',
        hrComments
      })) as { data?: { success?: boolean; error?: string; message?: string } }
      const result = response.data
      
      if (result && result.success !== false) {
        alert('Leave request approved successfully!')
        setHrComments('')
        setSelectedRequest(null)
        window.location.reload()
      } else {
        alert(result?.error || result?.message || 'Error approving leave request')
      }
    } catch (error) {
      console.error('Error approving request:', error)
      alert('Error approving request')
    }
  }

  const handleRejectRequest = async (requestId: string) => {
    try {
      const response = (await apiUtils.post('/api/attendance/leave/approve', {
        requestId,
        action: 'reject',
        hrComments
      })) as { data: { success?: boolean; error?: string; message?: string } }
      const result = response.data
      
      if (result?.success) {
        alert('Leave request rejected successfully!')
        setHrComments('')
        setSelectedRequest(null)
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

  const filteredRequests = leaveRequests.filter(request => {
    if (!request) return false
    const matchesStatus = !selectedStatus || selectedStatus === 'All' || request.status === selectedStatus
    const matchesLeaveType = !selectedLeaveType || selectedLeaveType === 'All' || request.leaveType === selectedLeaveType
    const matchesEmployee = !selectedEmployee || selectedEmployee === 'All Employees' || request.employeeId === selectedEmployee
    return matchesStatus && matchesLeaveType && matchesEmployee
  })

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-bold">Leave Approvals</h1>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label>Status</Label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map(status => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Leave Type</Label>
                <Select value={selectedLeaveType} onValueChange={setSelectedLeaveType}>
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    {leaveTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Employee</Label>
                <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Employees" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map(emp => (
                      <SelectItem key={emp} value={emp}>{emp}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Date From</Label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {selectedRecords.length > 0 && (
          <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <span className="font-medium">{selectedRecords.length} requests selected</span>
                <div className="flex gap-2">
                  <Button onClick={handleBulkApprove} size="sm" variant="outline">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve All
                  </Button>
                  <Button onClick={handleBulkReject} size="sm" variant="outline">
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject All
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Leave Requests</CardTitle>
              <div className="flex items-center gap-2">
                <Checkbox checked={selectAll} onCheckedChange={handleSelectAll} />
                <Label>Select All</Label>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p>Loading...</p>
                </div>
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No leave requests found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="p-2 text-left"><Checkbox /></th>
                      <th className="p-2 text-left">Employee</th>
                      <th className="p-2 text-left">Leave Type</th>
                      <th className="p-2 text-left">From</th>
                      <th className="p-2 text-left">To</th>
                      <th className="p-2 text-left">Days</th>
                      <th className="p-2 text-left">Status</th>
                      <th className="p-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.map((request) => (
                      <tr key={request.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-2">
                          <Checkbox
                            checked={selectedRecords.includes(request.id)}
                            onCheckedChange={() => handleSelectRecord(request.id)}
                          />
                        </td>
                        <td className="p-2">
                          <div>
                            <div className="font-medium">{request.employeeName || request.employee?.name || 'N/A'}</div>
                            <div className="text-sm text-gray-500">{request.employeeId || 'N/A'}</div>
                          </div>
                        </td>
                        <td className="p-2">{request.leaveType || 'N/A'}</td>
                        <td className="p-2">{request.startDate || 'N/A'}</td>
                        <td className="p-2">{request.endDate || 'N/A'}</td>
                        <td className="p-2">{request.days || 'N/A'}</td>
                        <td className="p-2">{getStatusBadge(request.status || 'Pending')}</td>
                        <td className="p-2">
                          <div className="flex gap-2">
                            {request.status === 'Pending' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedRequest(request)
                                    setHrComments('')
                                  }}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  className="bg-green-600"
                                  onClick={() => handleApproveRequest(request.id)}
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleRejectRequest(request.id)}
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {selectedRequest && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Review Request</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>HR Comments</Label>
                <Textarea
                  value={hrComments}
                  onChange={(e) => setHrComments(e.target.value)}
                  rows={4}
                  placeholder="Add comments for approval/rejection"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleApproveRequest(selectedRequest.id)}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
                <Button variant="destructive" onClick={() => handleRejectRequest(selectedRequest.id)}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
                <Button variant="outline" onClick={() => setSelectedRequest(null)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}








