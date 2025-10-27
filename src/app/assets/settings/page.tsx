'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Settings,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  Package,
  Users,
  FileText,
  BarChart3,
  Building,
  DollarSign,
  MapPin,
  Tag,
  Hash,
  Wrench,
  Shield,
  Archive,
  Calendar,
  Phone,
  Mail,
  History,
  Star,
  Plus,
  Calculator,
  Percent,
  Save,
  RefreshCw
} from 'lucide-react';

export default function AssetSettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'categories', label: 'Categories', icon: Package },
    { id: 'depreciation', label: 'Depreciation', icon: Calculator },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench },
    { id: 'notifications', label: 'Notifications', icon: Mail },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const assetCategories = [
    {
      id: 'CAT-001',
      name: 'IT Equipment',
      description: 'Computers, servers, and IT infrastructure',
      color: 'hsl(var(--primary))',
      isActive: true,
      createdDate: '2024-01-01'
    },
    {
      id: 'CAT-002',
      name: 'Furniture',
      description: 'Desks, chairs, and office furniture',
      color: 'hsl(var(--success))',
      isActive: true,
      createdDate: '2024-01-01'
    },
    {
      id: 'CAT-003',
      name: 'Office Equipment',
      description: 'Printers, scanners, and office machines',
      color: 'hsl(var(--warning))',
      isActive: true,
      createdDate: '2024-01-01'
    },
    {
      id: 'CAT-004',
      name: 'Vehicles',
      description: 'Company vehicles and transportation',
      color: 'hsl(var(--destructive))',
      isActive: false,
      createdDate: '2024-01-01'
    }
  ];

  const depreciationMethods = [
    {
      id: 'DEP-001',
      name: 'Straight Line',
      description: 'Equal depreciation over useful life',
      formula: 'Cost - Salvage Value / Useful Life',
      isDefault: true
    },
    {
      id: 'DEP-002',
      name: 'Declining Balance',
      description: 'Higher depreciation in early years',
      formula: 'Book Value × Depreciation Rate',
      isDefault: false
    },
    {
      id: 'DEP-003',
      name: 'Sum of Years',
      description: 'Depreciation based on sum of years',
      formula: 'Remaining Life / Sum of Years × Depreciable Cost',
      isDefault: false
    }
  ];

  const maintenanceSettings = [
    {
      id: 'MNT-001',
      name: 'Routine Maintenance',
      interval: '3 months',
      cost: 0,
      isActive: true
    },
    {
      id: 'MNT-002',
      name: 'Preventive Maintenance',
      interval: '6 months',
      cost: 5000,
      isActive: true
    },
    {
      id: 'MNT-003',
      name: 'Emergency Repair',
      interval: 'As needed',
      cost: 10000,
      isActive: true
    }
  ];

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? (
      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
    );
  };

  const getDefaultBadge = (isDefault: boolean) => {
    return isDefault ? (
      <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Default</Badge>
    ) : null;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure asset management system parameters
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => setIsSaving(true)}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset to Default
            </Button>
            <Button onClick={() => setIsSaving(true)}>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Settings className="h-5 w-5 text-blue-500" />
                <h3 className="text-lg font-semibold">General Settings</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">System Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="Asset Management System"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Default Currency</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="INR">Indian Rupee (₹)</option>
                    <option value="USD">US Dollar ($)</option>
                    <option value="EUR">Euro (€)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Date Format</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Time Zone</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York (EST)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Auto Backup</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Data Retention</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="1">1 Year</option>
                    <option value="3">3 Years</option>
                    <option value="5">5 Years</option>
                    <option value="unlimited">Unlimited</option>
                  </select>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-green-500" />
                  <h3 className="text-lg font-semibold">Asset Categories</h3>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Category
                </Button>
              </div>
              <div className="space-y-4">
                {assetCategories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <div>
                        <h4 className="font-semibold">{category.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                        <p className="text-xs text-gray-500">Created: {category.createdDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(category.isActive)}
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'depreciation' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Calculator className="h-5 w-5 text-purple-500" />
                <h3 className="text-lg font-semibold">Depreciation Settings</h3>
              </div>
              <div className="space-y-4">
                {depreciationMethods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Calculator className="h-8 w-8 text-purple-500" />
                      <div>
                        <h4 className="font-semibold">{method.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                        <p className="text-xs text-gray-500">Formula: {method.formula}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getDefaultBadge(method.isDefault)}
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="h-5 w-5 text-yellow-500" />
                <h3 className="text-lg font-semibold">Maintenance Settings</h3>
              </div>
              <div className="space-y-4">
                {maintenanceSettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Wrench className="h-8 w-8 text-yellow-500" />
                      <div>
                        <h4 className="font-semibold">{setting.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Interval: {setting.interval}</p>
                        <p className="text-xs text-gray-500">Cost: ₹{setting.cost.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(setting.isActive)}
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Mail className="h-5 w-5 text-blue-500" />
                <h3 className="text-lg font-semibold">Notification Settings</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <h4 className="font-semibold">Maintenance Reminders</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Send reminders for scheduled maintenance</p>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    <div>
                      <h4 className="font-semibold">Depreciation Alerts</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Alert when assets reach depreciation threshold</p>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <div>
                      <h4 className="font-semibold">Transfer Notifications</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Notify when assets are transferred</p>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-5 w-5 text-red-500" />
                <h3 className="text-lg font-semibold">Security Settings</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Password Policy</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="standard">Standard</option>
                    <option value="strong">Strong</option>
                    <option value="very-strong">Very Strong</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Session Timeout</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Two-Factor Authentication</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="disabled">Disabled</option>
                    <option value="optional">Optional</option>
                    <option value="required">Required</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Data Encryption</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="enabled">Enabled</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Save Status */}
        {isSaving && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="p-6 m-4">
              <div className="flex items-center space-x-3">
                <RefreshCw className="h-5 w-5 animate-spin text-blue-500" />
                <span>Saving settings...</span>
              </div>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
