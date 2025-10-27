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
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Database,
  FileText,
  Users,
  Pill,
  Activity
} from 'lucide-react';

export default function PrescriptionSettings() {
  const [settings, setSettings] = useState({
    prescriptionValidity: 30,
    refillLimits: 3,
    requireApproval: true,
    requireApprovalControlled: true,
    requireApprovalHighDose: true,
    enableInteractionCheck: true,
    blockCriticalInteractions: true,
    warnModerateInteractions: true,
    interactionDatabase: 'FDA'
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSaveSettings = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };

  const handleSettingChange = (key: string, value: Record<string, unknown>) => {
    setSettings({ ...settings, [key]: value });
  };

  const interactionDatabases = [
    'FDA',
    'WHO',
    'Custom',
    'Local'
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure prescription management settings
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Export Settings
            </Button>
            <Button onClick={handleSaveSettings} disabled={isSaving}>
              {isSaving ? (
                <>
                  <Activity className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </div>

        {/* General Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Settings className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">General Settings</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prescription Validity (Days)
              </label>
              <Input
                type="number"
                value={settings.prescriptionValidity}
                onChange={(e) => handleSettingChange('prescriptionValidity', parseInt(e.target.value))}
                min="1"
                max="365"
              />
              <p className="text-xs text-gray-500 mt-1">Number of days a prescription remains valid</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Refill Limits
              </label>
              <Input
                type="number"
                value={settings.refillLimits}
                onChange={(e) => handleSettingChange('refillLimits', parseInt(e.target.value))}
                min="0"
                max="10"
              />
              <p className="text-xs text-gray-500 mt-1">Maximum number of refills allowed</p>
            </div>
          </div>
        </Card>

        {/* Approval Workflow Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Approval Workflow</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <p className="font-medium">Require approval for all prescriptions</p>
                <p className="text-sm text-gray-500">All prescriptions must be approved before dispensing</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.requireApproval}
                  onChange={(e) => handleSettingChange('requireApproval', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <p className="font-medium">Require approval for controlled substances</p>
                <p className="text-sm text-gray-500">Controlled substances require additional approval</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.requireApprovalControlled}
                  onChange={(e) => handleSettingChange('requireApprovalControlled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <p className="font-medium">Require approval for high-dose medications</p>
                <p className="text-sm text-gray-500">High-dose medications require additional approval</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.requireApprovalHighDose}
                  onChange={(e) => handleSettingChange('requireApprovalHighDose', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </Card>

        {/* Drug Interaction Settings */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <h3 className="text-lg font-semibold">Drug Interaction Settings</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <p className="font-medium">Enable automatic interaction checking</p>
                <p className="text-sm text-gray-500">Automatically check for drug interactions when creating prescriptions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.enableInteractionCheck}
                  onChange={(e) => handleSettingChange('enableInteractionCheck', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <p className="font-medium">Block prescriptions with critical interactions</p>
                <p className="text-sm text-gray-500">Prevent dispensing of medications with critical interactions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.blockCriticalInteractions}
                  onChange={(e) => handleSettingChange('blockCriticalInteractions', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <p className="font-medium">Warn about moderate interactions</p>
                <p className="text-sm text-gray-500">Show warnings for moderate drug interactions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.warnModerateInteractions}
                  onChange={(e) => handleSettingChange('warnModerateInteractions', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Interaction Database
              </label>
              <select
                value={settings.interactionDatabase}
                onChange={(e) => handleSettingChange('interactionDatabase', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {interactionDatabases.map((database) => (
                  <option key={database} value={database}>{database}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Select the drug interaction database to use</p>
            </div>
          </div>
        </Card>

        {/* System Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Database className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">System Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Prescription System</h4>
              <div className="space-y-1 text-sm">
                <p>Version: 2.1.0</p>
                <p>Last Updated: 2024-01-15</p>
                <p>Database: PostgreSQL 13.7</p>
                <p>Status: Active</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Interaction Database</h4>
              <div className="space-y-1 text-sm">
                <p>Provider: FDA</p>
                <p>Last Sync: 2024-01-15</p>
                <p>Records: 1,245,678</p>
                <p>Status: Up to Date</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Security</h4>
              <div className="space-y-1 text-sm">
                <p>Encryption: AES-256</p>
                <p>Audit Log: Enabled</p>
                <p>Access Control: Role-based</p>
                <p>Compliance: HIPAA</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Settings */}
        <div className="flex items-center justify-end space-x-4">
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Export Settings
          </Button>
          <Button onClick={handleSaveSettings} disabled={isSaving}>
            {isSaving ? (
              <>
                <Activity className="mr-2 h-4 w-4 animate-spin" />
                Saving Settings...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Settings
              </>
            )}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
