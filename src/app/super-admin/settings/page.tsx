'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Shield, 
  Database,
  Globe,
  Mail,
  Bell,
  Key,
  Server,
  Cloud,
  Lock
} from 'lucide-react';

export default function SuperAdminSettings() {
  const [settings, setSettings] = useState({
    platformName: 'ETELIOS ERP',
    platformUrl: 'https://etelios.com',
    adminEmail: 'admin@etelios.com',
    supportEmail: 'support@etelios.com',
    maxCompanies: 1000,
    maxUsersPerCompany: 500,
    systemMaintenance: false,
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    sslEnabled: true,
    backupEnabled: true,
    monitoringEnabled: true
  });

  const handleSave = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Settings saved successfully!');
    } catch (error) {
      alert('Failed to save settings');
    }
  };

  const handleReset = () => {
    setSettings({
      platformName: 'ETELIOS ERP',
      platformUrl: 'https://etelios.com',
      adminEmail: 'admin@etelios.com',
      supportEmail: 'support@etelios.com',
      maxCompanies: 1000,
      maxUsersPerCompany: 500,
      systemMaintenance: false,
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: true,
      sslEnabled: true,
      backupEnabled: true,
      monitoringEnabled: true
    });
    alert('Settings reset to defaults');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">⚙️ Platform Settings</h1>
          <p className="text-gray-600 mt-2">Configure platform-wide settings and preferences</p>
        </div>

        {/* General Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🌐 General Settings</CardTitle>
            <CardDescription>Basic platform configuration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform Name
                  </label>
                  <Input
                    value={settings.platformName}
                    onChange={(e) => setSettings({...settings, platformName: e.target.value})}
                    placeholder="Enter platform name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform URL
                  </label>
                  <Input
                    value={settings.platformUrl}
                    onChange={(e) => setSettings({...settings, platformUrl: e.target.value})}
                    placeholder="https://your-platform.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Admin Email
                  </label>
                  <Input
                    value={settings.adminEmail}
                    onChange={(e) => setSettings({...settings, adminEmail: e.target.value})}
                    placeholder="admin@your-platform.com"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Support Email
                  </label>
                  <Input
                    value={settings.supportEmail}
                    onChange={(e) => setSettings({...settings, supportEmail: e.target.value})}
                    placeholder="support@your-platform.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Companies
                  </label>
                  <Input
                    type="number"
                    value={settings.maxCompanies}
                    onChange={(e) => setSettings({...settings, maxCompanies: parseInt(e.target.value)})}
                    placeholder="1000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Users per Company
                  </label>
                  <Input
                    type="number"
                    value={settings.maxUsersPerCompany}
                    onChange={(e) => setSettings({...settings, maxUsersPerCompany: parseInt(e.target.value)})}
                    placeholder="500"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🔒 Security Settings</CardTitle>
            <CardDescription>Platform security and access control</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span className="font-semibold text-green-800">SSL/TLS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">SSL Enabled</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {settings.sslEnabled ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Key className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">API Keys</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Keys</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">12</Badge>
                </div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="h-5 w-5 text-purple-600" />
                  <span className="font-semibold text-purple-800">Access Control</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">RBAC Enabled</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🔔 Notification Settings</CardTitle>
            <CardDescription>Configure notification preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Email Notifications</div>
                    <div className="text-sm text-gray-500">System alerts and updates</div>
                  </div>
                </div>
                <Button
                  variant={settings.emailNotifications ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSettings({...settings, emailNotifications: !settings.emailNotifications})}
                >
                  {settings.emailNotifications ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium">SMS Notifications</div>
                    <div className="text-sm text-gray-500">Critical alerts via SMS</div>
                  </div>
                </div>
                <Button
                  variant={settings.smsNotifications ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSettings({...settings, smsNotifications: !settings.smsNotifications})}
                >
                  {settings.smsNotifications ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-purple-600" />
                  <div>
                    <div className="font-medium">Push Notifications</div>
                    <div className="text-sm text-gray-500">Real-time browser alerts</div>
                  </div>
                </div>
                <Button
                  variant={settings.pushNotifications ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSettings({...settings, pushNotifications: !settings.pushNotifications})}
                >
                  {settings.pushNotifications ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🖥️ System Status</CardTitle>
            <CardDescription>Current system status and health</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Server className="h-5 w-5 text-green-600" />
                  <span className="font-semibold text-green-800">Database</span>
                </div>
                <div className="text-2xl font-bold text-green-600">Healthy</div>
                <div className="text-sm text-gray-600">Uptime: 99.9%</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Cloud className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">Storage</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">68%</div>
                <div className="text-sm text-gray-600">Used: 2.1TB / 3TB</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="h-5 w-5 text-purple-600" />
                  <span className="font-semibold text-purple-800">CDN</span>
                </div>
                <div className="text-2xl font-bold text-purple-600">Active</div>
                <div className="text-sm text-gray-600">Global: 15 nodes</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="h-5 w-5 text-orange-600" />
                  <span className="font-semibold text-orange-800">Backup</span>
                </div>
                <div className="text-2xl font-bold text-orange-600">Latest</div>
                <div className="text-sm text-gray-600">2 hours ago</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button onClick={handleSave} className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={handleReset}>
            <RefreshCw className="h-4 w-4" />
            Reset to Defaults
          </Button>
        </div>
      </div>
    </div>
  );
}
