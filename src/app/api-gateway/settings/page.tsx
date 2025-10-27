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
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Building,
  DollarSign,
  MapPin,
  Tag,
  Hash,
  Wrench,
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
  RefreshCw,
  Globe,
  Activity,
  Loader,
  BookOpen,
  TestTube,
  Zap,
  Shield,
  Lock,
  Key,
  UserCheck,
  Monitor,
  Server,
  Database,
  Network,
  Copy,
  ExternalLink,
  Play,
  Pause,
  Stop,
  RotateCcw
} from 'lucide-react';

export default function ApiGatewaySettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'performance', label: 'Performance', icon: Zap },
    { id: 'monitoring', label: 'Monitoring', icon: Activity },
    { id: 'notifications', label: 'Notifications', icon: Mail },
    { id: 'advanced', label: 'Advanced', icon: Wrench }
  ];

  const securitySettings = [
    {
      id: 'SEC-001',
      name: 'JWT Token Validation',
      description: 'Validate JWT tokens for API access',
      status: 'Enabled',
      lastUpdated: '2024-01-15'
    },
    {
      id: 'SEC-002',
      name: 'Rate Limiting',
      description: 'Apply rate limiting to API endpoints',
      status: 'Enabled',
      lastUpdated: '2024-01-14'
    },
    {
      id: 'SEC-003',
      name: 'CORS Configuration',
      description: 'Configure Cross-Origin Resource Sharing',
      status: 'Enabled',
      lastUpdated: '2024-01-13'
    },
    {
      id: 'SEC-004',
      name: 'API Key Authentication',
      description: 'Authenticate requests using API keys',
      status: 'Disabled',
      lastUpdated: '2024-01-12'
    }
  ];

  const performanceSettings = [
    {
      id: 'PERF-001',
      name: 'Response Caching',
      description: 'Cache API responses for better performance',
      status: 'Enabled',
      lastUpdated: '2024-01-15'
    },
    {
      id: 'PERF-002',
      name: 'Request Compression',
      description: 'Compress API responses to reduce bandwidth',
      status: 'Enabled',
      lastUpdated: '2024-01-14'
    },
    {
      id: 'PERF-003',
      name: 'Connection Pooling',
      description: 'Pool connections to backend services',
      status: 'Enabled',
      lastUpdated: '2024-01-13'
    },
    {
      id: 'PERF-004',
      name: 'Load Balancing',
      description: 'Distribute load across multiple servers',
      status: 'Enabled',
      lastUpdated: '2024-01-12'
    }
  ];

  const getStatusBadge = (status: string) => {
    return status === 'Enabled' ? (
      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Enabled</Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Disabled</Badge>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Gateway Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure API gateway system parameters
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
                  <label className="block text-sm font-medium mb-2">Gateway Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="API Gateway"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Default Timeout</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Max Request Size</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="10MB"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Default Response Format</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="json">JSON</option>
                    <option value="xml">XML</option>
                    <option value="yaml">YAML</option>
                  </select>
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
              <div className="space-y-4">
                {securitySettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Shield className="h-8 w-8 text-red-500" />
                      <div>
                        <h4 className="font-semibold">{setting.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{setting.description}</p>
                        <p className="text-xs text-gray-500">Last Updated: {setting.lastUpdated}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(setting.status)}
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

        {activeTab === 'performance' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="h-5 w-5 text-yellow-500" />
                <h3 className="text-lg font-semibold">Performance Settings</h3>
              </div>
              <div className="space-y-4">
                {performanceSettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Zap className="h-8 w-8 text-yellow-500" />
                      <div>
                        <h4 className="font-semibold">{setting.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{setting.description}</p>
                        <p className="text-xs text-gray-500">Last Updated: {setting.lastUpdated}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(setting.status)}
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

        {activeTab === 'monitoring' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Activity className="h-5 w-5 text-purple-500" />
                <h3 className="text-lg font-semibold">Monitoring Settings</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Health Check Interval</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="30">30 seconds</option>
                    <option value="60">1 minute</option>
                    <option value="300">5 minutes</option>
                    <option value="600">10 minutes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Metrics Collection</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="enabled">Enabled</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Log Level</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="debug">Debug</option>
                    <option value="info">Info</option>
                    <option value="warn">Warning</option>
                    <option value="error">Error</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Alert Threshold</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter threshold"
                  />
                </div>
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
                      <h4 className="font-semibold">API Health Alerts</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Send alerts when API health degrades</p>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    <div>
                      <h4 className="font-semibold">Rate Limit Alerts</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Alert when rate limits are exceeded</p>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <div>
                      <h4 className="font-semibold">Performance Alerts</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Alert when response times exceed thresholds</p>
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'advanced' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-semibold">Advanced Settings</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Circuit Breaker</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="enabled">Enabled</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Retry Policy</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="exponential">Exponential Backoff</option>
                    <option value="linear">Linear</option>
                    <option value="fixed">Fixed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Request ID Header</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="X-Request-ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Trace ID Header</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="X-Trace-ID"
                  />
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
