'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { safeFetch } from '@/lib/api-utils'
import { 
  Shield, 
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Users,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  ChevronRight,
  Download,
  RefreshCw,
  FileText,
  Award,
  Clock,
  Settings,
  BarChart3,
  UserCheck,
  UserX,
  Clock3,
  AlertTriangle,
  FileCheck,
  Users2,
  Building2,
  Target,
  Activity,
  Bell,
  ArrowRight,
  Sliders,
  BookOpen,
  ClipboardList,
  ShieldCheck,
  AlertCircle as Alert,
  CheckCircle2,
  XCircle as XCircleIcon,
  Clock as ClockIcon,
  Save,
  X,
  Check,
  Upload,
  FileUp,
  Send,
  Calendar as CalendarIcon,
  User,
  Building,
  Target as TargetIcon,
  AlertTriangle as AlertTriangleIcon,
  ToggleLeft,
  ToggleRight,
  Minus,
  Plus as PlusIcon,
  Mail,
  MessageSquare,
  Phone,
  CheckSquare,
  Square,
  ArrowRight as ArrowRightIcon,
  TrendingDown,
  TrendingUp as TrendingUpIcon,
  BarChart,
  PieChart,
  LineChart,
  History,
  UserPlus,
  UserMinus,
  FileEdit,
  Trash2,
  Archive,
  ArchiveRestore as Unarchive,
  Printer,
  Share2,
  RotateCcw,
  Database,
  Server,
  Cloud,
  Lock,
  Unlock,
  Key,
  Shield as ShieldIcon
} from 'lucide-react'

