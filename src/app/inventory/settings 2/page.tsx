'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  Settings,
  AlertTriangle,
  Calendar,
  ArrowRightLeft,
  Bell,
  Save,
  RefreshCw,
  Shield,
  Clock,
  DollarSign,
  Package,
  CheckCircle
} from 'lucide-react';

export default function InventorySettingsPage() {
  const [settings, setSettings] = useState({
    // Stock Alert Settings
    lowStockAlerts: true,
    alertThreshold: 20,
    alertRecipients: ['admin@company.com', 'manager@company.com'],
    
    // Expiry Settings
    expiryAlerts: true,
    alertDays: 30,
    autoDisposal: false,
    
    // Transfer Settings
    autoApproval: false,
    approvalThreshold: 10000,
    transferNotifications: true,
    
    // General Settings
    autoReorder: false,
    reorderLevel: 10,
    priceUpdateAlerts: true,
    stockCountReminders: true
  });

  const handleSettingChange = (key: string, value: Record<string, unknown>) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    // Save settings logic
    // Show success message
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚙️ Inventory Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">Configure inventory management preferences and alerts</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSaveSettings}>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>

        {/* Stock Alert Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Stock Alert Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="lowStockAlerts" className="text-base font-medium">Enable Low Stock Alerts</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Get notified when stock levels are low</p>
                </div>
                <Switch
                  id="lowStockAlerts"
                  checked={settings.lowStockAlerts}
                  onCheckedChange={(checked) => handleSettingChange('lowStockAlerts', checked)}
                />
              </div>
              
              <div>
                <Label htmlFor="alertThreshold">Alert Threshold (%)</Label>
                <Input
                  id="alertThreshold"
                  type="number"
                  value={settings.alertThreshold}
                  onChange={(e) => handleSettingChange('alertThreshold', parseInt(e.target.value))}
                  className="mt-1 w-32"
                  placeholder="20"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Alert when stock falls below this percentage of minimum stock
                </p>
              </div>
              
              <div>
                <Label htmlFor="alertRecipients">Alert Recipients</Label>
                <div className="mt-2 space-y-2">
                  {settings.alertRecipients.map((email, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Input
                        value={email}
                        onChange={(e) => {
                          const newRecipients = [...settings.alertRecipients];
                          newRecipients[index] = e.target.value;
                          handleSettingChange('alertRecipients', newRecipients);
                        }}
                        className="flex-1"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newRecipients = settings.alertRecipients.filter((_, i) => i !== index);
                          handleSettingChange('alertRecipients', newRecipients);
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newRecipients = [...settings.alertRecipients, ''];
                      handleSettingChange('alertRecipients', newRecipients);
                    }}
                  >
                    Add Recipient
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expiry Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Expiry Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="expiryAlerts" className="text-base font-medium">Enable Expiry Alerts</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Get notified when products are nearing expiry</p>
                </div>
                <Switch
                  id="expiryAlerts"
                  checked={settings.expiryAlerts}
                  onCheckedChange={(checked) => handleSettingChange('expiryAlerts', checked)}
                />
              </div>
              
              <div>
                <Label htmlFor="alertDays">Alert Days Before Expiry</Label>
                <Input
                  id="alertDays"
                  type="number"
                  value={settings.alertDays}
                  onChange={(e) => handleSettingChange('alertDays', parseInt(e.target.value))}
                  className="mt-1 w-32"
                  placeholder="30"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Number of days before expiry to send alerts
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="autoDisposal" className="text-base font-medium">Auto Dispose Expired Items</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Automatically dispose items after expiry date</p>
                </div>
                <Switch
                  id="autoDisposal"
                  checked={settings.autoDisposal}
                  onCheckedChange={(checked) => handleSettingChange('autoDisposal', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transfer Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ArrowRightLeft className="h-5 w-5 mr-2" />
              Transfer Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="autoApproval" className="text-base font-medium">Auto Approve Transfers</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Automatically approve transfers below threshold</p>
                </div>
                <Switch
                  id="autoApproval"
                  checked={settings.autoApproval}
                  onCheckedChange={(checked) => handleSettingChange('autoApproval', checked)}
                />
              </div>
              
              <div>
                <Label htmlFor="approvalThreshold">Approval Threshold (₹)</Label>
                <Input
                  id="approvalThreshold"
                  type="number"
                  value={settings.approvalThreshold}
                  onChange={(e) => handleSettingChange('approvalThreshold', parseInt(e.target.value))}
                  className="mt-1 w-32"
                  placeholder="10000"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Transfers below this value will be auto-approved
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="transferNotifications" className="text-base font-medium">Transfer Notifications</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Notify on transfer completion</p>
                </div>
                <Switch
                  id="transferNotifications"
                  checked={settings.transferNotifications}
                  onCheckedChange={(checked) => handleSettingChange('transferNotifications', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              General Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="autoReorder" className="text-base font-medium">Auto Reorder</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Automatically create purchase orders for low stock items</p>
                </div>
                <Switch
                  id="autoReorder"
                  checked={settings.autoReorder}
                  onCheckedChange={(checked) => handleSettingChange('autoReorder', checked)}
                />
              </div>
              
              <div>
                <Label htmlFor="reorderLevel">Default Reorder Level</Label>
                <Input
                  id="reorderLevel"
                  type="number"
                  value={settings.reorderLevel}
                  onChange={(e) => handleSettingChange('reorderLevel', parseInt(e.target.value))}
                  className="mt-1 w-32"
                  placeholder="10"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Default reorder level for new products
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="priceUpdateAlerts" className="text-base font-medium">Price Update Alerts</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Get notified when product prices are updated</p>
                </div>
                <Switch
                  id="priceUpdateAlerts"
                  checked={settings.priceUpdateAlerts}
                  onCheckedChange={(checked) => handleSettingChange('priceUpdateAlerts', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="stockCountReminders" className="text-base font-medium">Stock Count Reminders</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Send reminders for scheduled stock counts</p>
                </div>
                <Switch
                  id="stockCountReminders"
                  checked={settings.stockCountReminders}
                  onCheckedChange={(checked) => handleSettingChange('stockCountReminders', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    defaultValue="30"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                  <Input
                    id="maxLoginAttempts"
                    type="number"
                    defaultValue="5"
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auditLogging" className="text-base font-medium">Audit Logging</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Log all inventory operations for audit purposes</p>
                </div>
                <Switch
                  id="auditLogging"
                  defaultChecked={true}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                * All changes will be applied immediately after saving
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset to Defaults
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSaveSettings}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
