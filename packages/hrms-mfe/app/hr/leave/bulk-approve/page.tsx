'use client'

import { useState } from 'react'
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
  AlertCircle,
  User,
  Calendar,
  FileText
} from 'lucide-react'

interface SelectedApplication {
  id: string
  employee: string
  type: string
  dates: string
  days: number
}

export default function BulkApprovalPage() {
  const router = useRouter()
  const [action, setAction] = useState<'approve' | 'reject'>('approve')
  const [comment, setComment] = useState('')
  const [conditions, setConditions] = useState({
    checkBalance: true,
    checkBlackout: true,
    checkNotice: true,
    checkCoverage: false,
    skipWorkflow: false
  })
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    managers: true,
    hr: true
  })

  const [selectedApplications] = useState<SelectedApplication[]>([
    { id: '1', employee: 'Rajesh Kumar', type: 'EL', dates: '01-05 Feb', days: 5 },
    { id: '2', employee: 'Priya Sharma', type: 'SL', dates: '02-04 Feb', days: 3 },
    { id: '3', employee: 'Amit R', type: 'CL', dates: '10-12 Feb', days: 3 },
    { id: '4', employee: 'Sonia M', type: 'EL', dates: '15-18 Feb', days: 4 }
  ])

  const totalDays = selectedApplications.reduce((sum, app) => sum + app.days, 0)

  return (
    <Layout title="Bulk Approval" subtitle="Approve or reject multiple leave applications">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Selected Applications */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              SELECTED APPLICATIONS ({selectedApplications.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {selectedApplications.map((app) => (
                <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" checked readOnly className="rounded border-gray-300" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {app.employee} - {app.type} - {app.dates} ({app.days} days)
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm">Select All</Button>
              <Button variant="outline" size="sm">Clear Selection</Button>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Action */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">BULK ACTION</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="approve-all"
                  name="action"
                  value="approve"
                  checked={action === 'approve'}
                  onChange={() => setAction('approve')}
                  className="h-4 w-4 text-blue-600"
                />
                <Label htmlFor="approve-all" className="text-gray-700 dark:text-gray-300">Approve All Selected</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="reject-all"
                  name="action"
                  value="reject"
                  checked={action === 'reject'}
                  onChange={() => setAction('reject')}
                  className="h-4 w-4 text-blue-600"
                />
                <Label htmlFor="reject-all" className="text-gray-700 dark:text-gray-300">Reject All Selected</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="approve-conditions"
                  name="action"
                  value="approve-conditions"
                  className="h-4 w-4 text-blue-600"
                />
                <Label htmlFor="approve-conditions" className="text-gray-700 dark:text-gray-300">Approve with Conditions</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Approval Conditions */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">APPROVAL CONDITIONS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(conditions).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={key}
                    checked={value}
                    onChange={(e) => setConditions(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300"
                  />
                  <Label htmlFor={key} className="text-gray-700 dark:text-gray-300 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bulk Comment */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">BULK COMMENT</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="General comment for all approvals"
              className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
            />
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
              Character Count: {comment.length}/500
            </p>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">NOTIFICATION SETTINGS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`notif-${key}`}
                    checked={value}
                    onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300"
                  />
                  <Label htmlFor={`notif-${key}`} className="text-gray-700 dark:text-gray-300 capitalize">
                    {key === 'hr' ? 'Notify HR department' : `Notify ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preview Summary */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">PREVIEW SUMMARY</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Total Applications:</span>
                <span className="font-semibold text-gray-900 dark:text-white ml-2">{selectedApplications.length}</span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">To {action === 'approve' ? 'Approve' : 'Reject'}:</span>
                <span className="font-semibold text-gray-900 dark:text-white ml-2">{selectedApplications.length}</span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Total Employees:</span>
                <span className="font-semibold text-gray-900 dark:text-white ml-2">{selectedApplications.length}</span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Total Leave Days:</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400 ml-2">{totalDays} days</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button variant="outline">
            Preview Changes
          </Button>
          <Button
            onClick={() => {
              // Execute bulk action
              router.push('/hr/leave/pending')
            }}
            className={`${
              action === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
            } text-white`}
          >
            Execute Bulk Action
          </Button>
        </div>
      </div>
    </Layout>
  )
}