export default function ComplianceSettingsPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [settings, setSettings] = useState({
    // General Settings
    defaultComplianceLevel: 'High',
    defaultAssignmentPeriod: 30,
    complianceThreshold: 80,
    
    // Email Notifications
    emailAssignmentNotifications: true,
    emailReminderNotifications: true,
    emailCompletionNotifications: true,
    emailOverdueNotifications: true,
    emailManagerNotifications: true,
    emailHrNotifications: true,
    
    // SMS Notifications
    smsAssignmentNotifications: false,
    smsReminderNotifications: false,
    smsCompletionNotifications: false,
    smsOverdueNotifications: false,
    
    // Automation Settings
    autoAssignNewEmployees: true,
    autoAssignByRole: true,
    autoAssignByDepartment: true,
    autoCompleteAfterDueDate: false,
    autoCompleteAfterTraining: true,
    autoCompleteAfterDocumentSigning: true
  })

  const [complianceLevels] = useState([
    'Critical', 'High', 'Medium', 'Low'
  ])

  const [assignmentPeriods] = useState([
    7, 14, 30, 60, 90, 180, 365
  ])

  const [complianceThresholds] = useState([
    70, 75, 80, 85, 90, 95, 100
  ])

  useEffect(() => {
    // Fetch settings from backend if available
    const fetchSettings = async () => {
      try {
        // Settings can be fetched from backend API if available
        // For now, using default settings
      } catch (error) {
        console.error('Error fetching settings:', error)
      }
    }

    fetchSettings()
  }, [])

  const handleSettingChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSaveSettings = async () => {
    setIsSaving(true)
    
    try {
      // Save settings to backend API
      const response = await fetch('/api/compliance/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(typeof window !== 'undefined' && {
            'Authorization': `Bearer ${localStorage.getItem('auth-token') || localStorage.getItem('access_token') || ''}`
          })
        },
        credentials: 'include',
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        alert('Settings saved successfully!')
      } else {
        throw new Error('Failed to save settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('An error occurred while saving settings')
    } finally {
      setIsSaving(false)
    }
  }

  const handleResetToDefaults = () => {
    setSettings({
      defaultComplianceLevel: 'High',
      defaultAssignmentPeriod: 30,
      complianceThreshold: 80,
      emailAssignmentNotifications: true,
      emailReminderNotifications: true,
      emailCompletionNotifications: true,
      emailOverdueNotifications: true,
      emailManagerNotifications: true,
      emailHrNotifications: true,
      smsAssignmentNotifications: false,
      smsReminderNotifications: false,
      smsCompletionNotifications: false,
      smsOverdueNotifications: false,
      autoAssignNewEmployees: true,
      autoAssignByRole: true,
      autoAssignByDepartment: true,
      autoCompleteAfterDueDate: false,
      autoCompleteAfterTraining: true,
      autoCompleteAfterDocumentSigning: true
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Compliance Settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/compliance" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Compliance</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">⚙️ Compliance Settings</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Configure compliance management settings</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleResetToDefaults}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset to Defaults
              </button>
              <Link href="/compliance">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* General Settings */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">General Settings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Default Compliance Level
              </label>
              <select
                value={settings.defaultComplianceLevel}
                onChange={(e) => handleSettingChange('defaultComplianceLevel', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {complianceLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Default Assignment Period
              </label>
              <select
                value={settings.defaultAssignmentPeriod}
                onChange={(e) => handleSettingChange('defaultAssignmentPeriod', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {assignmentPeriods.map((period) => (
                  <option key={period} value={period}>{period} days</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Compliance Threshold
              </label>
              <select
                value={settings.complianceThreshold}
                onChange={(e) => handleSettingChange('complianceThreshold', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {complianceThresholds.map((threshold) => (
                  <option key={threshold} value={threshold}>{threshold}% minimum compliance rate</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Email Notifications */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Email Notifications</h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailAssignmentNotifications"
                  checked={settings.emailAssignmentNotifications}
                  onChange={(e) => handleSettingChange('emailAssignmentNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="emailAssignmentNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send assignment notifications to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailReminderNotifications"
                  checked={settings.emailReminderNotifications}
                  onChange={(e) => handleSettingChange('emailReminderNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="emailReminderNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send reminder notifications to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailCompletionNotifications"
                  checked={settings.emailCompletionNotifications}
                  onChange={(e) => handleSettingChange('emailCompletionNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="emailCompletionNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send completion notifications to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailOverdueNotifications"
                  checked={settings.emailOverdueNotifications}
                  onChange={(e) => handleSettingChange('emailOverdueNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="emailOverdueNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send overdue notifications to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailManagerNotifications"
                  checked={settings.emailManagerNotifications}
                  onChange={(e) => handleSettingChange('emailManagerNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="emailManagerNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send compliance notifications to managers
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="emailHrNotifications"
                  checked={settings.emailHrNotifications}
                  onChange={(e) => handleSettingChange('emailHrNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="emailHrNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send compliance notifications to HR team
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* SMS Notifications */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">SMS Notifications</h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="smsAssignmentNotifications"
                  checked={settings.smsAssignmentNotifications}
                  onChange={(e) => handleSettingChange('smsAssignmentNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="smsAssignmentNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send assignment notifications via SMS to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="smsReminderNotifications"
                  checked={settings.smsReminderNotifications}
                  onChange={(e) => handleSettingChange('smsReminderNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="smsReminderNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send reminder notifications via SMS to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="smsCompletionNotifications"
                  checked={settings.smsCompletionNotifications}
                  onChange={(e) => handleSettingChange('smsCompletionNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="smsCompletionNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send completion notifications via SMS to employees
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="smsOverdueNotifications"
                  checked={settings.smsOverdueNotifications}
                  onChange={(e) => handleSettingChange('smsOverdueNotifications', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="smsOverdueNotifications" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Send overdue notifications via SMS to employees
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Automation Settings */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Automation Settings</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Auto-Assignment</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoAssignNewEmployees"
                    checked={settings.autoAssignNewEmployees}
                    onChange={(e) => handleSettingChange('autoAssignNewEmployees', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoAssignNewEmployees" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Auto-assign compliance to new employees
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoAssignByRole"
                    checked={settings.autoAssignByRole}
                    onChange={(e) => handleSettingChange('autoAssignByRole', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoAssignByRole" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Auto-assign compliance based on role
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoAssignByDepartment"
                    checked={settings.autoAssignByDepartment}
                    onChange={(e) => handleSettingChange('autoAssignByDepartment', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoAssignByDepartment" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Auto-assign compliance based on department
                  </label>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Auto-Compliance</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoCompleteAfterDueDate"
                    checked={settings.autoCompleteAfterDueDate}
                    onChange={(e) => handleSettingChange('autoCompleteAfterDueDate', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoCompleteAfterDueDate" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Auto-complete compliance after due date
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoCompleteAfterTraining"
                    checked={settings.autoCompleteAfterTraining}
                    onChange={(e) => handleSettingChange('autoCompleteAfterTraining', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoCompleteAfterTraining" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Auto-complete compliance after training completion
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoCompleteAfterDocumentSigning"
                    checked={settings.autoCompleteAfterDocumentSigning}
                    onChange={(e) => handleSettingChange('autoCompleteAfterDocumentSigning', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoCompleteAfterDocumentSigning" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Auto-complete compliance after document signing
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4">
          <button
            onClick={handleResetToDefaults}
            className="flex items-center space-x-2 px-6 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to Defaults
          </button>
          
          <Link href="/compliance">
            <button className="flex items-center space-x-2 px-6 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
              <X className="w-4 h-4" />
              Cancel
            </button>
          </Link>
          
          <button
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="flex items-center space-x-2 px-6 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Settings</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
