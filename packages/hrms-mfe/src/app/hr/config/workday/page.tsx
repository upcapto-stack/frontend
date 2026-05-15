'use client'

import { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { fetchWorkdayConfig } from '@/core/api'
import {

  Settings,
  Clock,
  MapPin,
  Bell,
  Shield,
  Save,
  RefreshCw,
  AlertCircle,
  Calendar
} from 'lucide-react'

interface WorkdayConfig {
  // Attendance Settings
  attendance: {
    requireLocation: boolean
    locationRadius: number // in meters
    allowManualEntry: boolean
    autoCheckoutAfterHours: number
    requirePhoto: boolean
    lateThreshold: number // minutes
  }
  
  // Time Tracking Settings
  timeTracking: {
    requireProject: boolean
    allowMultipleTimers: boolean
    autoStopOnCheckout: boolean
    billableHoursEnabled: boolean
    minimumEntryDuration: number // minutes
  }
  
  // Roster Settings
  roster: {
    allowShiftSwap: boolean
    requireConfirmation: boolean
    advanceNoticeDays: number
    maxShiftDuration: number // hours
  }
  
  // Integration Settings
  integration: {
    syncRosterAttendance: boolean
    syncAttendanceTimeTracking: boolean
    requireCheckInForTimeTracking: boolean
    autoCreateAttendanceFromRoster: boolean
  }
  
  // Notification Settings
  notifications: {
    remindCheckIn: boolean
    remindCheckOut: boolean
    notifyLateCheckIn: boolean
    notifyMissingTimeEntries: boolean
  }
}

export default function WorkdayConfigPage() {
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [config, setConfig] = useState<WorkdayConfig>({
    attendance: {
      requireLocation: true,
      locationRadius: 100,
      allowManualEntry: true,
      autoCheckoutAfterHours: 12,
      requirePhoto: false,
      lateThreshold: 15
    },
    timeTracking: {
      requireProject: false,
      allowMultipleTimers: false,
      autoStopOnCheckout: true,
      billableHoursEnabled: true,
      minimumEntryDuration: 1
    },
    roster: {
      allowShiftSwap: true,
      requireConfirmation: true,
      advanceNoticeDays: 7,
      maxShiftDuration: 12
    },
    integration: {
      syncRosterAttendance: true,
      syncAttendanceTimeTracking: true,
      requireCheckInForTimeTracking: true,
      autoCreateAttendanceFromRoster: false
    },
    notifications: {
      remindCheckIn: true,
      remindCheckOut: true,
      notifyLateCheckIn: true,
      notifyMissingTimeEntries: true
    }
  })

  useEffect(() => {
    fetchConfig()
  }, [])

  const fetchConfig = async () => {
    setLoading(true)
    try {
      const response = ({ data: await fetchWorkdayConfig() } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        setConfig(result.data)
      }
    } catch (error) {
      console.error('Error fetching config:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await apiClient.post('/api/workday/config', config)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success) {
        alert('Configuration saved successfully!')
      } else {
        alert('Failed to save configuration')
      }
    } catch (error) {
      console.error('Error saving config:', error)
      alert('Error saving configuration')
    } finally {
      setSaving(false)
    }
  }

  const updateConfig = (section: keyof WorkdayConfig, key: string, value: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Workday Configuration</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Configure Roster, Attendance, and Time Tracking settings
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={fetchConfig} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Reset
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Configuration'}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="attendance" className="space-y-4">
          <TabsList>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="timeTracking">Time Tracking</TabsTrigger>
            <TabsTrigger value="roster">Roster</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* Attendance Settings */}
          <TabsContent value="attendance">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Attendance Settings
                </CardTitle>
                <CardDescription>
                  Configure attendance check-in/check-out rules and requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Require Location</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Employees must provide location when checking in</p>
                  </div>
                  <Switch
                    checked={config.attendance.requireLocation}
                    onCheckedChange={(checked) => updateConfig('attendance', 'requireLocation', checked)}
                  />
                </div>

                {config.attendance.requireLocation && (
                  <div className="space-y-2">
                    <Label className="text-gray-900 dark:text-white">Location Radius (meters)</Label>
                    <Input
                      type="number"
                      value={config.attendance.locationRadius}
                      onChange={(e) => updateConfig('attendance', 'locationRadius', parseInt(e.target.value))}
                      min={10}
                      max={1000}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Maximum distance from assigned location to allow check-in
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Allow Manual Entry</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Allow HR to manually enter attendance records</p>
                  </div>
                  <Switch
                    checked={config.attendance.allowManualEntry}
                    onCheckedChange={(checked) => updateConfig('attendance', 'allowManualEntry', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-900 dark:text-white">Auto Check-out After (hours)</Label>
                  <Input
                    type="number"
                    value={config.attendance.autoCheckoutAfterHours}
                    onChange={(e) => updateConfig('attendance', 'autoCheckoutAfterHours', parseFloat(e.target.value))}
                    min={1}
                    max={24}
                    step={0.5}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Automatically check out employees after specified hours (0 to disable)
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Require Photo</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Require selfie photo during check-in</p>
                  </div>
                  <Switch
                    checked={config.attendance.requirePhoto}
                    onCheckedChange={(checked) => updateConfig('attendance', 'requirePhoto', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-900 dark:text-white">Late Threshold (minutes)</Label>
                  <Input
                    type="number"
                    value={config.attendance.lateThreshold}
                    onChange={(e) => updateConfig('attendance', 'lateThreshold', parseInt(e.target.value))}
                    min={0}
                    max={120}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Minutes after shift start time to mark as late
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Time Tracking Settings */}
          <TabsContent value="timeTracking">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Time Tracking Settings
                </CardTitle>
                <CardDescription>
                  Configure time tracking rules and requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Require Project</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Employees must select a project when tracking time</p>
                  </div>
                  <Switch
                    checked={config.timeTracking.requireProject}
                    onCheckedChange={(checked) => updateConfig('timeTracking', 'requireProject', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Allow Multiple Timers</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Allow employees to run multiple timers simultaneously</p>
                  </div>
                  <Switch
                    checked={config.timeTracking.allowMultipleTimers}
                    onCheckedChange={(checked) => updateConfig('timeTracking', 'allowMultipleTimers', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Auto Stop on Check-out</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Automatically stop all active timers when employee checks out</p>
                  </div>
                  <Switch
                    checked={config.timeTracking.autoStopOnCheckout}
                    onCheckedChange={(checked) => updateConfig('timeTracking', 'autoStopOnCheckout', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Billable Hours Enabled</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Enable billable hours tracking</p>
                  </div>
                  <Switch
                    checked={config.timeTracking.billableHoursEnabled}
                    onCheckedChange={(checked) => updateConfig('timeTracking', 'billableHoursEnabled', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-900 dark:text-white">Minimum Entry Duration (minutes)</Label>
                  <Input
                    type="number"
                    value={config.timeTracking.minimumEntryDuration}
                    onChange={(e) => updateConfig('timeTracking', 'minimumEntryDuration', parseInt(e.target.value))}
                    min={1}
                    max={60}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Minimum duration for a time entry to be saved
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roster Settings */}
          <TabsContent value="roster">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Roster Settings
                </CardTitle>
                <CardDescription>
                  Configure roster management rules
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Allow Shift Swap</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Allow employees to swap shifts with each other</p>
                  </div>
                  <Switch
                    checked={config.roster.allowShiftSwap}
                    onCheckedChange={(checked) => updateConfig('roster', 'allowShiftSwap', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Require Confirmation</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Require manager confirmation for roster changes</p>
                  </div>
                  <Switch
                    checked={config.roster.requireConfirmation}
                    onCheckedChange={(checked) => updateConfig('roster', 'requireConfirmation', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-900 dark:text-white">Advance Notice (days)</Label>
                  <Input
                    type="number"
                    value={config.roster.advanceNoticeDays}
                    onChange={(e) => updateConfig('roster', 'advanceNoticeDays', parseInt(e.target.value))}
                    min={1}
                    max={30}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Minimum days in advance for roster changes
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-900 dark:text-white">Max Shift Duration (hours)</Label>
                  <Input
                    type="number"
                    value={config.roster.maxShiftDuration}
                    onChange={(e) => updateConfig('roster', 'maxShiftDuration', parseFloat(e.target.value))}
                    min={4}
                    max={24}
                    step={0.5}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Maximum allowed shift duration
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Settings */}
          <TabsContent value="integration">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Integration Settings
                </CardTitle>
                <CardDescription>
                  Configure how Roster, Attendance, and Time Tracking work together
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Sync Roster with Attendance</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Automatically create attendance records from roster assignments</p>
                  </div>
                  <Switch
                    checked={config.integration.syncRosterAttendance}
                    onCheckedChange={(checked) => updateConfig('integration', 'syncRosterAttendance', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Sync Attendance with Time Tracking</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Link time tracking entries with attendance records</p>
                  </div>
                  <Switch
                    checked={config.integration.syncAttendanceTimeTracking}
                    onCheckedChange={(checked) => updateConfig('integration', 'syncAttendanceTimeTracking', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Require Check-in for Time Tracking</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Employees must check in before starting time tracking</p>
                  </div>
                  <Switch
                    checked={config.integration.requireCheckInForTimeTracking}
                    onCheckedChange={(checked) => updateConfig('integration', 'requireCheckInForTimeTracking', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Auto Create Attendance from Roster</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Automatically create attendance records when roster is assigned</p>
                  </div>
                  <Switch
                    checked={config.integration.autoCreateAttendanceFromRoster}
                    onCheckedChange={(checked) => updateConfig('integration', 'autoCreateAttendanceFromRoster', checked)}
                  />
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-900 dark:text-blue-100">Integration Benefits</p>
                      <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                        When enabled, these integrations ensure data consistency across Roster, Attendance, and Time Tracking modules. 
                        This provides a unified view of employee workday activities.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Configure automated notifications and reminders
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Remind Check-in</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Send reminder notifications for check-in</p>
                  </div>
                  <Switch
                    checked={config.notifications.remindCheckIn}
                    onCheckedChange={(checked) => updateConfig('notifications', 'remindCheckIn', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Remind Check-out</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Send reminder notifications for check-out</p>
                  </div>
                  <Switch
                    checked={config.notifications.remindCheckOut}
                    onCheckedChange={(checked) => updateConfig('notifications', 'remindCheckOut', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Notify Late Check-in</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Notify managers when employees check in late</p>
                  </div>
                  <Switch
                    checked={config.notifications.notifyLateCheckIn}
                    onCheckedChange={(checked) => updateConfig('notifications', 'notifyLateCheckIn', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-900 dark:text-white">Notify Missing Time Entries</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Notify when employees forget to track time</p>
                  </div>
                  <Switch
                    checked={config.notifications.notifyMissingTimeEntries}
                    onCheckedChange={(checked) => updateConfig('notifications', 'notifyMissingTimeEntries', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}

