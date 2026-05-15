'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { 
  ArrowLeft,
  Settings,
  Save,
  Bell,
  Shield,
  BarChart3,
  Users
} from 'lucide-react'

export default function AdminSettingsPage() {
  const router = useRouter()
  const [settings, setSettings] = useState({
    notifications: true,
    autoApproval: false,
    emailReports: true,
    performanceAlerts: true,
    reviewReminders: true,
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/performance/admin')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Admin Settings</span>
              </div>
            </div>
            <button 
              onClick={() => {
                alert('Settings saved!')
                router.push('/performance/admin')
              }}
              className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Save Settings</span>
              <span className="sm:hidden">Save</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Notification Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-red-500" />
              Notification Settings
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-gray-400" />
                  <div>
                    <span className="font-medium text-sm sm:text-base">Enable Notifications</span>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Receive performance-related notifications</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) => setSettings({...settings, notifications: e.target.checked})}
                  className="w-5 h-5 text-red-500 rounded focus:ring-red-500"
                />
              </label>
              
              <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 cursor-pointer">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-gray-400" />
                  <div>
                    <span className="font-medium text-sm sm:text-base">Email Reports</span>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Automatically email performance reports</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.emailReports}
                  onChange={(e) => setSettings({...settings, emailReports: e.target.checked})}
                  className="w-5 h-5 text-red-500 rounded focus:ring-red-500"
                />
              </label>
              
              <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-gray-400" />
                  <div>
                    <span className="font-medium text-sm sm:text-base">Performance Alerts</span>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Alert on performance threshold breaches</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.performanceAlerts}
                  onChange={(e) => setSettings({...settings, performanceAlerts: e.target.checked})}
                  className="w-5 h-5 text-red-500 rounded focus:ring-red-500"
                />
              </label>
              
              <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <span className="font-medium text-sm sm:text-base">Review Reminders</span>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Send reminders for pending reviews</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.reviewReminders}
                  onChange={(e) => setSettings({...settings, reviewReminders: e.target.checked})}
                  className="w-5 h-5 text-red-500 rounded focus:ring-red-500"
                />
              </label>
            </div>
          </div>

          {/* System Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-red-500" />
              System Settings
            </h3>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-gray-400" />
                  <div>
                    <span className="font-medium text-sm sm:text-base">Auto-approve Reviews</span>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Automatically approve reviews meeting criteria</p>
                  </div>
                </div>
                <input 
                  type="checkbox"
                  checked={settings.autoApproval}
                  onChange={(e) => setSettings({...settings, autoApproval: e.target.checked})}
                  className="w-5 h-5 text-red-500 rounded focus:ring-red-500"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






