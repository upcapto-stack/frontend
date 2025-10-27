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

export default function CPPSettings() {
  const [settings, setSettings] = useState({
    // General Settings
    employeeRate: 12,
    employerRate: 12,
    totalRate: 24,
    accountNumber: '',
    bankName: '',
    branch: '',
    
    // Processing Settings
    autoProcessContributions: true,
    autoGenerateStatements: true,
    autoTransferFunds: false,
    
    // Notification Settings
    notifyOnContributionProcessing: true,
    notifyOnStatementGeneration: true,
    notifyOnTransferCompletion: true,
    notifyOnBalanceUpdates: true,
    
    // SMS Notifications
    smsOnContributionProcessing: false,
    smsOnStatementGeneration: false,
    smsOnTransferCompletion: false,
    smsOnBalanceUpdates: false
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
            <h1 className="text-3xl font-bold">CPP Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure CPP system settings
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
              <h4 className="font-medium mb-3">CPP Contribution Rate</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Employee Rate
                  </label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      value={settings.employeeRate}
                      onChange={(e) => setSettings({...settings, employeeRate: parseInt(e.target.value)})}
                      className="w-24"
                    />
                    <span>%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Employer Rate
                  </label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      value={settings.employerRate}
                      onChange={(e) => setSettings({...settings, employerRate: parseInt(e.target.value)})}
                      className="w-24"
                    />
                    <span>%</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Total Rate
                  </label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      value={settings.totalRate}
                      onChange={(e) => setSettings({...settings, totalRate: parseInt(e.target.value)})}
                      className="w-24"
                      disabled
                    />
                    <span>%</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">CPP Account Settings</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Account Number
                  </label>
                  <Input
                    placeholder="Enter account number"
                    value={settings.accountNumber}
                    onChange={(e) => setSettings({...settings, accountNumber: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bank Name
                  </label>
                  <Input
                    placeholder="Enter bank name"
                    value={settings.bankName}
                    onChange={(e) => setSettings({...settings, bankName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Branch
                  </label>
                  <Input
                    placeholder="Enter branch"
                    value={settings.branch}
                    onChange={(e) => setSettings({...settings, branch: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Processing Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoProcessContributions"
                    checked={settings.autoProcessContributions}
                    onChange={(e) => setSettings({...settings, autoProcessContributions: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="autoProcessContributions" className="text-sm font-medium">
                    Auto-process contributions
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoGenerateStatements"
                    checked={settings.autoGenerateStatements}
                    onChange={(e) => setSettings({...settings, autoGenerateStatements: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="autoGenerateStatements" className="text-sm font-medium">
                    Auto-generate statements
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoTransferFunds"
                    checked={settings.autoTransferFunds}
                    onChange={(e) => setSettings({...settings, autoTransferFunds: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="autoTransferFunds" className="text-sm font-medium">
                    Auto-transfer funds
                  </label>
                </div>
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
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="notifyOnContributionProcessing"
                    checked={settings.notifyOnContributionProcessing}
                    onChange={(e) => setSettings({...settings, notifyOnContributionProcessing: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="notifyOnContributionProcessing" className="text-sm font-medium">
                    Notify on contribution processing
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="notifyOnStatementGeneration"
                    checked={settings.notifyOnStatementGeneration}
                    onChange={(e) => setSettings({...settings, notifyOnStatementGeneration: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="notifyOnStatementGeneration" className="text-sm font-medium">
                    Notify on statement generation
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="notifyOnTransferCompletion"
                    checked={settings.notifyOnTransferCompletion}
                    onChange={(e) => setSettings({...settings, notifyOnTransferCompletion: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="notifyOnTransferCompletion" className="text-sm font-medium">
                    Notify on transfer completion
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="notifyOnBalanceUpdates"
                    checked={settings.notifyOnBalanceUpdates}
                    onChange={(e) => setSettings({...settings, notifyOnBalanceUpdates: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="notifyOnBalanceUpdates" className="text-sm font-medium">
                    Notify on balance updates
                  </label>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">SMS Notifications</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="smsOnContributionProcessing"
                    checked={settings.smsOnContributionProcessing}
                    onChange={(e) => setSettings({...settings, smsOnContributionProcessing: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="smsOnContributionProcessing" className="text-sm font-medium">
                    Notify on contribution processing
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="smsOnStatementGeneration"
                    checked={settings.smsOnStatementGeneration}
                    onChange={(e) => setSettings({...settings, smsOnStatementGeneration: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="smsOnStatementGeneration" className="text-sm font-medium">
                    Notify on statement generation
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="smsOnTransferCompletion"
                    checked={settings.smsOnTransferCompletion}
                    onChange={(e) => setSettings({...settings, smsOnTransferCompletion: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="smsOnTransferCompletion" className="text-sm font-medium">
                    Notify on transfer completion
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="smsOnBalanceUpdates"
                    checked={settings.smsOnBalanceUpdates}
                    onChange={(e) => setSettings({...settings, smsOnBalanceUpdates: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="smsOnBalanceUpdates" className="text-sm font-medium">
                    Notify on balance updates
                  </label>
                </div>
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
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</span>
                <span className="text-sm font-bold">1,500</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Active CPP</span>
                <span className="text-sm font-bold">1,200</span>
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
