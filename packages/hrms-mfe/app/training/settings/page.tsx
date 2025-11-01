'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Settings, Save, RotateCcw, X, Mail, Bell, Clock, UserCheck, Target, Award } from 'lucide-react'

export default function TrainingSettingsPage() {
  const [settings, setSettings] = useState({
    // General Settings
    defaultProgramDuration: 8,
    defaultAssignmentPeriod: 30,
    passScoreThreshold: 70,
    
    // Email Notifications
    emailAssignment: false,
    emailReminder: false,
    emailCompletion: false,
    emailOverdue: false,
    emailProgressManagers: false,
    emailCompletionHR: false,
    
    // SMS Notifications
    smsAssignment: false,
    smsReminder: false,
    smsCompletion: false,
    smsOverdue: false,
    
    // Automation Settings
    autoAssignNewEmployees: false,
    autoAssignByRole: false,
    autoAssignByDepartment: false,
    autoCompleteAfterDueDate: false,
    autoCompleteAfterPassingScore: false,
    autoCompleteAfterAttendance: false
  })

  const [loading, setLoading] = useState(false)

  // Load settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const result = await safeFetch('/api/training/settings')
        
        if (result.success) {
          setSettings(result.data)
        } else {
          console.log('Training settings API not available, using defaults:', result.error || result.message)
        }
      } catch (error) {
        console.error('Error fetching settings:', error)
      }
    }

    fetchSettings()
  }, [])

  const handleInputChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = async () => {
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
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

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      setSettings({
        defaultProgramDuration: 8,
        defaultAssignmentPeriod: 30,
        passScoreThreshold: 70,
        emailAssignment: false,
        emailReminder: false,
        emailCompletion: false,
        emailOverdue: false,
        emailProgressManagers: false,
        emailCompletionHR: false,
        smsAssignment: false,
        smsReminder: false,
        smsCompletion: false,
        smsOverdue: false,
        autoAssignNewEmployees: false,
        autoAssignByRole: false,
        autoAssignByDepartment: false,
        autoCompleteAfterDueDate: false,
        autoCompleteAfterPassingScore: false,
        autoCompleteAfterAttendance: false
      })
    }
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Settings, Save, RotateCcw, X, Mail, Bell, Clock, UserCheck, Target, Award } from 'lucide-react'

