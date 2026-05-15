'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Save, Bell, Mail, MessageSquare, ArrowLeft } from 'lucide-react'
import { apiClient } from '@etelios/shared'
import { fetchHrLeaveNotificationSettings } from '@/core/api'


export default function NotificationSettingsPage() {
  const router = useRouter()
  const [employeeNotifications, setEmployeeNotifications] = useState({
    applicationSubmitted: true,
    applicationApproved: true,
    applicationRejected: true,
    balanceUpdated: true,
    balanceLow: true,
    balanceExpiring: true,
    upcomingReminder: true
  })

  const [employeeChannels, setEmployeeChannels] = useState({
    email: true,
    sms: true,
    inApp: true,
    push: true
  })

  const [managerNotifications, setManagerNotifications] = useState({
    requiresApproval: true,
    pending24Hours: true,
    approvedByEmployee: false,
    teamMemberApplied: true,
    multipleOnLeave: true
  })

  const [hrNotifications, setHrNotifications] = useState({
    allNewApplications: true,
    urgentApprovals: true,
    lowBalance: true,
    monthlyReport: true,
    blackoutApproaching: true
  })

  const [dailyDigest, setDailyDigest] = useState({
    enabled: true,
    time: '09:00'
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetchHrLeaveNotificationSettings().then((payload) => {
      const res = { data: payload } as any
      if (cancelled) return
      const raw = (res as { data?: unknown }).data
      const settingsData = (raw && typeof raw === 'object' && (raw as any).data != null) ? (raw as any).data : raw
      const d = settingsData as Record<string, unknown> | undefined
      if (d?.employee && typeof d.employee === 'object') setEmployeeNotifications(prev => ({ ...prev, ...(d.employee as object) }))
      if (d?.employeeChannels && typeof d.employeeChannels === 'object') setEmployeeChannels(prev => ({ ...prev, ...(d.employeeChannels as object) }))
      if (d?.manager && typeof d.manager === 'object') setManagerNotifications(prev => ({ ...prev, ...(d.manager as object) }))
      if (d?.hr && typeof d.hr === 'object') setHrNotifications(prev => ({ ...prev, ...(d.hr as object) }))
      if (d?.dailyDigest && typeof d.dailyDigest === 'object') setDailyDigest(prev => ({ ...prev, ...(d.dailyDigest as object) }))
    }).catch(() => {})
    return () => { cancelled = true }
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await apiClient.put('/api/hr/leave/notification-settings', {
        employee: employeeNotifications,
        employeeChannels,
        manager: managerNotifications,
        hr: hrNotifications,
        dailyDigest
      })
    } catch {
      // could show error
    } finally {
      setSaving(false)
    }
  }

  return (
    <Layout title="Notification Settings" subtitle="Configure leave management notifications">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Employee Notifications */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="h-5 w-5" />
              EMPLOYEE NOTIFICATIONS
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {Object.entries(employeeNotifications).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={key}
                    checked={value}
                    onChange={(e) => setEmployeeNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300"
                  />
                  <Label htmlFor={key} className="text-gray-700 dark:text-gray-300 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-3 block">Notification Channels:</Label>
              <div className="space-y-2">
                {Object.entries(employeeChannels).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`emp-${key}`}
                      checked={value}
                      onChange={(e) => setEmployeeChannels(prev => ({ ...prev, [key]: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300"
                    />
                    <Label htmlFor={`emp-${key}`} className="text-gray-700 dark:text-gray-300 capitalize">
                      {key === 'inApp' ? 'In-app notification' : key === 'push' ? 'Push notification (Mobile)' : key}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Manager Notifications */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="h-5 w-5" />
              MANAGER NOTIFICATIONS
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {Object.entries(managerNotifications).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`mgr-${key}`}
                    checked={value}
                    onChange={(e) => setManagerNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300"
                  />
                  <Label htmlFor={`mgr-${key}`} className="text-gray-700 dark:text-gray-300 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-3 block">Notification Channels:</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="mgr-email" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="mgr-email" className="text-gray-700 dark:text-gray-300">Email</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="mgr-sms" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="mgr-sms" className="text-gray-700 dark:text-gray-300">SMS</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="mgr-inapp" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="mgr-inapp" className="text-gray-700 dark:text-gray-300">In-app notification</Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* HR Notifications */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="h-5 w-5" />
              HR NOTIFICATIONS
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {Object.entries(hrNotifications).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`hr-${key}`}
                    checked={value}
                    onChange={(e) => setHrNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300"
                  />
                  <Label htmlFor={`hr-${key}`} className="text-gray-700 dark:text-gray-300 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Label className="text-sm font-semibold text-gray-900 dark:text-white mb-3 block">Daily Digest:</Label>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="digest"
                  checked={dailyDigest.enabled}
                  onChange={(e) => setDailyDigest(prev => ({ ...prev, enabled: e.target.checked }))}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300"
                />
                <Label htmlFor="digest" className="text-gray-700 dark:text-gray-300">Send daily summary of pending approvals</Label>
                <Select value={dailyDigest.time} onValueChange={(v) => setDailyDigest(prev => ({ ...prev, time: v }))}>
                  <SelectTrigger className="w-32 ml-4 bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Email Templates */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Mail className="h-5 w-5" />
              EMAIL TEMPLATES
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                'Leave Application Submitted',
                'Leave Approved',
                'Leave Rejected',
                'Leave Balance Reminder',
                'Approval Reminder'
              ].map((template) => (
                <Button key={template} variant="outline" className="w-full justify-start" onClick={() => router.push(`/hr/leave/notifications/templates/${template.toLowerCase().replace(/\s+/g, '-')}`)}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  {template}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save Notification Settings'}
          </Button>
        </div>
      </div>
    </Layout>
  )
}

