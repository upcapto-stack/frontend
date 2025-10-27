'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  Save, 
  Download,
  Upload,
  CheckCircle,
  AlertTriangle,
  Clock,
  DollarSign,
  Building,
  Bell,
  Shield,
  Star
} from 'lucide-react';

export default function ServiceSettings() {
  const [settings, setSettings] = useState({
    // General Settings
    serviceTypes: {
      maintenance: true,
      repair: true,
      installation: true,
      support: true,
      inspection: true
    },
    priorityLevels: {
      low: true,
      medium: true,
      high: true,
      critical: true,
      emergency: true
    },
    serviceStatus: {
      open: true,
      inProgress: true,
      completed: true,
      cancelled: true,
      onHold: true
    },
    
    // Notification Settings
    emailNotifications: {
      notifyOnTicketCreation: true,
      notifyOnTicketAssignment: true,
      notifyOnTicketCompletion: true,
      notifyOnScheduleChanges: true
    },
    smsNotifications: {
      notifyOnTicketCreation: false,
      notifyOnTicketAssignment: false,
      notifyOnTicketCompletion: false,
      notifyOnScheduleChanges: false
    }
  });

  const handleSaveSettings = () => {
  };

  const handleExportSettings = () => {
  };

  const handleImportSettings = () => {
  };

  const handleResetSettings = () => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Service Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure service system settings
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={handleExportSettings}>
              <Download className="mr-2 h-4 w-4" />
              Export Settings
            </Button>
            <Button variant="outline" onClick={handleImportSettings}>
              <Upload className="mr-2 h-4 w-4" />
              Import Settings
            </Button>
            <Button onClick={handleSaveSettings}>
              <Save className="mr-2 h-4 w-4" />
              Save Settings
            </Button>
          </div>
        </div>

        {/* General Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Settings className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">General Settings</h3>
          </div>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">Service Types</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {Object.entries(settings.serviceTypes).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`service-${key}`}
                      checked={value}
                      onChange={(e) => setSettings({
                        ...settings,
                        serviceTypes: {
                          ...settings.serviceTypes,
                          [key]: e.target.checked
                        }
                      })}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={`service-${key}`} className="text-sm font-medium capitalize">
                      {key}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Priority Levels</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {Object.entries(settings.priorityLevels).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`priority-${key}`}
                      checked={value}
                      onChange={(e) => setSettings({
                        ...settings,
                        priorityLevels: {
                          ...settings.priorityLevels,
                          [key]: e.target.checked
                        }
                      })}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={`priority-${key}`} className="text-sm font-medium capitalize">
                      {key}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Service Status</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {Object.entries(settings.serviceStatus).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`status-${key}`}
                      checked={value}
                      onChange={(e) => setSettings({
                        ...settings,
                        serviceStatus: {
                          ...settings.serviceStatus,
                          [key]: e.target.checked
                        }
                      })}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={`status-${key}`} className="text-sm font-medium capitalize">
                      {key}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Bell className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Notification Settings</h3>
          </div>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">Email Notifications</h4>
              <div className="space-y-3">
                {Object.entries(settings.emailNotifications).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id={`email-${key}`}
                      checked={value}
                      onChange={(e) => setSettings({
                        ...settings,
                        emailNotifications: {
                          ...settings.emailNotifications,
                          [key]: e.target.checked
                        }
                      })}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={`email-${key}`} className="text-sm font-medium">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">SMS Notifications</h4>
              <div className="space-y-3">
                {Object.entries(settings.smsNotifications).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id={`sms-${key}`}
                      checked={value}
                      onChange={(e) => setSettings({
                        ...settings,
                        smsNotifications: {
                          ...settings.smsNotifications,
                          [key]: e.target.checked
                        }
                      })}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={`sms-${key}`} className="text-sm font-medium">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* System Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold">System Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">System Version</span>
                <span className="text-sm font-bold">v2.1.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Updated</span>
                <span className="text-sm font-bold">2024-01-15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Database Status</span>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Services</span>
                <span className="text-sm font-bold">2,500</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Technicians</span>
                <span className="text-sm font-bold">150</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">System Health</span>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button onClick={handleSaveSettings} className="bg-green-600 hover:bg-green-700">
                <Save className="mr-2 h-4 w-4" />
                Save Settings
              </Button>
              <Button variant="outline" onClick={handleResetSettings}>
                <AlertTriangle className="mr-2 h-4 w-4" />
                Reset to Default
              </Button>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={handleExportSettings}>
                <Download className="mr-2 h-4 w-4" />
                Export Settings
              </Button>
              <Button variant="outline" onClick={handleImportSettings}>
                <Upload className="mr-2 h-4 w-4" />
                Import Settings
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
