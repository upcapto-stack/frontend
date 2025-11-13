'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, CheckCircle, XCircle, Clock, Calendar, User, FileText } from 'lucide-react'

export default function LeaveDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const leaveId = resolvedParams.id

  const [leave, setLeave] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockLeaves = [
      { id: 'LV-001', empId: 'EMP001', name: 'Ramesh Gupta', type: 'Sick Leave', from: '2024-10-15', to: '2024-10-17', days: 3, status: 'approved', reason: 'Medical checkup', appliedDate: '2024-10-10' },
      { id: 'LV-002', empId: 'EMP002', name: 'Kavita Singh', type: 'Casual Leave', from: '2024-10-20', to: '2024-10-21', days: 2, status: 'pending', reason: 'Personal work', appliedDate: '2024-10-18' },
      { id: 'LV-003', empId: 'EMP003', name: 'Suresh Kumar', type: 'Annual Leave', from: '2024-10-25', to: '2024-10-30', days: 6, status: 'approved', reason: 'Vacation', appliedDate: '2024-10-20' },
      { id: 'LV-004', empId: 'EMP004', name: 'Anita Desai', type: 'Sick Leave', from: '2024-10-12', to: '2024-10-12', days: 1, status: 'rejected', reason: 'Fever', appliedDate: '2024-10-10' }
    ]
    
    const foundLeave = mockLeaves.find(l => l.id === leaveId)
    setLeave(foundLeave)
    setLoading(false)
  }, [leaveId])

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved': 
        return { 
          bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', 
          icon: CheckCircle 
        }
      case 'pending': 
        return { 
          bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', 
          icon: Clock 
        }
      case 'rejected': 
        return { 
          bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', 
          icon: XCircle 
        }
      default: 
        return { 
          bg: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200', 
          icon: Calendar 
        }
    }
  }

  if (loading) {
    return (
      <Layout title="Leave Details" subtitle="View leave request details">
        <div className="text-center text-gray-600 dark:text-gray-400">Loading...</div>
      </Layout>
    )
  }

  if (!leave) {
    return (
      <Layout title="Leave Details" subtitle="View leave request details">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Leave request not found</p>
          <Button onClick={() => router.push('/leaves')}>Back to Leaves</Button>
        </div>
      </Layout>
    )
  }

  const StatusIcon = getStatusBadge(leave.status).icon

  return (
    <Layout title="Leave Details" subtitle="View leave request information">
      <div className="max-w-3xl mx-auto space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.push('/leaves')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Leaves
        </Button>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-gray-900 dark:text-white">Leave Request #{leave.id}</CardTitle>
              <Badge className={getStatusBadge(leave.status).bg}>
                <StatusIcon className="h-3 w-3 mr-1" />
                <span className="capitalize">{leave.status}</span>
              </Badge>
            </div>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Applied on {leave.appliedDate || 'N/A'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <User className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Employee</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{leave.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{leave.empId}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Leave Type</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{leave.type}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">From Date</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{leave.from}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">To Date</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{leave.to}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Days</p>
                  <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{leave.days} {leave.days === 1 ? 'day' : 'days'}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-start space-x-3">
                <FileText className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Reason</p>
                  <p className="text-gray-900 dark:text-white">{leave.reason}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
