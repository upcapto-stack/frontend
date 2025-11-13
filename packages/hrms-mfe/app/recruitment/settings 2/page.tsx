'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ChevronRight,
  Save,
  Edit,
  Plus,
  Minus,
  X,
  Mail,
  MessageSquare,
  Settings,
  AlertCircle,
  CheckCircle,
  Clock,
  Calendar,
  Users,
  FileText,
  Send,
  Download,
  Upload,
  RefreshCw,
  Eye,
  Trash2,
  Copy,
  ExternalLink
} from 'lucide-react'

export default function RecruitmentSettingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('email-templates')
  
  const [emailTemplates, setEmailTemplates] = useState([
    {
      id: 1,
      name: 'Application Acknowledgment',
      subject: 'Thank you for your application - {{job_title}}',
      status: 'active',
      lastModified: '2024-01-15',
      usage: 45
    },
    {
      id: 2,
      name: 'Interview Invitation',
      subject: 'Interview Invitation - {{job_title}} at {{company_name}}',
      status: 'active',
      lastModified: '2024-01-14',
      usage: 28
    },
    {
      id: 3,
      name: 'Offer Letter',
      subject: 'Job Offer - {{job_title}} at {{company_name}}',
      status: 'active',
      lastModified: '2024-01-13',
      usage: 8
    },
    {
      id: 4,
      name: 'Rejection Letter',
      subject: 'Application Update - {{job_title}}',
      status: 'active',
      lastModified: '2024-01-12',
      usage: 40
    },
    {
      id: 5,
      name: 'Welcome Email',
      subject: 'Welcome to {{company_name}} - {{job_title}}',
      status: 'active',
      lastModified: '2024-01-11',
      usage: 12
    }
  ])

  const [smsTemplates, setSmsTemplates] = useState([
    {
      id: 1,
      name: 'Interview Reminder',
      message: 'Reminder: Your interview for {{job_title}} is scheduled for {{interview_date}} at {{interview_time}}. Good luck!',
      status: 'active',
      lastModified: '2024-01-15',
      usage: 25
    },
    {
      id: 2,
      name: 'Application Update',
      message: 'Your application for {{job_title}} has been updated. Check your email for details.',
      status: 'active',
      lastModified: '2024-01-14',
      usage: 45
    },
    {
      id: 3,
      name: 'Offer Confirmation',
      message: 'Congratulations! You have been selected for {{job_title}}. Please check your email for the offer letter.',
      status: 'active',
      lastModified: '2024-01-13',
      usage: 8
    }
  ])

  const [workflowConfig, setWorkflowConfig] = useState({
    autoScreening: {
      enabled: true,
      criteria: [
        { field: 'experience', operator: '>=', value: '3', required: true },
        { field: 'education', operator: 'contains', value: 'Bachelor', required: true },
        { field: 'location', operator: 'equals', value: 'Mumbai', required: false }
      ]
    },
    interviewRounds: {
      defaultRounds: 2,
      maxRounds: 4,
      roundTypes: ['Technical', 'HR', 'Management', 'Final']
    },
    approvalWorkflow: {
      enabled: true,
      approvers: ['HR Manager', 'Hiring Manager', 'Department Head'],
      autoApprove: false
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      slackNotifications: false,
      reminderSettings: {
        interview24Hours: true,
        interview2Hours: true,
        applicationDeadline: true
      }
    }
  })

  const [reportingSettings, setReportingSettings] = useState({
    frequency: 'weekly',
    recipients: ['hr@lenstrack.com', 'admin@lenstrack.com'],
    includeMetrics: {
      applications: true,
      interviews: true,
      hires: true,
      timeToHire: true,
      sourceEffectiveness: true,
      departmentAnalysis: true
    },
    customReports: [
      {
        name: 'Monthly Recruitment Report',
        schedule: 'monthly',
        recipients: ['hr@lenstrack.com'],
        metrics: ['applications', 'interviews', 'hires', 'timeToHire']
      },
      {
        name: 'Weekly Interview Schedule',
        schedule: 'weekly',
        recipients: ['hr@lenstrack.com', 'managers@lenstrack.com'],
        metrics: ['interviews', 'schedules']
      }
    ]
  })

  const [tabs] = useState([
    { id: 'email-templates', label: 'Email Templates', icon: Mail },
    { id: 'sms-templates', label: 'SMS Templates', icon: MessageSquare },
    { id: 'workflow', label: 'Workflow Configuration', icon: Settings },
    { id: 'notifications', label: 'Notification Settings', icon: AlertCircle },
    { id: 'reporting', label: 'Reporting Settings', icon: FileText }
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSaving(false)
    alert('Settings saved successfully')
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      case 'draft': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Settings...</p>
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
              <Link href="/recruitment" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Recruitment</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-slate-600 rounded-xl flex items-center justify-center">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Recruitment Settings</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Configure recruitment process and templates</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6 mb-6">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Email Templates Tab */}
        {activeTab === 'email-templates' && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Email Templates</h3>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Template
              </button>
            </div>
            
            <div className="space-y-4">
              {emailTemplates.map((template) => (
                <div key={template.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">{template.name}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{template.subject}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Last modified: {template.lastModified} • Used {template.usage} times</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(template.status)}`}>
                      {template.status}
                    </span>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Preview">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Copy">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SMS Templates Tab */}
        {activeTab === 'sms-templates' && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">SMS Templates</h3>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Template
              </button>
            </div>
            
            <div className="space-y-4">
              {smsTemplates.map((template) => (
                <div key={template.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">{template.name}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{template.message}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Last modified: {template.lastModified} • Used {template.usage} times</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(template.status)}`}>
                      {template.status}
                    </span>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Preview">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Copy">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workflow Configuration Tab */}
        {activeTab === 'workflow' && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Workflow Configuration</h3>
            
            <div className="space-y-6">
              {/* Auto-screening Rules */}
              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Auto-screening Rules</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={workflowConfig.autoScreening.enabled}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          autoScreening: { ...prev.autoScreening, enabled: e.target.checked }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable Auto-screening</span>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Configure Rules</button>
                  </div>
                  
                  <div className="space-y-2">
                    {workflowConfig.autoScreening.criteria.map((criteria, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <span className="text-slate-600 dark:text-slate-400">{criteria.field}</span>
                        <span className="text-slate-600 dark:text-slate-400">{criteria.operator}</span>
                        <span className="text-slate-600 dark:text-slate-400">"{criteria.value}"</span>
                        {criteria.required && (
                          <span className="text-red-500 text-xs">(Required)</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interview Rounds */}
              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Interview Rounds</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Default Rounds</label>
                      <input
                        type="number"
                        value={workflowConfig.interviewRounds.defaultRounds}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          interviewRounds: { ...prev.interviewRounds, defaultRounds: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Max Rounds</label>
                      <input
                        type="number"
                        value={workflowConfig.interviewRounds.maxRounds}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          interviewRounds: { ...prev.interviewRounds, maxRounds: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Approval Workflow */}
              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Approval Workflow</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={workflowConfig.approvalWorkflow.enabled}
                          onChange={(e) => setWorkflowConfig(prev => ({
                            ...prev,
                            approvalWorkflow: { ...prev.approvalWorkflow, enabled: e.target.checked }
                          }))}
                          className="rounded border-slate-300 dark:border-slate-600"
                        />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable Approval Workflow</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={workflowConfig.approvalWorkflow.autoApprove}
                          onChange={(e) => setWorkflowConfig(prev => ({
                            ...prev,
                            approvalWorkflow: { ...prev.approvalWorkflow, autoApprove: e.target.checked }
                          }))}
                          className="rounded border-slate-300 dark:border-slate-600"
                        />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Auto-approve for certain roles</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notification Settings Tab */}
        {activeTab === 'notifications' && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Notification Settings</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Notification Channels</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={workflowConfig.notifications.emailNotifications}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, emailNotifications: e.target.checked }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Notifications</span>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={workflowConfig.notifications.smsNotifications}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, smsNotifications: e.target.checked }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <div className="flex items-center space-x-2">
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">SMS Notifications</span>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={workflowConfig.notifications.slackNotifications}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, slackNotifications: e.target.checked }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <div className="flex items-center space-x-2">
                        <ExternalLink className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Slack Notifications</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Reminder Settings</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={workflowConfig.notifications.reminderSettings.interview24Hours}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          notifications: {
                            ...prev.notifications,
                            reminderSettings: {
                              ...prev.notifications.reminderSettings,
                              interview24Hours: e.target.checked
                            }
                          }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Interview reminder 24 hours before</span>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={workflowConfig.notifications.reminderSettings.interview2Hours}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          notifications: {
                            ...prev.notifications,
                            reminderSettings: {
                              ...prev.notifications.reminderSettings,
                              interview2Hours: e.target.checked
                            }
                          }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Interview reminder 2 hours before</span>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={workflowConfig.notifications.reminderSettings.applicationDeadline}
                        onChange={(e) => setWorkflowConfig(prev => ({
                          ...prev,
                          notifications: {
                            ...prev.notifications,
                            reminderSettings: {
                              ...prev.notifications.reminderSettings,
                              applicationDeadline: e.target.checked
                            }
                          }
                        }))}
                        className="rounded border-slate-300 dark:border-slate-600"
                      />
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Application deadline reminders</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reporting Settings Tab */}
        {activeTab === 'reporting' && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Reporting Settings</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Report Frequency</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Frequency</label>
                      <select
                        value={reportingSettings.frequency}
                        onChange={(e) => setReportingSettings(prev => ({ ...prev, frequency: e.target.value }))}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Recipients</label>
                      <input
                        type="text"
                        value={reportingSettings.recipients.join(', ')}
                        onChange={(e) => setReportingSettings(prev => ({ 
                          ...prev, 
                          recipients: e.target.value.split(',').map(email => email.trim())
                        }))}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                        placeholder="hr@lenstrack.com, admin@lenstrack.com"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Include Metrics</h4>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(reportingSettings.includeMetrics).map(([metric, enabled]) => (
                      <label key={metric} className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={(e) => setReportingSettings(prev => ({
                            ...prev,
                            includeMetrics: { ...prev.includeMetrics, [metric]: e.target.checked }
                          }))}
                          className="rounded border-slate-300 dark:border-slate-600"
                        />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                          {metric.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-slate-900 dark:text-white mb-4">Custom Reports</h4>
                <div className="space-y-3">
                  {reportingSettings.customReports.map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <div>
                        <h5 className="font-medium text-slate-900 dark:text-white">{report.name}</h5>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Schedule: {report.schedule} • Recipients: {report.recipients.length}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium">
                    <Plus className="w-4 h-4" />
                    <span>Add Custom Report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
