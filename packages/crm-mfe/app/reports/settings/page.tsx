'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Settings,
  Bell,
  Mail,
  MessageSquare,
  Shield,
  Lock,
  Key,
  CheckCircle,
  Database,
  Activity,
  Clock,
  Users,
  FileText,
  Download,
  Upload,
  RefreshCw,
  Save
} from 'lucide-react'

export default function AnalyticsSettings() {
  const router = useRouter()
  const [updateFrequency, setUpdateFrequency] = useState('real-time')
  const [dataRetention, setDataRetention] = useState('12months')
  const [defaultFormat, setDefaultFormat] = useState('pdf')
  const [defaultFrequency, setDefaultFrequency] = useState('weekly')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Settings className="h-7 w-7 text-blue-600" />
                ⚙️ Analytics Settings
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Configure Analytics & Reporting Settings
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset to Default
              </Button>
              <Button size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push('/reports')}>
                Back to Reports
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* General Settings */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">GENERAL SETTINGS</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Analytics Configuration</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Analytics Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Analytics Dashboard"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Active</option>
                      <option>Inactive</option>
                      <option>Maintenance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Analytics Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter description"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="Comprehensive analytics dashboard for tracking business metrics and performance"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Update Frequency
                    </label>
                    <select 
                      value={updateFrequency}
                      onChange={(e) => setUpdateFrequency(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="real-time">Real-time</option>
                      <option value="5min">Every 5 minutes</option>
                      <option value="15min">Every 15 minutes</option>
                      <option value="hourly">Hourly</option>
                      <option value="daily">Daily</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Data Retention
                    </label>
                    <select 
                      value={dataRetention}
                      onChange={(e) => setDataRetention(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="3months">3 months</option>
                      <option value="6months">6 months</option>
                      <option value="12months">12 months</option>
                      <option value="24months">24 months</option>
                      <option value="unlimited">Unlimited</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Data Sources</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Sales Data</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Customer Data</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Inventory Data</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Marketing Data</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Performance Data</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Financial Data</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Report Settings */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">REPORT SETTINGS</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Report Configuration</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Format
                    </label>
                    <select 
                      value={defaultFormat}
                      onChange={(e) => setDefaultFormat(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                      <option value="csv">CSV</option>
                      <option value="json">JSON</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Frequency
                    </label>
                    <select 
                      value={defaultFrequency}
                      onChange={(e) => setDefaultFrequency(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-900">☑️ Auto-generate</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-900">☑️ Email Reports</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report Templates
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select templates</option>
                    <option>Executive Summary</option>
                    <option>Detailed Analysis</option>
                    <option>Performance Dashboard</option>
                    <option>Financial Overview</option>
                    <option>Custom Template</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Notification Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-900">☑️ Email Notifications</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <MessageSquare className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-900">☑️ SMS Notifications</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Bell className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-900">☑️ Push Notifications</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Report Ready</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Export Complete</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-900">☑️ Error Alerts</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">SECURITY SETTINGS</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Access Control</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Users className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-900">☑️ Role-based Access</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Lock className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-900">☑️ Data Encryption</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Activity className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-900">☑️ Audit Logging</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Shield className="h-4 w-4 text-orange-600" />
                  <span className="text-sm text-gray-900">☑️ IP Restrictions</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Clock className="h-4 w-4 text-red-600" />
                  <span className="text-sm text-gray-900">☑️ Session Timeout</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <Key className="h-4 w-4 text-indigo-600" />
                  <span className="text-sm text-gray-900">☑️ Two-factor Auth</span>
                </label>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Data Protection</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-blue-900 mb-1">Encryption Standards</h4>
                      <p className="text-sm text-blue-800">
                        All data is encrypted at rest using AES-256 encryption and in transit using TLS 1.3. 
                        Encryption keys are rotated every 90 days for maximum security.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-green-900 mb-1">Compliance</h4>
                      <p className="text-sm text-green-800">
                        Our analytics system is compliant with GDPR, CCPA, SOC 2, and ISO 27001 standards. 
                        Regular security audits are conducted quarterly.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Database className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-purple-900 mb-1">Backup & Recovery</h4>
                      <p className="text-sm text-purple-800">
                        Automated daily backups with 30-day retention. Point-in-time recovery available. 
                        Disaster recovery plan with 99.9% uptime SLA.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Settings */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">PERFORMANCE SETTINGS</h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cache Duration
                </label>
                <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>5 minutes</option>
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>No cache</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Records Per Page
                </label>
                <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>25</option>
                  <option>50</option>
                  <option>100</option>
                  <option>200</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-gray-900">Enable Query Optimization</span>
              </label>
              <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-gray-900">Enable Lazy Loading</span>
              </label>
            </div>
          </div>
        </div>

        {/* Save Settings Button */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-center">
            <Button size="lg" className="px-12">
              <Save className="h-5 w-5 mr-2" />
              SAVE SETTINGS
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

