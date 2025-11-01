'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Save, RotateCcw, Clock, MapPin, Shield, Bell, Settings as SettingsIcon, UserCheck, UserX, Eye, Edit, Trash2, Download, Mail } from 'lucide-react'

export default function AttendanceSettingsPage() {
  const [workingHours, setWorkingHours] = useState({
    start: '09:00',
    end: '18:00',
    breakStart: '13:00',
    breakEnd: '14:00',
    overtimeThreshold: '8.5'
  })

  const [locationSettings, setLocationSettings] = useState({
    gpsTracking: false,
    locationAccuracy: '10',
    geofencing: false
  })

  const [hrPermissions, setHrPermissions] = useState({
    editAnyAttendance: true,
    markAttendance: true,
    approveRejectRequests: true,
    overrideLocation: true,
    accessAllReports: true,
    manageSettings: true,
    sendNotifications: true,
    exportData: true
  })

  const [loading, setLoading] = useState(false)

  const handleSaveSettings = async () => {
    try {
      setLoading(true)
      
      const result = await safeFetch('/api/attendance/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workingHours,
          locationSettings,
          hrPermissions
        })
      })
      
      if (result.success) {
        alert('Settings saved successfully!')
      } else {
        alert(result.error || result.message || 'Error saving settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handleResetDefaults = async () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      try {
        setLoading(true)
        
        const result = await safeFetch('/api/attendance/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resetType: 'all' })
        })
        
        if (result.success) {
          alert('Settings reset to defaults!')
          // Reset local state
          setWorkingHours({
            start: '09:00',
            end: '18:00',
            breakStart: '13:00',
            breakEnd: '14:00',
            overtimeThreshold: '8.5'
          })
          setLocationSettings({
            gpsTracking: false,
            locationAccuracy: '10',
            geofencing: false
          })
          setHrPermissions({
            editAnyAttendance: true,
            markAttendance: true,
            approveRejectRequests: true,
            overrideLocation: true,
            accessAllReports: true,
            manageSettings: true,
            sendNotifications: true,
            exportData: true
          })
        } else {
          alert(result.error || result.message || 'Error resetting settings')
        }
      } catch (error) {
        console.error('Error resetting settings:', error)
        alert(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
  }

  const handleCancel = () => {
    // Reset form or navigate back
    router.push('/')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Save, RotateCcw, Clock, MapPin, Shield, Bell, Settings as SettingsIcon, UserCheck, UserX, Eye, Edit, Trash2, Download, Mail } from 'lucide-react'

export default function AttendanceSettingsPage() {
  const [workingHours, setWorkingHours] = useState({
    start: '09:00',
    end: '18:00',
    breakStart: '13:00',
    breakEnd: '14:00',
    overtimeThreshold: '8.5'
  })

  const [locationSettings, setLocationSettings] = useState({
    gpsTracking: false,
    locationAccuracy: '10',
    geofencing: false
  })

  const [hrPermissions, setHrPermissions] = useState({
    editAnyAttendance: true,
    markAttendance: true,
    approveRejectRequests: true,
    overrideLocation: true,
    accessAllReports: true,
    manageSettings: true,
    sendNotifications: true,
    exportData: true
  })

  const [loading, setLoading] = useState(false)

  const handleSaveSettings = async () => {
    try {
      setLoading(true)
      
      const result = await safeFetch('/api/attendance/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workingHours,
          locationSettings,
          hrPermissions
        })
      })
      
      if (result.success) {
        alert('Settings saved successfully!')
      } else {
        alert(result.error || result.message || 'Error saving settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const handleResetDefaults = async () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      try {
        setLoading(true)
        
        const result = await safeFetch('/api/attendance/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resetType: 'all' })
        })
        
        if (result.success) {
          alert('Settings reset to defaults!')
          // Reset local state
          setWorkingHours({
            start: '09:00',
            end: '18:00',
            breakStart: '13:00',
            breakEnd: '14:00',
            overtimeThreshold: '8.5'
          })
          setLocationSettings({
            gpsTracking: false,
            locationAccuracy: '10',
            geofencing: false
          })
          setHrPermissions({
            editAnyAttendance: true,
            markAttendance: true,
            approveRejectRequests: true,
            overrideLocation: true,
            accessAllReports: true,
            manageSettings: true,
            sendNotifications: true,
            exportData: true
          })
        } else {
          alert(result.error || result.message || 'Error resetting settings')
        }
      } catch (error) {
        console.error('Error resetting settings:', error)
        alert(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
  }

  const handleCancel = () => {
    // Reset form or navigate back
    router.push('/')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoAttendanceDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoAttendanceDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <SettingsIcon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">⚙️ HR Attendance Settings - Complete Control</span>
                <span className="sm:hidden">⚙️ Settings</span>
              </h1>
            </div>
            <div className="hidden sm:block w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Configure attendance system settings and HR permissions
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* General Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ⚙️ General Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure basic attendance system settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              {/* Working Hours */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-blue-600" />
                  Working Hours
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Standard Working Hours</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="time"
                        value={workingHours.start}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, start: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">to</span>
                      <Input
                        type="time"
                        value={workingHours.end}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, end: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Break Time</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="time"
                        value={workingHours.breakStart}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, breakStart: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">to</span>
                      <Input
                        type="time"
                        value={workingHours.breakEnd}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, breakEnd: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Threshold</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="number"
                        value={workingHours.overtimeThreshold}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, overtimeThreshold: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">hours per day</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📍 Location Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure GPS tracking and location verification
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-green-600" />
                  GPS & Location Tracking
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="gpsTracking"
                      checked={locationSettings.gpsTracking}
                      onCheckedChange={(checked) => setLocationSettings(prev => ({ ...prev, gpsTracking: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="gpsTracking" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Enable GPS tracking for attendance
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location Accuracy</Label>
                      <div className="flex space-x-2 mt-1">
                        <Input
                          type="number"
                          value={locationSettings.locationAccuracy}
                          onChange={(e) => setLocationSettings(prev => ({ ...prev, locationAccuracy: e.target.value }))}
                          className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                        />
                        <span className="flex items-center text-gray-500 dark:text-gray-400">± meters</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="geofencing"
                        checked={locationSettings.geofencing}
                        onCheckedChange={(checked) => setLocationSettings(prev => ({ ...prev, geofencing: !!checked }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="geofencing" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Enable geofencing for attendance
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* HR Permissions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔐 HR Permissions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure HR access and control permissions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-purple-600" />
                  HR Can:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="editAnyAttendance"
                      checked={hrPermissions.editAnyAttendance}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, editAnyAttendance: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="editAnyAttendance" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Edit any employee attendance
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="markAttendance"
                      checked={hrPermissions.markAttendance}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, markAttendance: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="markAttendance" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Mark attendance for any employee
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="approveRejectRequests"
                      checked={hrPermissions.approveRejectRequests}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, approveRejectRequests: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="approveRejectRequests" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Approve/reject attendance requests
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="overrideLocation"
                      checked={hrPermissions.overrideLocation}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, overrideLocation: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="overrideLocation" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Override location restrictions
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="accessAllReports"
                      checked={hrPermissions.accessAllReports}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, accessAllReports: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="accessAllReports" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Access all attendance reports
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="manageSettings"
                      checked={hrPermissions.manageSettings}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, manageSettings: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="manageSettings" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Manage attendance settings
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="sendNotifications"
                      checked={hrPermissions.sendNotifications}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, sendNotifications: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="sendNotifications" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Send attendance notifications
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="exportData"
                      checked={hrPermissions.exportData}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, exportData: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="exportData" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Export attendance data
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleResetDefaults} variant="outline" className="w-full sm:w-auto text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:hover:bg-orange-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button onClick={handleSaveSettings} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <SettingsIcon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">⚙️ HR Attendance Settings - Complete Control</span>
                <span className="sm:hidden">⚙️ Settings</span>
              </h1>
            </div>
            <div className="hidden sm:block w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Configure attendance system settings and HR permissions
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* General Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ⚙️ General Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure basic attendance system settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              {/* Working Hours */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-blue-600" />
                  Working Hours
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Standard Working Hours</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="time"
                        value={workingHours.start}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, start: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">to</span>
                      <Input
                        type="time"
                        value={workingHours.end}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, end: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Break Time</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="time"
                        value={workingHours.breakStart}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, breakStart: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">to</span>
                      <Input
                        type="time"
                        value={workingHours.breakEnd}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, breakEnd: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Threshold</Label>
                    <div className="flex space-x-2 mt-1">
                      <Input
                        type="number"
                        value={workingHours.overtimeThreshold}
                        onChange={(e) => setWorkingHours(prev => ({ ...prev, overtimeThreshold: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">hours per day</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📍 Location Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure GPS tracking and location verification
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-green-600" />
                  GPS & Location Tracking
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="gpsTracking"
                      checked={locationSettings.gpsTracking}
                      onCheckedChange={(checked) => setLocationSettings(prev => ({ ...prev, gpsTracking: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="gpsTracking" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Enable GPS tracking for attendance
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location Accuracy</Label>
                      <div className="flex space-x-2 mt-1">
                        <Input
                          type="number"
                          value={locationSettings.locationAccuracy}
                          onChange={(e) => setLocationSettings(prev => ({ ...prev, locationAccuracy: e.target.value }))}
                          className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                        />
                        <span className="flex items-center text-gray-500 dark:text-gray-400">± meters</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="geofencing"
                        checked={locationSettings.geofencing}
                        onCheckedChange={(checked) => setLocationSettings(prev => ({ ...prev, geofencing: !!checked }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="geofencing" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Enable geofencing for attendance
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* HR Permissions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔐 HR Permissions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure HR access and control permissions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-purple-600" />
                  HR Can:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="editAnyAttendance"
                      checked={hrPermissions.editAnyAttendance}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, editAnyAttendance: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="editAnyAttendance" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Edit any employee attendance
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="markAttendance"
                      checked={hrPermissions.markAttendance}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, markAttendance: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="markAttendance" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Mark attendance for any employee
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="approveRejectRequests"
                      checked={hrPermissions.approveRejectRequests}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, approveRejectRequests: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="approveRejectRequests" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Approve/reject attendance requests
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="overrideLocation"
                      checked={hrPermissions.overrideLocation}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, overrideLocation: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="overrideLocation" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Override location restrictions
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="accessAllReports"
                      checked={hrPermissions.accessAllReports}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, accessAllReports: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="accessAllReports" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Access all attendance reports
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="manageSettings"
                      checked={hrPermissions.manageSettings}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, manageSettings: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="manageSettings" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Manage attendance settings
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="sendNotifications"
                      checked={hrPermissions.sendNotifications}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, sendNotifications: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="sendNotifications" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Send attendance notifications
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="exportData"
                      checked={hrPermissions.exportData}
                      onCheckedChange={(checked) => setHrPermissions(prev => ({ ...prev, exportData: !!checked }))}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="exportData" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Export attendance data
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleResetDefaults} variant="outline" className="w-full sm:w-auto text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:hover:bg-orange-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button onClick={handleSaveSettings} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
