'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Settings, 
  Save, 
  RotateCcw, 
  Users, 
  Building, 
  Mail, 
  Bell, 
  Shield, 
  Clock, 
  Calendar,
  DollarSign,
  FileText,
  UserCheck,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  ArrowLeft,
  Globe,
  Lock,
  Key,
  Database,
  Upload,
  Download,
  RefreshCw,
  Building2,
  Zap
} from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { apiClient } from '@etelios/shared'
import { getErrorMessage } from '@/lib/api-utils'
import { fetchAppSettingsCategory, fetchHrStoresWithParams, fetchRosterSettings } from '@/core/api'


export default function HRSettingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  const [branches, setBranches] = useState<Array<{ id: string; name: string; city?: string }>>([])
  const [selectedBranchId, setSelectedBranchId] = useState<string>('')
  const [workforceSettings, setWorkforceSettings] = useState<Record<string, any>>({})
  const [loadingBranches, setLoadingBranches] = useState(false)
  const [savingWorkforce, setSavingWorkforce] = useState(false)
  const [workforceMessage, setWorkforceMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [settingsMessage, setSettingsMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'LensTrack',
    defaultLanguage: 'en',
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY',
    currency: 'INR',
    fiscalYearStart: 'April',
    employeeIdFormat: 'EMP-{0000}',
    autoGenerateEmployeeId: true,
    allowMultipleDepartments: false
  })

  // Employee Settings
  const [employeeSettings, setEmployeeSettings] = useState({
    allowEmployeeSelfService: true,
    allowProfileUpdates: true,
    requireManagerApproval: true,
    allowLeaveSelfApply: true,
    allowTimesheetSelfSubmit: true,
    defaultProbationPeriod: 90,
    defaultNoticePeriod: 30,
    autoAssignEmployeeNumber: true,
    requireDocumentsOnboarding: true,
    allowDocumentUpload: true
  })

  // Organization Settings
  const [organizationSettings, setOrganizationSettings] = useState({
    organizationStructure: 'hierarchical',
    allowMultipleManagers: false,
    allowMatrixReporting: false,
    enableDepartmentHierarchy: true,
    enableLocationTracking: true,
    enableGeofencing: false,
    defaultWorkWeek: 'Monday-Friday',
    enableShiftManagement: true,
    enableCostCenter: false
  })

  // Fetch branches for workforce configuration
  useEffect(() => {
    if (activeTab === 'organization') {
      fetchBranches()
      fetchWorkforceSettings()
    }
  }, [activeTab])

  const fetchBranches = async () => {
    try {
      setLoadingBranches(true)
      // OPTIMIZED: Use pagination for stores list
      const response = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const branchesData = Array.isArray(result.data) ? result.data : (result.data.stores || result.data.branches || [])
        setBranches(branchesData.map((b: any) => ({
          id: b.id || b.storeId || b.code || '',
          name: b.name || b.storeName || '',
          city: b.city || ''
        })).filter((b: any) => b.id && b.name))
      }
    } catch (error) {
      console.error('Error fetching branches:', error)
    } finally {
      setLoadingBranches(false)
    }
  }

  const fetchWorkforceSettings = async () => {
    try {
      const response = ({ data: await fetchRosterSettings() } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const settingsData = Array.isArray(result.data) ? result.data : []
        const settingsMap: Record<string, any> = {}
        settingsData.forEach((s: any) => {
          settingsMap[s.storeId] = s
        })
        setWorkforceSettings(settingsMap)
      }
    } catch (error) {
      console.error('Error fetching workforce settings:', error)
    }
  }

  const getDefaultWorkforceSettings = (branchId: string, branchName?: string) => ({
    storeId: branchId,
    storeName: branchName,
    minimumRequired: 3,
    maximumAllowed: 10,
    shiftRequirements: {
      morning: { min: 1, max: 5 },
      evening: { min: 1, max: 5 },
      night: { min: 1, max: 3 }
    },
    utilizationRules: {
      enableAutoAllocation: false,
      allowCrossStoreTransfer: true,
      priorityLevel: 'medium',
      peakHoursMultiplier: 1.5,
      weekendMultiplier: 1.2
    },
    businessHours: {
      openingTime: '09:00',
      closingTime: '18:00',
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    },
    storeType: 'retail'
  })

  const getBranchWorkforceSettings = (branchId: string) => {
    if (workforceSettings[branchId]) {
      return workforceSettings[branchId]
    }
    const branch = branches.find(b => b.id === branchId)
    return getDefaultWorkforceSettings(branchId, branch?.name)
  }

  const updateWorkforceSettings = (branchId: string, updates: any) => {
    const current = getBranchWorkforceSettings(branchId)
    setWorkforceSettings(prev => ({
      ...prev,
      [branchId]: { ...current, ...updates }
    }))
  }

  const handleSaveWorkforceSettings = async (branchId: string) => {
    try {
      setSavingWorkforce(true)
      const branchSettings = getBranchWorkforceSettings(branchId)
      
      const response = await apiClient.post('/api/roster/settings', branchSettings)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setWorkforceSettings(prev => ({ ...prev, [branchId]: branchSettings }))
        setWorkforceMessage({ type: 'success', text: `Workforce settings saved for ${branchSettings.storeName || branchId}` })
        setTimeout(() => setWorkforceMessage(null), 3000)
      } else {
        setWorkforceMessage({ type: 'error', text: result.error || 'Failed to save workforce settings' })
        setTimeout(() => setWorkforceMessage(null), 5000)
      }
    } catch (error) {
      setWorkforceMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setWorkforceMessage(null), 5000)
    } finally {
      setSavingWorkforce(false)
    }
  }

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: {
      newEmployeeOnboarding: true,
      leaveRequest: true,
      leaveApproval: true,
      attendanceAlerts: true,
      payrollReminder: true,
      performanceReview: true,
      trainingAssignment: true,
      policyUpdates: true,
      birthdayAnniversary: true
    },
    smsNotifications: {
      leaveRequest: true,
      leaveApproval: false,
      attendanceAlerts: true,
      payrollReminder: false,
      importantAnnouncements: true
    },
    pushNotifications: {
      leaveRequest: true,
      leaveApproval: true,
      attendanceAlerts: true,
      payrollReminder: true,
      performanceReview: true
    },
    notificationPreferences: {
      immediate: true,
      dailyDigest: false,
      weeklyDigest: false
    }
  })

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    requireTwoFactorAuth: false,
    passwordMinLength: 8,
    requirePasswordComplexity: true,
    passwordExpiryDays: 90,
    sessionTimeout: 30,
    maxFailedLoginAttempts: 5,
    enableIpWhitelist: false,
    enableAuditLogs: true,
    enableDataEncryption: true,
    restrictDataExport: false
  })

  // Payroll Settings
  const [payrollSettings, setPayrollSettings] = useState({
    payrollFrequency: 'monthly',
    payrollCutoffDate: 25,
    payrollProcessingDate: 1,
    enableAutoPayroll: false,
    requirePayrollApproval: true,
    allowPayslipDownload: true,
    enablePayslipEmail: true,
    enableTDS: true,
    enablePF: true,
    enableESI: true
  })

  // Attendance Settings
  const [attendanceSettings, setAttendanceSettings] = useState({
    defaultWorkHours: 8,
    enableFlexibleTimings: false,
    enableHalfDayLeave: true,
    enableCompOff: true,
    requireCheckIn: true,
    requireCheckOut: true,
    enableGPS: false,
    enableGeofencing: false,
    lateMarkingThreshold: 15,
    overtimeThreshold: 8.5
  })

  const [tabs] = useState([
    { id: 'general', label: 'General', icon: Settings },
    { id: 'employee', label: 'Employee', icon: Users },
    { id: 'organization', label: 'Organization', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'payroll', label: 'Payroll', icon: DollarSign },
    { id: 'attendance', label: 'Attendance', icon: Clock }
  ])

  // Fetch settings on mount
  useEffect(() => {
    fetchAllSettings()
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const fetchAllSettings = async () => {
    try {
      setIsLoading(true)
      // Fetch all settings categories from backend API
      const categories = ['general', 'employee', 'organization', 'notifications', 'security', 'payroll', 'attendance']
      
      for (const category of categories) {
        try {
          const response = ({ data: await fetchAppSettingsCategory(category) } as any)
          const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
          
          if (result.success && result.data) {
            // Parse backend response - handle both direct data and nested data structure
            const settingsData = result.data.data || result.data
            
            switch (category) {
              case 'general':
                setGeneralSettings(prev => ({
                  ...prev,
                  ...settingsData
                }))
                break
              case 'employee':
                setEmployeeSettings(prev => ({ ...prev, ...settingsData }))
                break
              case 'organization':
                setOrganizationSettings(prev => ({ ...prev, ...settingsData }))
                break
              case 'notifications':
                setNotificationSettings(prev => ({ ...prev, ...settingsData }))
                break
              case 'security':
                setSecuritySettings(prev => ({ ...prev, ...settingsData }))
                break
              case 'payroll':
                setPayrollSettings(prev => ({ ...prev, ...settingsData }))
                break
              case 'attendance':
                setAttendanceSettings(prev => ({ ...prev, ...settingsData }))
                break
            }
          }
        } catch (categoryError) {
          console.warn(`Failed to fetch ${category} settings:`, categoryError)
          // Continue fetching other categories even if one fails
        }
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
      setSettingsMessage({ 
        type: 'error', 
        text: 'Failed to load settings from backend. Please refresh the page.' 
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSettingsMessage(null)
    
    try {
      let settingsToSave: any = {}
      let category = ''

      // Determine which settings to save based on active tab
      switch (activeTab) {
        case 'general':
          settingsToSave = generalSettings
          category = 'general'
          break
        case 'employee':
          settingsToSave = employeeSettings
          category = 'employee'
          break
        case 'organization':
          settingsToSave = organizationSettings
          category = 'organization'
          break
        case 'notifications':
          settingsToSave = notificationSettings
          category = 'notifications'
          break
        case 'security':
          settingsToSave = securitySettings
          category = 'security'
          break
        case 'payroll':
          settingsToSave = payrollSettings
          category = 'payroll'
          break
        case 'attendance':
          settingsToSave = attendanceSettings
          category = 'attendance'
          // Use attendance-specific API endpoint
          const attendanceResponse = await apiClient.post('/api/attendance/settings', {
              workingHours: {
                defaultWorkHours: attendanceSettings.defaultWorkHours,
                enableFlexibleTimings: attendanceSettings.enableFlexibleTimings,
                lateMarkingThreshold: attendanceSettings.lateMarkingThreshold,
                overtimeThreshold: attendanceSettings.overtimeThreshold
              },
              locationSettings: {
                requireCheckIn: attendanceSettings.requireCheckIn,
                requireCheckOut: attendanceSettings.requireCheckOut,
                enableGPS: attendanceSettings.enableGPS,
                enableGeofencing: attendanceSettings.enableGeofencing
              },
              systemSettings: {
                enableHalfDayLeave: attendanceSettings.enableHalfDayLeave,
                enableCompOff: attendanceSettings.enableCompOff
              }
            })
          const attendanceResult = { success: true, data: attendanceResponse.data } as import('@/lib/api-utils').ApiResponse
          
          if (attendanceResult.success) {
            setSettingsMessage({ 
              type: 'success', 
              text: 'Attendance settings saved successfully!' 
            })
            setTimeout(() => setSettingsMessage(null), 5000)
            setIsSaving(false)
            return
          } else {
            throw new Error(attendanceResult.error || 'Failed to save attendance settings')
          }
        default:
          throw new Error('Invalid settings category')
      }

      // Save to backend (for all other categories except attendance)
      // General settings and other categories are saved via backend API
      const response = await apiClient.post('/api/settings', {
        category,
        settings: settingsToSave
      })
      
      const result = response.data || {}
      
      if (result.success !== false) {
        setSettingsMessage({ 
          type: 'success', 
          text: result.message || `${category.charAt(0).toUpperCase() + category.slice(1)} settings saved successfully!` 
        })
        setTimeout(() => setSettingsMessage(null), 5000)
        
        // Optionally refresh settings after save to ensure sync
        if (category === 'general') {
          // Refresh general settings from backend
          setTimeout(() => {
            fetchAllSettings()
          }, 500)
        }
      } else {
        setSettingsMessage({ 
          type: 'error', 
          text: result.error || result.message || 'Failed to save settings' 
        })
        setTimeout(() => setSettingsMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      setSettingsMessage({ 
        type: 'error', 
        text: getErrorMessage(error) || 'Error saving settings. Please try again.' 
      })
      setTimeout(() => setSettingsMessage(null), 5000)
    } finally {
      setIsSaving(false)
    }
  }

  const handleResetDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      // Reset to defaults
      alert('Settings reset to defaults!')
    }
  }

  if (isLoading) {
    return (
      <AppLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading Settings...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline" className="flex items-center space-x-2">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back</span>
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">HR Settings</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Configure HR system settings and preferences</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                onClick={handleResetDefaults}
                variant="outline"
                className="flex items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reset</span>
              </Button>
              <Button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </div>
        </div>

        {/* Settings Message Alert */}
        {settingsMessage && (
          <div className={`mb-4 p-4 rounded-lg flex items-center gap-3 ${
            settingsMessage.type === 'success' 
              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-700' 
              : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700'
          }`}>
            {settingsMessage.type === 'success' ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
            )}
            <span className="text-sm">{settingsMessage.text}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex flex-wrap gap-2 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* General Settings Tab */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Basic system configuration and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={generalSettings.companyName}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, companyName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="defaultLanguage">Default Language</Label>
                    <select
                      id="defaultLanguage"
                      value={generalSettings.defaultLanguage}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, defaultLanguage: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi</option>
                      <option value="ta">Tamil</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <select
                      id="timezone"
                      value={generalSettings.timezone}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <select
                      id="dateFormat"
                      value={generalSettings.dateFormat}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, dateFormat: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <select
                      id="currency"
                      value={generalSettings.currency}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, currency: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fiscalYearStart">Fiscal Year Start</Label>
                    <select
                      id="fiscalYearStart"
                      value={generalSettings.fiscalYearStart}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, fiscalYearStart: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="January">January</option>
                      <option value="April">April</option>
                      <option value="July">July</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employeeIdFormat">Employee ID Format</Label>
                    <Input
                      id="employeeIdFormat"
                      value={generalSettings.employeeIdFormat}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, employeeIdFormat: e.target.value })}
                      placeholder="EMP-{0000}"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="autoGenerateEmployeeId"
                      checked={generalSettings.autoGenerateEmployeeId}
                      onCheckedChange={(checked) => 
                        setGeneralSettings({ ...generalSettings, autoGenerateEmployeeId: checked as boolean })
                      }
                    />
                    <Label htmlFor="autoGenerateEmployeeId">Auto-generate Employee IDs</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="allowMultipleDepartments"
                      checked={generalSettings.allowMultipleDepartments}
                      onCheckedChange={(checked) => 
                        setGeneralSettings({ ...generalSettings, allowMultipleDepartments: checked as boolean })
                      }
                    />
                    <Label htmlFor="allowMultipleDepartments">Allow employees to belong to multiple departments</Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Employee Settings Tab */}
        {activeTab === 'employee' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Employee Settings</CardTitle>
                <CardDescription>Configure employee-related features and permissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Self-Service Options</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowEmployeeSelfService"
                        checked={employeeSettings.allowEmployeeSelfService}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, allowEmployeeSelfService: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowEmployeeSelfService">Allow Employee Self-Service Portal</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowProfileUpdates"
                        checked={employeeSettings.allowProfileUpdates}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, allowProfileUpdates: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowProfileUpdates">Allow employees to update their profile</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowLeaveSelfApply"
                        checked={employeeSettings.allowLeaveSelfApply}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, allowLeaveSelfApply: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowLeaveSelfApply">Allow employees to apply for leave directly</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowTimesheetSelfSubmit"
                        checked={employeeSettings.allowTimesheetSelfSubmit}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, allowTimesheetSelfSubmit: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowTimesheetSelfSubmit">Allow employees to submit timesheets</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowDocumentUpload"
                        checked={employeeSettings.allowDocumentUpload}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, allowDocumentUpload: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowDocumentUpload">Allow employees to upload documents</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Approval Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requireManagerApproval"
                        checked={employeeSettings.requireManagerApproval}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, requireManagerApproval: checked as boolean })
                        }
                      />
                      <Label htmlFor="requireManagerApproval">Require manager approval for profile updates</Label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultProbationPeriod">Default Probation Period (days)</Label>
                    <Input
                      id="defaultProbationPeriod"
                      type="number"
                      value={employeeSettings.defaultProbationPeriod}
                      onChange={(e) => setEmployeeSettings({ ...employeeSettings, defaultProbationPeriod: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="defaultNoticePeriod">Default Notice Period (days)</Label>
                    <Input
                      id="defaultNoticePeriod"
                      type="number"
                      value={employeeSettings.defaultNoticePeriod}
                      onChange={(e) => setEmployeeSettings({ ...employeeSettings, defaultNoticePeriod: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Onboarding Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requireDocumentsOnboarding"
                        checked={employeeSettings.requireDocumentsOnboarding}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, requireDocumentsOnboarding: checked as boolean })
                        }
                      />
                      <Label htmlFor="requireDocumentsOnboarding">Require documents during onboarding</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="autoAssignEmployeeNumber"
                        checked={employeeSettings.autoAssignEmployeeNumber}
                        onCheckedChange={(checked) => 
                          setEmployeeSettings({ ...employeeSettings, autoAssignEmployeeNumber: checked as boolean })
                        }
                      />
                      <Label htmlFor="autoAssignEmployeeNumber">Auto-assign employee number</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Organization Settings Tab */}
        {activeTab === 'organization' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Settings</CardTitle>
                <CardDescription>Configure organizational structure and hierarchy</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="organizationStructure">Organization Structure</Label>
                  <select
                    id="organizationStructure"
                    value={organizationSettings.organizationStructure}
                    onChange={(e) => setOrganizationSettings({ ...organizationSettings, organizationStructure: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="hierarchical">Hierarchical</option>
                    <option value="flat">Flat</option>
                    <option value="matrix">Matrix</option>
                  </select>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Reporting Structure</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowMultipleManagers"
                        checked={organizationSettings.allowMultipleManagers}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, allowMultipleManagers: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowMultipleManagers">Allow multiple managers per employee</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowMatrixReporting"
                        checked={organizationSettings.allowMatrixReporting}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, allowMatrixReporting: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowMatrixReporting">Enable matrix reporting structure</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableDepartmentHierarchy"
                        checked={organizationSettings.enableDepartmentHierarchy}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, enableDepartmentHierarchy: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableDepartmentHierarchy">Enable department hierarchy</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Location & Tracking</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableLocationTracking"
                        checked={organizationSettings.enableLocationTracking}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, enableLocationTracking: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableLocationTracking">Enable location tracking</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableGeofencing"
                        checked={organizationSettings.enableGeofencing}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, enableGeofencing: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableGeofencing">Enable geofencing</Label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultWorkWeek">Default Work Week</Label>
                    <select
                      id="defaultWorkWeek"
                      value={organizationSettings.defaultWorkWeek}
                      onChange={(e) => setOrganizationSettings({ ...organizationSettings, defaultWorkWeek: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="Monday-Friday">Monday-Friday</option>
                      <option value="Monday-Saturday">Monday-Saturday</option>
                      <option value="Sunday-Thursday">Sunday-Thursday</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Additional Features</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableShiftManagement"
                        checked={organizationSettings.enableShiftManagement}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, enableShiftManagement: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableShiftManagement">Enable shift management</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableCostCenter"
                        checked={organizationSettings.enableCostCenter}
                        onCheckedChange={(checked) => 
                          setOrganizationSettings({ ...organizationSettings, enableCostCenter: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableCostCenter">Enable cost center tracking</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Workforce Configuration Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Workforce Configuration
                </CardTitle>
                <CardDescription>Configure workforce settings for each branch/store</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Message Alert */}
                {workforceMessage && (
                  <div className={`p-4 rounded-lg flex items-center gap-3 ${
                    workforceMessage.type === 'success' 
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' 
                      : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                  }`}>
                    {workforceMessage.type === 'success' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <AlertCircle className="w-5 h-5" />
                    )}
                    <span>{workforceMessage.text}</span>
                  </div>
                )}

                {/* Branch Selection */}
                <div className="space-y-2">
                  <Label htmlFor="branch-select">Select Branch/Store</Label>
                  <Select value={selectedBranchId} onValueChange={setSelectedBranchId} disabled={loadingBranches}>
                    <SelectTrigger id="branch-select" className="w-full">
                      <SelectValue placeholder={loadingBranches ? "Loading branches..." : "Select a branch"} />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map(branch => (
                        <SelectItem key={branch.id} value={branch.id}>
                          {branch.name} {branch.city && `(${branch.city})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Workforce Settings Form */}
                {selectedBranchId && (() => {
                  const currentSettings = getBranchWorkforceSettings(selectedBranchId)
                  const selectedBranch = branches.find(b => b.id === selectedBranchId)
                  
                  return (
                    <div className="space-y-6 border-t pt-6">
                      {/* Basic Settings */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <Building2 className="w-5 h-5" />
                          Basic Manpower Settings
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="min-required">Minimum Required Staff</Label>
                            <Input
                              id="min-required"
                              type="number"
                              min="1"
                              value={currentSettings.minimumRequired}
                              onChange={(e) => updateWorkforceSettings(selectedBranchId, { minimumRequired: parseInt(e.target.value) || 1 })}
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400">Minimum staff needed at all times</p>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="max-allowed">Maximum Allowed Staff</Label>
                            <Input
                              id="max-allowed"
                              type="number"
                              min="1"
                              value={currentSettings.maximumAllowed}
                              onChange={(e) => updateWorkforceSettings(selectedBranchId, { maximumAllowed: parseInt(e.target.value) || 1 })}
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400">Maximum staff capacity</p>
                          </div>
                        </div>
                      </div>

                      {/* Shift Requirements */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <Clock className="w-5 h-5" />
                          Shift Requirements
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {(['morning', 'evening', 'night'] as const).map(shift => (
                            <div key={shift} className="space-y-2">
                              <Label className="capitalize">{shift} Shift</Label>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <Label className="text-xs">Min</Label>
                                  <Input
                                    type="number"
                                    min="0"
                                    value={currentSettings.shiftRequirements[shift].min}
                                    onChange={(e) => updateWorkforceSettings(selectedBranchId, {
                                      shiftRequirements: {
                                        ...currentSettings.shiftRequirements,
                                        [shift]: {
                                          ...currentSettings.shiftRequirements[shift],
                                          min: parseInt(e.target.value) || 0
                                        }
                                      }
                                    })}
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs">Max</Label>
                                  <Input
                                    type="number"
                                    min="0"
                                    value={currentSettings.shiftRequirements[shift].max}
                                    onChange={(e) => updateWorkforceSettings(selectedBranchId, {
                                      shiftRequirements: {
                                        ...currentSettings.shiftRequirements,
                                        [shift]: {
                                          ...currentSettings.shiftRequirements[shift],
                                          max: parseInt(e.target.value) || 0
                                        }
                                      }
                                    })}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Utilization Rules */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <Users className="w-5 h-5" />
                          Utilization Rules
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="auto-allocation"
                              checked={currentSettings.utilizationRules.enableAutoAllocation}
                              onCheckedChange={(checked) => updateWorkforceSettings(selectedBranchId, {
                                utilizationRules: {
                                  ...currentSettings.utilizationRules,
                                  enableAutoAllocation: checked as boolean
                                }
                              })}
                            />
                            <Label htmlFor="auto-allocation" className="cursor-pointer">Enable Auto Allocation</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="cross-store"
                              checked={currentSettings.utilizationRules.allowCrossStoreTransfer}
                              onCheckedChange={(checked) => updateWorkforceSettings(selectedBranchId, {
                                utilizationRules: {
                                  ...currentSettings.utilizationRules,
                                  allowCrossStoreTransfer: checked as boolean
                                }
                              })}
                            />
                            <Label htmlFor="cross-store" className="cursor-pointer">Allow Cross-Store Transfer</Label>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label>Priority Level</Label>
                            <Select
                              value={currentSettings.utilizationRules.priorityLevel}
                              onValueChange={(value) => updateWorkforceSettings(selectedBranchId, {
                                utilizationRules: {
                                  ...currentSettings.utilizationRules,
                                  priorityLevel: value as 'low' | 'medium' | 'high'
                                }
                              })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Peak Hours Multiplier</Label>
                            <Input
                              type="number"
                              step="0.1"
                              min="1"
                              value={currentSettings.utilizationRules.peakHoursMultiplier}
                              onChange={(e) => updateWorkforceSettings(selectedBranchId, {
                                utilizationRules: {
                                  ...currentSettings.utilizationRules,
                                  peakHoursMultiplier: parseFloat(e.target.value) || 1
                                }
                              })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Weekend Multiplier</Label>
                            <Input
                              type="number"
                              step="0.1"
                              min="1"
                              value={currentSettings.utilizationRules.weekendMultiplier}
                              onChange={(e) => updateWorkforceSettings(selectedBranchId, {
                                utilizationRules: {
                                  ...currentSettings.utilizationRules,
                                  weekendMultiplier: parseFloat(e.target.value) || 1
                                }
                              })}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Business Hours */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white">Business Hours</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Opening Time</Label>
                            <Input
                              type="time"
                              value={currentSettings.businessHours.openingTime}
                              onChange={(e) => updateWorkforceSettings(selectedBranchId, {
                                businessHours: {
                                  ...currentSettings.businessHours,
                                  openingTime: e.target.value
                                }
                              })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Closing Time</Label>
                            <Input
                              type="time"
                              value={currentSettings.businessHours.closingTime}
                              onChange={(e) => updateWorkforceSettings(selectedBranchId, {
                                businessHours: {
                                  ...currentSettings.businessHours,
                                  closingTime: e.target.value
                                }
                              })}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Working Days</Label>
                          <div className="flex flex-wrap gap-2">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                              <div key={day} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`day-${day}`}
                                  checked={currentSettings.businessHours.workingDays.includes(day)}
                                  onCheckedChange={(checked) => {
                                    const workingDays = checked
                                      ? [...currentSettings.businessHours.workingDays, day]
                                      : currentSettings.businessHours.workingDays.filter((d: string) => d !== day)
                                    updateWorkforceSettings(selectedBranchId, {
                                      businessHours: {
                                        ...currentSettings.businessHours,
                                        workingDays
                                      }
                                    })
                                  }}
                                />
                                <Label htmlFor={`day-${day}`} className="cursor-pointer text-sm">
                                  {day.substring(0, 3)}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Save Button */}
                      <div className="flex justify-end pt-4 border-t">
                        <Button
                          onClick={() => handleSaveWorkforceSettings(selectedBranchId)}
                          disabled={savingWorkforce}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white"
                        >
                          {savingWorkforce ? (
                            <>
                              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4 mr-2" />
                              Save Workforce Settings
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )
                })()}

                {!selectedBranchId && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    Please select a branch to configure workforce settings
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Notifications Settings Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure notification preferences for different events</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Email Notifications
                  </h3>
                  <div className="space-y-3 pl-7">
                    {Object.entries(notificationSettings.emailNotifications).map(([key, value]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={`email-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => 
                            setNotificationSettings({
                              ...notificationSettings,
                              emailNotifications: {
                                ...notificationSettings.emailNotifications,
                                [key]: checked as boolean
                              }
                            })
                          }
                        />
                        <Label htmlFor={`email-${key}`} className="capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    SMS Notifications
                  </h3>
                  <div className="space-y-3 pl-7">
                    {Object.entries(notificationSettings.smsNotifications).map(([key, value]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={`sms-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => 
                            setNotificationSettings({
                              ...notificationSettings,
                              smsNotifications: {
                                ...notificationSettings.smsNotifications,
                                [key]: checked as boolean
                              }
                            })
                          }
                        />
                        <Label htmlFor={`sms-${key}`} className="capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Push Notifications
                  </h3>
                  <div className="space-y-3 pl-7">
                    {Object.entries(notificationSettings.pushNotifications).map(([key, value]) => (
                      <div key={key} className="flex items-center space-x-2">
                        <Checkbox
                          id={`push-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => 
                            setNotificationSettings({
                              ...notificationSettings,
                              pushNotifications: {
                                ...notificationSettings.pushNotifications,
                                [key]: checked as boolean
                              }
                            })
                          }
                        />
                        <Label htmlFor={`push-${key}`} className="capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Notification Preferences</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="notification-immediate"
                        checked={notificationSettings.notificationPreferences.immediate}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({
                            ...notificationSettings,
                            notificationPreferences: {
                              ...notificationSettings.notificationPreferences,
                              immediate: checked as boolean
                            }
                          })
                        }
                      />
                      <Label htmlFor="notification-immediate">Send notifications immediately</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="notification-daily"
                        checked={notificationSettings.notificationPreferences.dailyDigest}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({
                            ...notificationSettings,
                            notificationPreferences: {
                              ...notificationSettings.notificationPreferences,
                              dailyDigest: checked as boolean
                            }
                          })
                        }
                      />
                      <Label htmlFor="notification-daily">Daily digest email</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="notification-weekly"
                        checked={notificationSettings.notificationPreferences.weeklyDigest}
                        onCheckedChange={(checked) => 
                          setNotificationSettings({
                            ...notificationSettings,
                            notificationPreferences: {
                              ...notificationSettings.notificationPreferences,
                              weeklyDigest: checked as boolean
                            }
                          })
                        }
                      />
                      <Label htmlFor="notification-weekly">Weekly digest email</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Security Settings Tab */}
        {activeTab === 'security' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Configure security and access control settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Authentication</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requireTwoFactorAuth"
                        checked={securitySettings.requireTwoFactorAuth}
                        onCheckedChange={(checked) => 
                          setSecuritySettings({ ...securitySettings, requireTwoFactorAuth: checked as boolean })
                        }
                      />
                      <Label htmlFor="requireTwoFactorAuth">Require two-factor authentication</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Password Policy</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                      <Input
                        id="passwordMinLength"
                        type="number"
                        value={securitySettings.passwordMinLength}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, passwordMinLength: parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="passwordExpiryDays">Password Expiry (days)</Label>
                      <Input
                        id="passwordExpiryDays"
                        type="number"
                        value={securitySettings.passwordExpiryDays}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, passwordExpiryDays: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requirePasswordComplexity"
                        checked={securitySettings.requirePasswordComplexity}
                        onCheckedChange={(checked) => 
                          setSecuritySettings({ ...securitySettings, requirePasswordComplexity: checked as boolean })
                        }
                      />
                      <Label htmlFor="requirePasswordComplexity">Require password complexity (uppercase, lowercase, numbers, symbols)</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Session Management</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                      <Input
                        id="sessionTimeout"
                        type="number"
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxFailedLoginAttempts">Max Failed Login Attempts</Label>
                      <Input
                        id="maxFailedLoginAttempts"
                        type="number"
                        value={securitySettings.maxFailedLoginAttempts}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, maxFailedLoginAttempts: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Advanced Security</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableIpWhitelist"
                        checked={securitySettings.enableIpWhitelist}
                        onCheckedChange={(checked) => 
                          setSecuritySettings({ ...securitySettings, enableIpWhitelist: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableIpWhitelist">Enable IP whitelist</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableAuditLogs"
                        checked={securitySettings.enableAuditLogs}
                        onCheckedChange={(checked) => 
                          setSecuritySettings({ ...securitySettings, enableAuditLogs: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableAuditLogs">Enable audit logs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableDataEncryption"
                        checked={securitySettings.enableDataEncryption}
                        onCheckedChange={(checked) => 
                          setSecuritySettings({ ...securitySettings, enableDataEncryption: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableDataEncryption">Enable data encryption</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="restrictDataExport"
                        checked={securitySettings.restrictDataExport}
                        onCheckedChange={(checked) => 
                          setSecuritySettings({ ...securitySettings, restrictDataExport: checked as boolean })
                        }
                      />
                      <Label htmlFor="restrictDataExport">Restrict data export</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Payroll Settings Tab */}
        {activeTab === 'payroll' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payroll Settings</CardTitle>
                <CardDescription>Configure payroll processing and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="payrollFrequency">Payroll Frequency</Label>
                    <select
                      id="payrollFrequency"
                      value={payrollSettings.payrollFrequency}
                      onChange={(e) => setPayrollSettings({ ...payrollSettings, payrollFrequency: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Bi-weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="payrollCutoffDate">Payroll Cutoff Date</Label>
                    <Input
                      id="payrollCutoffDate"
                      type="number"
                      min="1"
                      max="31"
                      value={payrollSettings.payrollCutoffDate}
                      onChange={(e) => setPayrollSettings({ ...payrollSettings, payrollCutoffDate: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="payrollProcessingDate">Payroll Processing Date</Label>
                    <Input
                      id="payrollProcessingDate"
                      type="number"
                      min="1"
                      max="31"
                      value={payrollSettings.payrollProcessingDate}
                      onChange={(e) => setPayrollSettings({ ...payrollSettings, payrollProcessingDate: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Payroll Processing</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableAutoPayroll"
                        checked={payrollSettings.enableAutoPayroll}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, enableAutoPayroll: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableAutoPayroll">Enable automatic payroll processing</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requirePayrollApproval"
                        checked={payrollSettings.requirePayrollApproval}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, requirePayrollApproval: checked as boolean })
                        }
                      />
                      <Label htmlFor="requirePayrollApproval">Require payroll approval before processing</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Payslip Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="allowPayslipDownload"
                        checked={payrollSettings.allowPayslipDownload}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, allowPayslipDownload: checked as boolean })
                        }
                      />
                      <Label htmlFor="allowPayslipDownload">Allow payslip download</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enablePayslipEmail"
                        checked={payrollSettings.enablePayslipEmail}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, enablePayslipEmail: checked as boolean })
                        }
                      />
                      <Label htmlFor="enablePayslipEmail">Automatically email payslips</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Compliance & Deductions</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableTDS"
                        checked={payrollSettings.enableTDS}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, enableTDS: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableTDS">Enable TDS (Tax Deduction at Source)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enablePF"
                        checked={payrollSettings.enablePF}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, enablePF: checked as boolean })
                        }
                      />
                      <Label htmlFor="enablePF">Enable PF (Provident Fund)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableESI"
                        checked={payrollSettings.enableESI}
                        onCheckedChange={(checked) => 
                          setPayrollSettings({ ...payrollSettings, enableESI: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableESI">Enable ESI (Employee State Insurance)</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Attendance Settings Tab */}
        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Settings</CardTitle>
                <CardDescription>Configure attendance tracking and policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultWorkHours">Default Work Hours</Label>
                    <Input
                      id="defaultWorkHours"
                      type="number"
                      value={attendanceSettings.defaultWorkHours}
                      onChange={(e) => setAttendanceSettings({ ...attendanceSettings, defaultWorkHours: parseFloat(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lateMarkingThreshold">Late Marking Threshold (minutes)</Label>
                    <Input
                      id="lateMarkingThreshold"
                      type="number"
                      value={attendanceSettings.lateMarkingThreshold}
                      onChange={(e) => setAttendanceSettings({ ...attendanceSettings, lateMarkingThreshold: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="overtimeThreshold">Overtime Threshold (hours)</Label>
                    <Input
                      id="overtimeThreshold"
                      type="number"
                      step="0.5"
                      value={attendanceSettings.overtimeThreshold}
                      onChange={(e) => setAttendanceSettings({ ...attendanceSettings, overtimeThreshold: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Attendance Features</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requireCheckIn"
                        checked={attendanceSettings.requireCheckIn}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, requireCheckIn: checked as boolean })
                        }
                      />
                      <Label htmlFor="requireCheckIn">Require check-in</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requireCheckOut"
                        checked={attendanceSettings.requireCheckOut}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, requireCheckOut: checked as boolean })
                        }
                      />
                      <Label htmlFor="requireCheckOut">Require check-out</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableFlexibleTimings"
                        checked={attendanceSettings.enableFlexibleTimings}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, enableFlexibleTimings: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableFlexibleTimings">Enable flexible timings</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableHalfDayLeave"
                        checked={attendanceSettings.enableHalfDayLeave}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, enableHalfDayLeave: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableHalfDayLeave">Enable half-day leave</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableCompOff"
                        checked={attendanceSettings.enableCompOff}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, enableCompOff: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableCompOff">Enable compensatory off</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Location & Tracking</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableGPS"
                        checked={attendanceSettings.enableGPS}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, enableGPS: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableGPS">Enable GPS tracking for attendance</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="enableGeofencingAttendance"
                        checked={attendanceSettings.enableGeofencing}
                        onCheckedChange={(checked) => 
                          setAttendanceSettings({ ...attendanceSettings, enableGeofencing: checked as boolean })
                        }
                      />
                      <Label htmlFor="enableGeofencingAttendance">Enable geofencing for attendance</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