export default function TrainingSettingsPage() {
  const [settings, setSettings] = useState({
    // General Settings
    defaultProgramDuration: 8,
    defaultAssignmentPeriod: 30,
    passScoreThreshold: 70,
    
    // Email Notifications
    emailAssignment: false,
    emailReminder: false,
    emailCompletion: false,
    emailOverdue: false,
    emailProgressManagers: false,
    emailCompletionHR: false,
    
    // SMS Notifications
    smsAssignment: false,
    smsReminder: false,
    smsCompletion: false,
    smsOverdue: false,
    
    // Automation Settings
    autoAssignNewEmployees: false,
    autoAssignByRole: false,
    autoAssignByDepartment: false,
    autoCompleteAfterDueDate: false,
    autoCompleteAfterPassingScore: false,
    autoCompleteAfterAttendance: false
  })

  const [loading, setLoading] = useState(false)

  // Load settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const result = await safeFetch('/api/training/settings')
        
        if (result.success) {
          setSettings(result.data)
        } else {
          console.log('Training settings API not available, using defaults:', result.error || result.message)
        }
      } catch (error) {
        console.error('Error fetching settings:', error)
      }
    }

    fetchSettings()
  }, [])

  const handleInputChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = async () => {
    setLoading(true)
    
    try {
      const result = await safeFetch('/api/training/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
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

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      setSettings({
        defaultProgramDuration: 8,
        defaultAssignmentPeriod: 30,
        passScoreThreshold: 70,
        emailAssignment: false,
        emailReminder: false,
        emailCompletion: false,
        emailOverdue: false,
        emailProgressManagers: false,
        emailCompletionHR: false,
        smsAssignment: false,
        smsReminder: false,
        smsCompletion: false,
        smsOverdue: false,
        autoAssignNewEmployees: false,
        autoAssignByRole: false,
        autoAssignByDepartment: false,
        autoCompleteAfterDueDate: false,
        autoCompleteAfterPassingScore: false,
        autoCompleteAfterAttendance: false
      })
    }
  }

  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/training'
    }
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">⚙️ Training Settings</span>
                <span className="sm:hidden">⚙️ Settings</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Configure training system settings and preferences
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* General Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔧 General Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure basic training system settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Program Duration (hours)</Label>
                  <Input
                    type="number"
                    value={settings.defaultProgramDuration}
                    onChange={(e) => handleInputChange('defaultProgramDuration', parseInt(e.target.value))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Assignment Period (days)</Label>
                  <Input
                    type="number"
                    value={settings.defaultAssignmentPeriod}
                    onChange={(e) => handleInputChange('defaultAssignmentPeriod', parseInt(e.target.value))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pass Score Threshold (%)</Label>
                <Input
                  type="number"
                  value={settings.passScoreThreshold}
                  onChange={(e) => handleInputChange('passScoreThreshold', parseInt(e.target.value))}
                  className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                />
              </div>
            </CardContent>
          </Card>

          {/* Email Notifications */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📧 Email Notifications
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure email notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailAssignment"
                    checked={settings.emailAssignment}
                    onCheckedChange={(checked) => handleInputChange('emailAssignment', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailAssignment" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send assignment notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailReminder"
                    checked={settings.emailReminder}
                    onCheckedChange={(checked) => handleInputChange('emailReminder', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailReminder" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send reminder notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailCompletion"
                    checked={settings.emailCompletion}
                    onCheckedChange={(checked) => handleInputChange('emailCompletion', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailCompletion" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send completion notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailOverdue"
                    checked={settings.emailOverdue}
                    onCheckedChange={(checked) => handleInputChange('emailOverdue', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailOverdue" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send overdue notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailProgressManagers"
                    checked={settings.emailProgressManagers}
                    onCheckedChange={(checked) => handleInputChange('emailProgressManagers', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailProgressManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send progress notifications to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailCompletionHR"
                    checked={settings.emailCompletionHR}
                    onCheckedChange={(checked) => handleInputChange('emailCompletionHR', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailCompletionHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send completion notifications to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SMS Notifications */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📱 SMS Notifications
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure SMS notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsAssignment"
                    checked={settings.smsAssignment}
                    onCheckedChange={(checked) => handleInputChange('smsAssignment', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsAssignment" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send assignment notifications via SMS to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsReminder"
                    checked={settings.smsReminder}
                    onCheckedChange={(checked) => handleInputChange('smsReminder', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsReminder" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send reminder notifications via SMS to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsCompletion"
                    checked={settings.smsCompletion}
                    onCheckedChange={(checked) => handleInputChange('smsCompletion', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsCompletion" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send completion notifications via SMS to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsOverdue"
                    checked={settings.smsOverdue}
                    onCheckedChange={(checked) => handleInputChange('smsOverdue', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsOverdue" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send overdue notifications via SMS to employees
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Automation Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🤖 Automation Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure automated training assignments and completions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">Auto-Assignment</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignNewEmployees"
                        checked={settings.autoAssignNewEmployees}
                        onCheckedChange={(checked) => handleInputChange('autoAssignNewEmployees', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoAssignNewEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                        <UserCheck className="w-4 h-4 inline mr-2" />
                        Auto-assign training to new employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignByRole"
                        checked={settings.autoAssignByRole}
                        onCheckedChange={(checked) => handleInputChange('autoAssignByRole', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoAssignByRole" className="text-sm text-gray-700 dark:text-gray-300">
                        <Target className="w-4 h-4 inline mr-2" />
                        Auto-assign training based on role
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignByDepartment"
                        checked={settings.autoAssignByDepartment}
                        onCheckedChange={(checked) => handleInputChange('autoAssignByDepartment', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoAssignByDepartment" className="text-sm text-gray-700 dark:text-gray-300">
                        <Target className="w-4 h-4 inline mr-2" />
                        Auto-assign training based on department
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">Auto-Completion</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoCompleteAfterDueDate"
                        checked={settings.autoCompleteAfterDueDate}
                        onCheckedChange={(checked) => handleInputChange('autoCompleteAfterDueDate', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoCompleteAfterDueDate" className="text-sm text-gray-700 dark:text-gray-300">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Auto-complete training after due date
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoCompleteAfterPassingScore"
                        checked={settings.autoCompleteAfterPassingScore}
                        onCheckedChange={(checked) => handleInputChange('autoCompleteAfterPassingScore', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoCompleteAfterPassingScore" className="text-sm text-gray-700 dark:text-gray-300">
                        <Award className="w-4 h-4 inline mr-2" />
                        Auto-complete training after passing score
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoCompleteAfterAttendance"
                        checked={settings.autoCompleteAfterAttendance}
                        onCheckedChange={(checked) => handleInputChange('autoCompleteAfterAttendance', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoCompleteAfterAttendance" className="text-sm text-gray-700 dark:text-gray-300">
                        <UserCheck className="w-4 h-4 inline mr-2" />
                        Auto-complete training after attendance requirement
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              onClick={handleSave}
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Settings'}
            </Button>
            <Button 
              onClick={handleReset}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button 
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">⚙️ Training Settings</span>
                <span className="sm:hidden">⚙️ Settings</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Configure training system settings and preferences
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* General Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔧 General Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure basic training system settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Program Duration (hours)</Label>
                  <Input
                    type="number"
                    value={settings.defaultProgramDuration}
                    onChange={(e) => handleInputChange('defaultProgramDuration', parseInt(e.target.value))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Assignment Period (days)</Label>
                  <Input
                    type="number"
                    value={settings.defaultAssignmentPeriod}
                    onChange={(e) => handleInputChange('defaultAssignmentPeriod', parseInt(e.target.value))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pass Score Threshold (%)</Label>
                <Input
                  type="number"
                  value={settings.passScoreThreshold}
                  onChange={(e) => handleInputChange('passScoreThreshold', parseInt(e.target.value))}
                  className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                />
              </div>
            </CardContent>
          </Card>

          {/* Email Notifications */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📧 Email Notifications
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure email notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailAssignment"
                    checked={settings.emailAssignment}
                    onCheckedChange={(checked) => handleInputChange('emailAssignment', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailAssignment" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send assignment notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailReminder"
                    checked={settings.emailReminder}
                    onCheckedChange={(checked) => handleInputChange('emailReminder', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailReminder" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send reminder notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailCompletion"
                    checked={settings.emailCompletion}
                    onCheckedChange={(checked) => handleInputChange('emailCompletion', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailCompletion" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send completion notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailOverdue"
                    checked={settings.emailOverdue}
                    onCheckedChange={(checked) => handleInputChange('emailOverdue', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailOverdue" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send overdue notifications to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailProgressManagers"
                    checked={settings.emailProgressManagers}
                    onCheckedChange={(checked) => handleInputChange('emailProgressManagers', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailProgressManagers" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send progress notifications to managers
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emailCompletionHR"
                    checked={settings.emailCompletionHR}
                    onCheckedChange={(checked) => handleInputChange('emailCompletionHR', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="emailCompletionHR" className="text-sm text-gray-700 dark:text-gray-300">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Send completion notifications to HR team
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SMS Notifications */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📱 SMS Notifications
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure SMS notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsAssignment"
                    checked={settings.smsAssignment}
                    onCheckedChange={(checked) => handleInputChange('smsAssignment', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsAssignment" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send assignment notifications via SMS to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsReminder"
                    checked={settings.smsReminder}
                    onCheckedChange={(checked) => handleInputChange('smsReminder', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsReminder" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send reminder notifications via SMS to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsCompletion"
                    checked={settings.smsCompletion}
                    onCheckedChange={(checked) => handleInputChange('smsCompletion', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsCompletion" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send completion notifications via SMS to employees
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="smsOverdue"
                    checked={settings.smsOverdue}
                    onCheckedChange={(checked) => handleInputChange('smsOverdue', checked)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="smsOverdue" className="text-sm text-gray-700 dark:text-gray-300">
                    <Bell className="w-4 h-4 inline mr-2" />
                    Send overdue notifications via SMS to employees
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Automation Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🤖 Automation Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure automated training assignments and completions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">Auto-Assignment</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignNewEmployees"
                        checked={settings.autoAssignNewEmployees}
                        onCheckedChange={(checked) => handleInputChange('autoAssignNewEmployees', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoAssignNewEmployees" className="text-sm text-gray-700 dark:text-gray-300">
                        <UserCheck className="w-4 h-4 inline mr-2" />
                        Auto-assign training to new employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignByRole"
                        checked={settings.autoAssignByRole}
                        onCheckedChange={(checked) => handleInputChange('autoAssignByRole', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoAssignByRole" className="text-sm text-gray-700 dark:text-gray-300">
                        <Target className="w-4 h-4 inline mr-2" />
                        Auto-assign training based on role
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignByDepartment"
                        checked={settings.autoAssignByDepartment}
                        onCheckedChange={(checked) => handleInputChange('autoAssignByDepartment', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoAssignByDepartment" className="text-sm text-gray-700 dark:text-gray-300">
                        <Target className="w-4 h-4 inline mr-2" />
                        Auto-assign training based on department
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">Auto-Completion</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoCompleteAfterDueDate"
                        checked={settings.autoCompleteAfterDueDate}
                        onCheckedChange={(checked) => handleInputChange('autoCompleteAfterDueDate', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoCompleteAfterDueDate" className="text-sm text-gray-700 dark:text-gray-300">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Auto-complete training after due date
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoCompleteAfterPassingScore"
                        checked={settings.autoCompleteAfterPassingScore}
                        onCheckedChange={(checked) => handleInputChange('autoCompleteAfterPassingScore', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoCompleteAfterPassingScore" className="text-sm text-gray-700 dark:text-gray-300">
                        <Award className="w-4 h-4 inline mr-2" />
                        Auto-complete training after passing score
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoCompleteAfterAttendance"
                        checked={settings.autoCompleteAfterAttendance}
                        onCheckedChange={(checked) => handleInputChange('autoCompleteAfterAttendance', checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="autoCompleteAfterAttendance" className="text-sm text-gray-700 dark:text-gray-300">
                        <UserCheck className="w-4 h-4 inline mr-2" />
                        Auto-complete training after attendance requirement
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <Button 
              onClick={handleSave}
              disabled={loading}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Settings'}
            </Button>
            <Button 
              onClick={handleReset}
              variant="outline"
              className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button 
              onClick={handleCancel}
              variant="outline"
              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
