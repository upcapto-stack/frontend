'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Settings, Save, RotateCcw, Bell, Mail, MessageSquare, Smartphone, Laptop, Shield, DollarSign, Calendar, User, Building, CreditCard, FileText, Download, Upload, X, CheckCircle } from 'lucide-react'

export default function PayrollSettingsPage() {
  const [settings, setSettings] = useState({
    // Training Configuration
    defaultProgramDuration: 8,
    defaultAssignmentPeriod: 30,
    passScoreThreshold: 70,
    
    // Notification Settings
    emailNotifications: {
      assignment: true,
      reminder: true,
      completion: true,
      overdue: true,
      progress: true,
      hrTeam: true
    },
    smsNotifications: {
      assignment: true,
      reminder: true,
      completion: true,
      overdue: true
    },
    
    // Automation Settings
    autoAssignment: {
      newEmployees: true,
      basedOnRole: true,
      basedOnDepartment: true
    },
    autoCompletion: {
      afterDueDate: true,
      afterPassingScore: true,
      afterAttendance: true
    }
  })
  const [loading, setLoading] = useState(false)

  const handleSaveSettings = () => {
    setLoading(true)
    alert('Saving payroll settings...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleResetDefaults = () => {
    alert('Resetting to default settings...')
  }

  const handleCancel = () => {
    alert('Cancelling changes...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Settings, Save, RotateCcw, Bell, Mail, MessageSquare, Smartphone, Laptop, Shield, DollarSign, Calendar, User, Building, CreditCard, FileText, Download, Upload, X, CheckCircle } from 'lucide-react'

export default function PayrollSettingsPage() {
  const [settings, setSettings] = useState({
    // Training Configuration
    defaultProgramDuration: 8,
    defaultAssignmentPeriod: 30,
    passScoreThreshold: 70,
    
    // Notification Settings
    emailNotifications: {
      assignment: true,
      reminder: true,
      completion: true,
      overdue: true,
      progress: true,
      hrTeam: true
    },
    smsNotifications: {
      assignment: true,
      reminder: true,
      completion: true,
      overdue: true
    },
    
    // Automation Settings
    autoAssignment: {
      newEmployees: true,
      basedOnRole: true,
      basedOnDepartment: true
    },
    autoCompletion: {
      afterDueDate: true,
      afterPassingScore: true,
      afterAttendance: true
    }
  })
  const [loading, setLoading] = useState(false)

  const handleSaveSettings = () => {
    setLoading(true)
    alert('Saving payroll settings...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleResetDefaults = () => {
    alert('Resetting to default settings...')
  }

  const handleCancel = () => {
    alert('Cancelling changes...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">⚙️ Payroll Settings</span>
                <span className="sm:hidden">⚙️ Settings</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleSaveSettings}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Save className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Configure payroll system settings and preferences
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Training Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎓 Training Configuration
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure default training settings and parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Program Duration</Label>
                  <div className="relative mt-1">
                    <Input
                      type="number"
                      value={settings.defaultProgramDuration}
                      onChange={(e) => setSettings(prev => ({ ...prev, defaultProgramDuration: parseInt(e.target.value) }))}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm">hours per program</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Assignment Period</Label>
                  <div className="relative mt-1">
                    <Input
                      type="number"
                      value={settings.defaultAssignmentPeriod}
                      onChange={(e) => setSettings(prev => ({ ...prev, defaultAssignmentPeriod: parseInt(e.target.value) }))}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm">days from assignment date</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pass Score Threshold</Label>
                  <div className="relative mt-1">
                    <Input
                      type="number"
                      value={settings.passScoreThreshold}
                      onChange={(e) => setSettings(prev => ({ ...prev, passScoreThreshold: parseInt(e.target.value) }))}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm">% minimum score to pass</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences for employees and managers
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <Mail className="w-5 h-5 mr-2 text-blue-600" />
                    Email Notifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-assignment"
                        checked={settings.emailNotifications.assignment}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, assignment: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-assignment" className="text-sm text-gray-700 dark:text-gray-300">
                        Send assignment notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-reminder"
                        checked={settings.emailNotifications.reminder}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, reminder: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-reminder" className="text-sm text-gray-700 dark:text-gray-300">
                        Send reminder notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-completion"
                        checked={settings.emailNotifications.completion}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, completion: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-completion" className="text-sm text-gray-700 dark:text-gray-300">
                        Send completion notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-overdue"
                        checked={settings.emailNotifications.overdue}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, overdue: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-overdue" className="text-sm text-gray-700 dark:text-gray-300">
                        Send overdue notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-progress"
                        checked={settings.emailNotifications.progress}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, progress: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-progress" className="text-sm text-gray-700 dark:text-gray-300">
                        Send progress notifications to managers
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-hr"
                        checked={settings.emailNotifications.hrTeam}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, hrTeam: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-hr" className="text-sm text-gray-700 dark:text-gray-300">
                        Send completion notifications to HR team
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-green-600" />
                    SMS Notifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-assignment"
                        checked={settings.smsNotifications.assignment}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, assignment: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-assignment" className="text-sm text-gray-700 dark:text-gray-300">
                        Send assignment notifications via SMS to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-reminder"
                        checked={settings.smsNotifications.reminder}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, reminder: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-reminder" className="text-sm text-gray-700 dark:text-gray-300">
                        Send reminder notifications via SMS to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-completion"
                        checked={settings.smsNotifications.completion}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, completion: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-completion" className="text-sm text-gray-700 dark:text-gray-300">
                        Send completion notifications via SMS to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-overdue"
                        checked={settings.smsNotifications.overdue}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, overdue: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-overdue" className="text-sm text-gray-700 dark:text-gray-300">
                        Send overdue notifications via SMS to employees
                      </Label>
                    </div>
                  </div>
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
                Configure automated training assignment and completion
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <User className="w-5 h-5 mr-2 text-purple-600" />
                    Auto-Assignment
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-new-employees"
                        checked={settings.autoAssignment.newEmployees}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoAssignment: { ...prev.autoAssignment, newEmployees: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-new-employees" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-assign training to new employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-role"
                        checked={settings.autoAssignment.basedOnRole}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoAssignment: { ...prev.autoAssignment, basedOnRole: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-role" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-assign training based on role
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-department"
                        checked={settings.autoAssignment.basedOnDepartment}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoAssignment: { ...prev.autoAssignment, basedOnDepartment: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-department" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-assign training based on department
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                    Auto-Completion
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-due-date"
                        checked={settings.autoCompletion.afterDueDate}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoCompletion: { ...prev.autoCompletion, afterDueDate: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-due-date" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-complete training after due date
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-passing-score"
                        checked={settings.autoCompletion.afterPassingScore}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoCompletion: { ...prev.autoCompletion, afterPassingScore: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-passing-score" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-complete training after passing score
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-attendance"
                        checked={settings.autoCompletion.afterAttendance}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoCompletion: { ...prev.autoCompletion, afterAttendance: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-attendance" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-complete training after attendance requirement
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Settings Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Save, reset, or cancel your settings changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleSaveSettings}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Saving...' : 'Save Settings'}
                </Button>
                <Button 
                  onClick={handleResetDefaults}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset to Defaults
                </Button>
                <Button 
                  onClick={handleCancel}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">⚙️ Payroll Settings</span>
                <span className="sm:hidden">⚙️ Settings</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleSaveSettings}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Save className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Configure payroll system settings and preferences
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Training Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎓 Training Configuration
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure default training settings and parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Program Duration</Label>
                  <div className="relative mt-1">
                    <Input
                      type="number"
                      value={settings.defaultProgramDuration}
                      onChange={(e) => setSettings(prev => ({ ...prev, defaultProgramDuration: parseInt(e.target.value) }))}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm">hours per program</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Default Assignment Period</Label>
                  <div className="relative mt-1">
                    <Input
                      type="number"
                      value={settings.defaultAssignmentPeriod}
                      onChange={(e) => setSettings(prev => ({ ...prev, defaultAssignmentPeriod: parseInt(e.target.value) }))}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm">days from assignment date</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pass Score Threshold</Label>
                  <div className="relative mt-1">
                    <Input
                      type="number"
                      value={settings.passScoreThreshold}
                      onChange={(e) => setSettings(prev => ({ ...prev, passScoreThreshold: parseInt(e.target.value) }))}
                      className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm">% minimum score to pass</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔔 Notification Settings
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure notification preferences for employees and managers
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <Mail className="w-5 h-5 mr-2 text-blue-600" />
                    Email Notifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-assignment"
                        checked={settings.emailNotifications.assignment}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, assignment: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-assignment" className="text-sm text-gray-700 dark:text-gray-300">
                        Send assignment notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-reminder"
                        checked={settings.emailNotifications.reminder}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, reminder: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-reminder" className="text-sm text-gray-700 dark:text-gray-300">
                        Send reminder notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-completion"
                        checked={settings.emailNotifications.completion}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, completion: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-completion" className="text-sm text-gray-700 dark:text-gray-300">
                        Send completion notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-overdue"
                        checked={settings.emailNotifications.overdue}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, overdue: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-overdue" className="text-sm text-gray-700 dark:text-gray-300">
                        Send overdue notifications to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-progress"
                        checked={settings.emailNotifications.progress}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, progress: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-progress" className="text-sm text-gray-700 dark:text-gray-300">
                        Send progress notifications to managers
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="email-hr"
                        checked={settings.emailNotifications.hrTeam}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          emailNotifications: { ...prev.emailNotifications, hrTeam: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="email-hr" className="text-sm text-gray-700 dark:text-gray-300">
                        Send completion notifications to HR team
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-green-600" />
                    SMS Notifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-assignment"
                        checked={settings.smsNotifications.assignment}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, assignment: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-assignment" className="text-sm text-gray-700 dark:text-gray-300">
                        Send assignment notifications via SMS to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-reminder"
                        checked={settings.smsNotifications.reminder}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, reminder: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-reminder" className="text-sm text-gray-700 dark:text-gray-300">
                        Send reminder notifications via SMS to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-completion"
                        checked={settings.smsNotifications.completion}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, completion: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-completion" className="text-sm text-gray-700 dark:text-gray-300">
                        Send completion notifications via SMS to employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sms-overdue"
                        checked={settings.smsNotifications.overdue}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          smsNotifications: { ...prev.smsNotifications, overdue: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="sms-overdue" className="text-sm text-gray-700 dark:text-gray-300">
                        Send overdue notifications via SMS to employees
                      </Label>
                    </div>
                  </div>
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
                Configure automated training assignment and completion
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <User className="w-5 h-5 mr-2 text-purple-600" />
                    Auto-Assignment
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-new-employees"
                        checked={settings.autoAssignment.newEmployees}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoAssignment: { ...prev.autoAssignment, newEmployees: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-new-employees" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-assign training to new employees
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-role"
                        checked={settings.autoAssignment.basedOnRole}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoAssignment: { ...prev.autoAssignment, basedOnRole: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-role" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-assign training based on role
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-department"
                        checked={settings.autoAssignment.basedOnDepartment}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoAssignment: { ...prev.autoAssignment, basedOnDepartment: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-department" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-assign training based on department
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                    Auto-Completion
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-due-date"
                        checked={settings.autoCompletion.afterDueDate}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoCompletion: { ...prev.autoCompletion, afterDueDate: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-due-date" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-complete training after due date
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-passing-score"
                        checked={settings.autoCompletion.afterPassingScore}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoCompletion: { ...prev.autoCompletion, afterPassingScore: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-passing-score" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-complete training after passing score
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="auto-attendance"
                        checked={settings.autoCompletion.afterAttendance}
                        onCheckedChange={(checked) => setSettings(prev => ({ 
                          ...prev, 
                          autoCompletion: { ...prev.autoCompletion, afterAttendance: checked as boolean }
                        }))}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="auto-attendance" className="text-sm text-gray-700 dark:text-gray-300">
                        Auto-complete training after attendance requirement
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Settings Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Save, reset, or cancel your settings changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleSaveSettings}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Saving...' : 'Save Settings'}
                </Button>
                <Button 
                  onClick={handleResetDefaults}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset to Defaults
                </Button>
                <Button 
                  onClick={handleCancel}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
