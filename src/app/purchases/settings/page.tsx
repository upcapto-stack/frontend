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

export default function PurchaseSettings() {
  const [settings, setSettings] = useState({
    // General Settings
    requireApproval: true,
    approvalThreshold: 10000,
    dailyLimit: 50000,
    monthlyLimit: 500000,
    perUserLimit: 25000,
    
    // Notification Settings
    notifyOnCreation: true,
    notifyOnApproval: true,
    notifyOnReceipt: true,
    notifyOnPayment: true,
    
    // Vendor Settings
    requireVendorApproval: true,
    requireVendorChangeApproval: true,
    requireVendorDeactivationApproval: true,
    enableVendorRating: true,
    autoRateVendors: true,
    requireManualRating: false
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
            <h1 className="text-3xl font-bold">Purchase Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure purchase management settings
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
              <h4 className="font-medium mb-3">Approval Workflow</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="requireApproval"
                    checked={settings.requireApproval}
                    onChange={(e) => setSettings({...settings, requireApproval: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="requireApproval" className="text-sm font-medium">
                    Require approval for all purchases
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="approvalThreshold"
                    checked={!settings.requireApproval}
                    onChange={(e) => setSettings({...settings, requireApproval: !e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="approvalThreshold" className="text-sm font-medium">
                    Require approval for purchases above threshold
                  </label>
                </div>
                {!settings.requireApproval && (
                  <div className="ml-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Threshold Amount
                    </label>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <Input
                        type="number"
                        placeholder="Enter threshold amount"
                        value={settings.approvalThreshold}
                        onChange={(e) => setSettings({...settings, approvalThreshold: parseInt(e.target.value)})}
                        className="w-48"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Purchase Limits</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Daily Limit
                  </label>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <Input
                      type="number"
                      placeholder="Enter daily limit"
                      value={settings.dailyLimit}
                      onChange={(e) => setSettings({...settings, dailyLimit: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Monthly Limit
                  </label>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <Input
                      type="number"
                      placeholder="Enter monthly limit"
                      value={settings.monthlyLimit}
                      onChange={(e) => setSettings({...settings, monthlyLimit: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Per User Limit
                  </label>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <Input
                      type="number"
                      placeholder="Enter per user limit"
                      value={settings.perUserLimit}
                      onChange={(e) => setSettings({...settings, perUserLimit: parseInt(e.target.value)})}
                    />
                  </div>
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
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="notifyOnCreation"
                checked={settings.notifyOnCreation}
                onChange={(e) => setSettings({...settings, notifyOnCreation: e.target.checked})}
                className="rounded border-gray-300"
              />
              <label htmlFor="notifyOnCreation" className="text-sm font-medium">
                Notify on purchase order creation
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="notifyOnApproval"
                checked={settings.notifyOnApproval}
                onChange={(e) => setSettings({...settings, notifyOnApproval: e.target.checked})}
                className="rounded border-gray-300"
              />
              <label htmlFor="notifyOnApproval" className="text-sm font-medium">
                Notify on purchase order approval
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="notifyOnReceipt"
                checked={settings.notifyOnReceipt}
                onChange={(e) => setSettings({...settings, notifyOnReceipt: e.target.checked})}
                className="rounded border-gray-300"
              />
              <label htmlFor="notifyOnReceipt" className="text-sm font-medium">
                Notify on goods receipt
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="notifyOnPayment"
                checked={settings.notifyOnPayment}
                onChange={(e) => setSettings({...settings, notifyOnPayment: e.target.checked})}
                className="rounded border-gray-300"
              />
              <label htmlFor="notifyOnPayment" className="text-sm font-medium">
                Notify on payment made
              </label>
            </div>
          </div>
        </Card>

        {/* Vendor Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Vendor Settings</h3>
          </div>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">Vendor Approval</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="requireVendorApproval"
                    checked={settings.requireVendorApproval}
                    onChange={(e) => setSettings({...settings, requireVendorApproval: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="requireVendorApproval" className="text-sm font-medium">
                    Require approval for new vendors
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="requireVendorChangeApproval"
                    checked={settings.requireVendorChangeApproval}
                    onChange={(e) => setSettings({...settings, requireVendorChangeApproval: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="requireVendorChangeApproval" className="text-sm font-medium">
                    Require approval for vendor changes
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="requireVendorDeactivationApproval"
                    checked={settings.requireVendorDeactivationApproval}
                    onChange={(e) => setSettings({...settings, requireVendorDeactivationApproval: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="requireVendorDeactivationApproval" className="text-sm font-medium">
                    Require approval for vendor deactivation
                  </label>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Vendor Rating</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="enableVendorRating"
                    checked={settings.enableVendorRating}
                    onChange={(e) => setSettings({...settings, enableVendorRating: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="enableVendorRating" className="text-sm font-medium">
                    Enable vendor rating system
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="autoRateVendors"
                    checked={settings.autoRateVendors}
                    onChange={(e) => setSettings({...settings, autoRateVendors: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="autoRateVendors" className="text-sm font-medium">
                    Auto-rate vendors based on performance
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="requireManualRating"
                    checked={settings.requireManualRating}
                    onChange={(e) => setSettings({...settings, requireManualRating: e.target.checked})}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="requireManualRating" className="text-sm font-medium">
                    Require manual vendor rating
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
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Vendors</span>
                <span className="text-sm font-bold">150</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Orders</span>
                <span className="text-sm font-bold">1,250</span>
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
