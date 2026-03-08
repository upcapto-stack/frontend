'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Calendar,
  User,
  Building2,
  FileText,
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function HRApprovalPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const applicationId = resolvedParams.id

  const [decision, setDecision] = useState<'approve' | 'reject' | 'request-info'>('approve')
  const [comment, setComment] = useState('')
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    team: false,
    hr: true
  })

  const [application] = useState({
    id: 'LEV-2024-001',
    employee: 'Rajesh Kumar',
    employeeId: 'EMP001',
    department: 'Sales',
    store: 'Store A',
    status: 'pending',
    priority: 'urgent',
    daysRemaining: 1,
    leaveType: 'Earned Leave (EL)',
    startDate: '01 February 2024 (Thursday)',
    endDate: '05 February 2024 (Monday)',
    totalDays: 5,
    appliedOn: '30 January 2024, 2:30 PM',
    reason: 'Family vacation planned. All work completed and handed over.',
    handoverTo: 'Amit Sharma (Senior Sales Executive)',
    pendingWork: 'None',
    criticalDeadlines: 'None',
    teamCoverage: 'Available (3 other team members)',
    warning: '2 other team members already on leave during this period',
    attachments: [{ name: 'medical_certificate.pdf' }],
    balance: {
      earnedLeave: 12,
      casualLeave: 8,
      sickLeave: 5
    },
    workflow: [
      { step: 1, name: 'Reporting Manager', approver: 'Sarah Johnson', status: 'pending', isCurrent: true },
      { step: 2, name: 'HR Manager', approver: 'David Wilson', status: 'awaiting', isCurrent: false },
      { step: 3, name: 'Final Approval', approver: 'CEO', status: 'awaiting', isCurrent: false }
    ]
  })

  const handleSubmit = async () => {
    // Submit approval/rejection
    router.push('/hr/leave/pending')
  }

  return (
    <Layout title="Approve Leave" subtitle="Review and make approval decision">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Application Summary */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  Application ID: {application.id}
                </CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Employee: {application.employee} ({application.employeeId}) • Department: {toDeptValue(application.department)} • Store: {application.store}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400">
                  ⏳ Pending Approval
                </Badge>
                <Badge className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">
                  🔴 Urgent ({application.daysRemaining} day remaining)
                </Badge>
              </div>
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
                <p className="text-base font-semibold text-gray-900 dark:text-white">{application.leaveType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Start Date</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{application.startDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">End Date</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{application.endDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Days</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{application.totalDays} days</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Applied On</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">{application.appliedOn}</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">📅 Calendar Preview:</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Feb: [1] [2] [3] [4] [5] ...</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">     [✓] [✓] [✓] [✓] [✓]</p>
            </div>
          </CardContent>
        </Card>

        {/* Employee Leave Balance */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">EMPLOYEE LEAVE BALANCE</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Earned Leave:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{application.balance.earnedLeave} days available</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Casual Leave:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{application.balance.casualLeave} days available</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sick Leave:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{application.balance.sickLeave} days available</span>
              </div>
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">After Approval:</p>
                <p className="text-sm text-gray-900 dark:text-white">
                  Earned Leave: <span className="font-semibold text-blue-600 dark:text-blue-400">{application.balance.earnedLeave - application.totalDays} days remaining</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reason */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">REASON FOR LEAVE</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 dark:text-white">{application.reason}</p>
          </CardContent>
        </Card>

        {/* Work Impact Analysis */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">WORK IMPACT ANALYSIS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Handover To:</p>
              <p className="text-base text-gray-900 dark:text-white">{application.handoverTo}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending Work:</p>
              <p className="text-base text-gray-900 dark:text-white">{application.pendingWork}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Critical Deadlines:</p>
              <p className="text-base text-gray-900 dark:text-white">{application.criticalDeadlines}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Team Coverage:</p>
              <p className="text-base text-green-600 dark:text-green-400">{application.teamCoverage}</p>
            </div>
            {application.warning && (
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-200 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  ⚠️ Warning: {application.warning}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Approval Workflow */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              APPROVAL WORKFLOW
            </CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Current Step: Manager Approval</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {application.workflow.map((step, index) => (
                <div key={index} className="border-l-4 border-gray-200 dark:border-gray-700 pl-4 py-2">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      Step {step.step}: {step.name} - {step.approver}
                    </span>
                    {step.isCurrent ? (
                      <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400">
                        <Clock className="h-3 w-3 mr-1" />
                        Pending (Awaiting your action)
                      </Badge>
                    ) : (
                      <Badge className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                        ⏸️ Awaiting {step.status === 'awaiting' ? 'Previous Steps' : step.status}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Approval Actions */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">APPROVAL ACTIONS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Decision */}
            <div>
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">APPROVAL DECISION</Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="approve"
                    name="decision"
                    value="approve"
                    checked={decision === 'approve'}
                    onChange={() => setDecision('approve')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="approve" className="text-gray-700 dark:text-gray-300">Approve</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="reject"
                    name="decision"
                    value="reject"
                    checked={decision === 'reject'}
                    onChange={() => setDecision('reject')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="reject" className="text-gray-700 dark:text-gray-300">Reject</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="request-info"
                    name="decision"
                    value="request-info"
                    checked={decision === 'request-info'}
                    onChange={() => setDecision('request-info')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="request-info" className="text-gray-700 dark:text-gray-300">Request More Information</Label>
                </div>
              </div>
            </div>

            {/* Comment */}
            <div>
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                COMMENT (Required)
              </Label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                placeholder="Enter approval/rejection comment"
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                required
              />
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Character Count: {comment.length}/500
              </p>
            </div>

            {/* Notification Options */}
            <div>
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">NOTIFICATION OPTIONS</Label>
              <div className="space-y-2">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={key}
                      checked={value}
                      onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300"
                    />
                    <Label htmlFor={key} className="text-gray-700 dark:text-gray-300 capitalize">
                      {key === 'hr' ? 'Notify HR department' : `Notify ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button variant="outline">
                Save Draft
              </Button>
              <Button
                onClick={handleSubmit}
                className={`${
                  decision === 'approve' ? 'bg-green-600 hover:bg-green-700' :
                  decision === 'reject' ? 'bg-red-600 hover:bg-red-700' :
                  'bg-yellow-600 hover:bg-yellow-700'
                } text-white`}
                disabled={!comment.trim()}
              >
                Submit Decision
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

