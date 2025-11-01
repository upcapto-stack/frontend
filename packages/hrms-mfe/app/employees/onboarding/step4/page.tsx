'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Settings, Shield, Mail, Smartphone, Bell } from 'lucide-react'

export default function OnboardingStep4Page() {
  const [formData, setFormData] = useState({
    role: '',
    permissions: [] as string[],
    defaultPassword: '',
    forcePasswordChange: false,
    emailNotifications: [] as string[],
    smsNotifications: [] as string[]
  })

  useEffect(() => {
    // Load data from previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    if (step1Data && step2Data && step3Data) {
      // Data loaded successfully
    }
  }, [])

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev.permissions, permission]
        : prev.permissions.filter(p => p !== permission)
    }))
  }

  const handleNotificationChange = (type: 'email' | 'sms', notification: string, checked: boolean) => {
    const field = type === 'email' ? 'emailNotifications' : 'smsNotifications'
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev[field], notification]
        : prev[field].filter(n => n !== notification)
    }))
  }

  const handleNext = () => {
    // Validate required fields
    const requiredFields = ['role', 'defaultPassword']
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`)
      return
    }
    
    if (formData.permissions.length === 0) {
      alert('Please select at least one permission')
      return
    }
    
    // Save data and navigate to next step
    localStorage.setItem('onboarding-step4', JSON.stringify(formData))
    window.location.href = '/employees/onboarding/step5'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step3'
  }

  const progressPercentage = 80 // Step 4 is 80% of total process

  const permissions = [
    { id: 'view-employee-data', name: 'View Employee Data', description: 'Access to view employee information' },
    { id: 'edit-employee-data', name: 'Edit Employee Data', description: 'Permission to modify employee details' },
    { id: 'view-attendance', name: 'View Attendance', description: 'Access to attendance records' },
    { id: 'edit-attendance', name: 'Edit Attendance', description: 'Permission to modify attendance' },
    { id: 'view-reports', name: 'View Reports', description: 'Access to various reports' },
    { id: 'generate-reports', name: 'Generate Reports', description: 'Permission to create new reports' },
    { id: 'manage-assets', name: 'Manage Assets', description: 'Access to asset management' },
    { id: 'view-financial-data', name: 'View Financial Data', description: 'Access to financial information' },
    { id: 'edit-financial-data', name: 'Edit Financial Data', description: 'Permission to modify financial data' },
    { id: 'system-administration', name: 'System Administration', description: 'Full system access' }
  ]

  const emailNotificationOptions = [
    'welcome-email',
    'system-access-details',
    'training-materials',
    'company-policies',
    'onboarding-completion-hr',
    'onboarding-completion-manager',
    'onboarding-completion-admin'
  ]

  const smsNotificationOptions = [
    'welcome-sms',
    'system-access-details-sms',
    'training-reminders-sms',
    'onboarding-completion-hr-sms',
    'onboarding-completion-manager-sms',
    'onboarding-completion-admin-sms'
  ]

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step3">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Settings, Shield, Mail, Smartphone, Bell } from 'lucide-react'

export default function OnboardingStep4Page() {
  const [formData, setFormData] = useState({
    role: '',
    permissions: [] as string[],
    defaultPassword: '',
    forcePasswordChange: false,
    emailNotifications: [] as string[],
    smsNotifications: [] as string[]
  })

  useEffect(() => {
    // Load data from previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    const step3Data = localStorage.getItem('onboarding-step3')
    if (step1Data && step2Data && step3Data) {
      // Data loaded successfully
    }
  }, [])

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev.permissions, permission]
        : prev.permissions.filter(p => p !== permission)
    }))
  }

  const handleNotificationChange = (type: 'email' | 'sms', notification: string, checked: boolean) => {
    const field = type === 'email' ? 'emailNotifications' : 'smsNotifications'
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev[field], notification]
        : prev[field].filter(n => n !== notification)
    }))
  }

  const handleNext = () => {
    // Validate required fields
    const requiredFields = ['role', 'defaultPassword']
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])
    
    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(', ')}`)
      return
    }
    
    if (formData.permissions.length === 0) {
      alert('Please select at least one permission')
      return
    }
    
    // Save data and navigate to next step
    localStorage.setItem('onboarding-step4', JSON.stringify(formData))
    window.location.href = '/employees/onboarding/step5'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step3'
  }

  const progressPercentage = 80 // Step 4 is 80% of total process

  const permissions = [
    { id: 'view-employee-data', name: 'View Employee Data', description: 'Access to view employee information' },
    { id: 'edit-employee-data', name: 'Edit Employee Data', description: 'Permission to modify employee details' },
    { id: 'view-attendance', name: 'View Attendance', description: 'Access to attendance records' },
    { id: 'edit-attendance', name: 'Edit Attendance', description: 'Permission to modify attendance' },
    { id: 'view-reports', name: 'View Reports', description: 'Access to various reports' },
    { id: 'generate-reports', name: 'Generate Reports', description: 'Permission to create new reports' },
    { id: 'manage-assets', name: 'Manage Assets', description: 'Access to asset management' },
    { id: 'view-financial-data', name: 'View Financial Data', description: 'Access to financial information' },
    { id: 'edit-financial-data', name: 'Edit Financial Data', description: 'Permission to modify financial data' },
    { id: 'system-administration', name: 'System Administration', description: 'Full system access' }
  ]

  const emailNotificationOptions = [
    'welcome-email',
    'system-access-details',
    'training-materials',
    'company-policies',
    'onboarding-completion-hr',
    'onboarding-completion-manager',
    'onboarding-completion-admin'
  ]

  const smsNotificationOptions = [
    'welcome-sms',
    'system-access-details-sms',
    'training-reminders-sms',
    'onboarding-completion-hr-sms',
    'onboarding-completion-manager-sms',
    'onboarding-completion-admin-sms'
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep3span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 3</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 3</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step3">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep3span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 3</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 4: System Access
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Configure user account and system permissions
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Access Control */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>Access Control</span>
            </CardTitle>
            <CardDescription>
              Configure user role and system permissions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="role">Role *</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="hr-manager">HR Manager</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="super-admin">Super Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="defaultPassword">Default Password *</Label>
                <Input
                  id="defaultPassword"
                  type="password"
                  value={formData.defaultPassword}
                  onChange={(e) => handleInputChange('defaultPassword', e.target.value)}
                  placeholder="Enter default password"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label className="text-base font-semibold">Permissions *</Label>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Select the permissions this user should have
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <Checkbox
                      id={permission.id}
                      checked={formData.permissions.includes(permission.id)}
                      onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                    />
                    <div className="flex-1">
                      <Label htmlFor={permission.id} className="font-medium text-gray-900 dark:text-white">
                        {permission.name}
                      </Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {permission.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="forcePasswordChange"
                checked={formData.forcePasswordChange}
                onCheckedChange={(checked) => handleInputChange('forcePasswordChange', checked as boolean)}
              />
              <Label htmlFor="forcePasswordChange" className="text-sm">
                Force password change on first login
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notification Settings</span>
            </CardTitle>
            <CardDescription>
              Configure email and SMS notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-base font-semibold flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Email Notifications</span>
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                {emailNotificationOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.emailNotifications.includes(option)}
                      onCheckedChange={(checked) => handleNotificationChange('email', option, checked as boolean)}
                    />
                    <Label htmlFor={option} className="text-sm">
                      {option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base font-semibold flex items-center space-x-2">
                <Smartphone className="w-4 h-4" />
                <span>SMS Notifications</span>
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                {smsNotificationOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.smsNotifications.includes(option)}
                      onCheckedChange={(checked) => handleNotificationChange('sms', option, checked as boolean)}
                    />
                    <Label htmlFor={option} className="text-sm">
                      {option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: Documents
          </Button>
          <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Next: Final Review
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 4: System Access
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Configure user account and system permissions
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Access Control */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>Access Control</span>
            </CardTitle>
            <CardDescription>
              Configure user role and system permissions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="role">Role *</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="hr-manager">HR Manager</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="super-admin">Super Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="defaultPassword">Default Password *</Label>
                <Input
                  id="defaultPassword"
                  type="password"
                  value={formData.defaultPassword}
                  onChange={(e) => handleInputChange('defaultPassword', e.target.value)}
                  placeholder="Enter default password"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label className="text-base font-semibold">Permissions *</Label>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Select the permissions this user should have
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <Checkbox
                      id={permission.id}
                      checked={formData.permissions.includes(permission.id)}
                      onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                    />
                    <div className="flex-1">
                      <Label htmlFor={permission.id} className="font-medium text-gray-900 dark:text-white">
                        {permission.name}
                      </Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {permission.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="forcePasswordChange"
                checked={formData.forcePasswordChange}
                onCheckedChange={(checked) => handleInputChange('forcePasswordChange', checked as boolean)}
              />
              <Label htmlFor="forcePasswordChange" className="text-sm">
                Force password change on first login
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notification Settings</span>
            </CardTitle>
            <CardDescription>
              Configure email and SMS notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-base font-semibold flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Email Notifications</span>
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                {emailNotificationOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.emailNotifications.includes(option)}
                      onCheckedChange={(checked) => handleNotificationChange('email', option, checked as boolean)}
                    />
                    <Label htmlFor={option} className="text-sm">
                      {option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base font-semibold flex items-center space-x-2">
                <Smartphone className="w-4 h-4" />
                <span>SMS Notifications</span>
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                {smsNotificationOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.smsNotifications.includes(option)}
                      onCheckedChange={(checked) => handleNotificationChange('sms', option, checked as boolean)}
                    />
                    <Label htmlFor={option} className="text-sm">
                      {option.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: Documents
          </Button>
          <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Next: Final Review
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
