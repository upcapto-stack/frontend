'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, CheckCircle, XCircle, Clock, Calendar, User, FileText, Edit, Trash2, Printer, Share2, Download, Phone, Mail, MessageSquare, AlertCircle, Eye } from 'lucide-react'

export default function LeaveDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const leaveId = resolvedParams.id

  const [leave, setLeave] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [comments, setComments] = useState([
    { id: '1', author: 'Sarah Johnson', role: 'Manager', message: 'Approved as per policy.', date: '21 Jan 2024, 11:00 AM' },
    { id: '2', author: 'Employee', role: 'Employee', message: 'All work completed. Please approve.', date: '20 Jan 2024, 10:35 AM' }
  ])
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockLeaves = [
      { 
        id: 'LEV-2024-001', 
        empId: 'EMP001', 
        name: 'Rajesh Kumar', 
        type: 'Earned Leave (EL)', 
        typeCode: 'EL',
        from: '25 January 2024', 
        to: '28 January 2024', 
        days: 4, 
        durationType: 'Multiple Days',
        status: 'pending', 
        reason: 'Family vacation planned for this period. All pending work has been completed and handed over to the team lead.', 
        appliedDate: '20 January 2024, 10:30 AM',
        lastUpdated: '20 January 2024, 10:30 AM',
        phone: '+91 9876543210',
        email: 'employee@company.com',
        emergencyContact: 'John Doe (+91 9876543211)',
        handoverTo: 'Rajesh Kumar (Senior Developer)',
        workNotes: 'All pending tasks documented in project tracker',
        importantDeadlines: 'None',
        attachments: [
          { name: 'medical_certificate.pdf', url: '#' },
          { name: 'supporting_document.jpg', url: '#' }
        ],
        workflow: [
          { step: 1, name: 'Reporting Manager', approver: 'Sarah Johnson', status: 'pending', comment: null, actionDate: null },
          { step: 2, name: 'HR Manager', approver: 'David Wilson', status: 'awaiting', comment: null, actionDate: null },
          { step: 3, name: 'Final Approval', approver: 'CEO', status: 'awaiting', comment: null, actionDate: null }
        ]
      }
    ]
    
    const foundLeave = mockLeaves.find(l => l.id === leaveId) || mockLeaves[0]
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

  const addComment = () => {
    if (newComment.trim()) {
      setComments([...comments, {
        id: String(comments.length + 1),
        author: 'You',
        role: 'Employee',
        message: newComment,
        date: new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      }])
      setNewComment('')
    }
  }

  const getWorkflowStatus = (status: string) => {
    switch(status) {
      case 'pending': return { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/30' }
      case 'approved': return { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/30' }
      case 'rejected': return { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/30' }
      case 'awaiting': return { icon: AlertCircle, color: 'text-gray-600', bg: 'bg-gray-100 dark:bg-gray-700' }
      default: return { icon: Clock, color: 'text-gray-600', bg: 'bg-gray-100 dark:bg-gray-700' }
    }
  }

  return (
    <Layout title="Leave Application" subtitle="View application details">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span>Home</span>
          <span>›</span>
          <span>Leave Management</span>
          <span>›</span>
          <span>My Applications</span>
          <span>›</span>
          <span className="text-gray-900 dark:text-white">Application #{leaveId}</span>
        </div>

        {/* Application Info */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  Application ID: {leave?.id}
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400 mt-1">
                  Applied On: {leave?.appliedDate} • Last Updated: {leave?.lastUpdated}
                </CardDescription>
              </div>
              <Badge className={getStatusBadge(leave?.status).bg}>
                <StatusIcon className="h-3 w-3 mr-1" />
                <span className="capitalize">{leave?.status}</span>
              </Badge>
            </div>
          </CardHeader>
        </Card>

        {/* Leave Details */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">LEAVE DETAILS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Leave Type</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{leave?.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{leave?.from} - {leave?.to}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Days</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{leave?.days} days</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Type</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{leave?.durationType}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reason */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">REASON</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 dark:text-white">{leave?.reason}</p>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">CONTACT INFORMATION</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-900 dark:text-white">Phone: {leave?.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-900 dark:text-white">Email: {leave?.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-900 dark:text-white">Emergency Contact: {leave?.emergencyContact}</span>
            </div>
          </CardContent>
        </Card>

        {/* Work Arrangements */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">WORK ARRANGEMENTS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Handover To</p>
              <p className="text-base text-gray-900 dark:text-white">{leave?.handoverTo}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Work Notes</p>
              <p className="text-base text-gray-900 dark:text-white">{leave?.workNotes}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Important Deadlines</p>
              <p className="text-base text-gray-900 dark:text-white">{leave?.importantDeadlines}</p>
            </div>
          </CardContent>
        </Card>

        {/* Attachments */}
        {leave?.attachments && leave.attachments.length > 0 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">ATTACHMENTS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leave.attachments.map((file: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-900 dark:text-white">{file.name}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Approval Workflow */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">APPROVAL WORKFLOW</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leave?.workflow?.map((step: any, index: number) => {
                const workflowStatus = getWorkflowStatus(step.status)
                const StatusIcon = workflowStatus.icon
                return (
                  <div key={index} className="border-l-4 border-gray-200 dark:border-gray-700 pl-4 py-2">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          Step {step.step}: {step.name}
                        </span>
                        <Badge className={`${workflowStatus.bg} border-0`}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          <span className="capitalize">{step.status}</span>
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {step.name}: {step.approver}
                    </p>
                    {step.status === 'awaiting' && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Awaiting Previous Steps
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Comments & Remarks */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">COMMENTS & REMARKS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add Comment"
                rows={3}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              <Button onClick={addComment} className="bg-blue-600 hover:bg-blue-700 text-white">
                <MessageSquare className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              {comments.map((comment) => (
                <div key={comment.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {comment.author}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-500">- {comment.role}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-500">• {comment.date}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 ml-6">{comment.message}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 pt-4">
          <Button variant="outline" onClick={() => router.push('/leaves/applications')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to List
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" className="text-red-600 hover:text-red-700">
            <Trash2 className="h-4 w-4 mr-2" />
            Cancel Application
          </Button>
          <Button variant="outline">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>
    </Layout>
  )
}
