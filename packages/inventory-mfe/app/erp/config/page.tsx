'use client'

import { useState, useEffect } from 'react'
import { Settings, Database, Store, Plus, Edit, Trash2, TestTube, Save, RotateCcw, Eye, EyeOff } from 'lucide-react'

interface ERPConfig {
  erpSystem: string
  version: string
  environment: string
  serverUrl: string
  port: number
  username: string
  password: string
  apiKey: string
  connectionTimeout: number
  syncFrequency: string
  batchSize: number
  retryAttempts: number
  retryInterval: number
  errorHandling: string
  notification: string
  dataValidation: boolean
  logging: boolean
}

interface StoreMapping {
  id: string
  name: string
  erpCode: string
  status: 'active' | 'warning' | 'error'
  lastSync: string
}

export default function ERPConfiguration() {
  const [config, setConfig] = useState<ERPConfig>({
    erpSystem: 'SAP',
    version: '4.7',
    environment: 'Production',
    serverUrl: 'https://sap.company.com',
    port: 443,
    username: 'erp_user',
    password: '••••••••',
    apiKey: '••••••••••••••••',
    connectionTimeout: 30,
    syncFrequency: 'Real-time',
    batchSize: 100,
    retryAttempts: 3,
    retryInterval: 5,
    errorHandling: 'Auto Retry',
    notification: 'Email',
    dataValidation: true,
    logging: true
  })

  const [storeMappings, setStoreMappings] = useState<StoreMapping[]>([])
  const [showPassword, setShowPassword] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [isTesting, setIsTesting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showAddStore, setShowAddStore] = useState(false)

  // Mock data
  useEffect(() => {
    const mockStoreMappings: StoreMapping[] = [
      {
        id: '1',
        name: 'Head Office',
        erpCode: 'HO001',
        status: 'active',
        lastSync: '2 min ago'
      },
      {
        id: '2',
        name: 'Branch Office 1',
        erpCode: 'BO001',
        status: 'active',
        lastSync: '3 min ago'
      },
      {
        id: '3',
        name: 'Branch Office 2',
        erpCode: 'BO002',
        status: 'warning',
        lastSync: '15 min ago'
      },
      {
        id: '4',
        name: 'Warehouse 1',
        erpCode: 'WH001',
        status: 'active',
        lastSync: '1 min ago'
      },
      {
        id: '5',
        name: 'Warehouse 2',
        erpCode: 'WH002',
        status: 'error',
        lastSync: '2 hours ago'
      }
    ]
    setStoreMappings(mockStoreMappings)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleConfigChange = (field: keyof ERPConfig, value: any) => {
    setConfig(prev => ({ ...prev, [field]: value }))
  }

  const handleTestConnection = async () => {
    setIsTesting(true)
    // Simulate connection test
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsTesting(false)
    alert('Connection test completed successfully!')
  }

  const handleSaveConfig = async () => {
    setIsSaving(true)
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    alert('Configuration saved successfully!')
  }

  const handleResetConfig = () => {
    if (confirm('Are you sure you want to reset all configuration settings?')) {
      // Reset to default values
      setConfig({
        erpSystem: 'SAP',
        version: '4.7',
        environment: 'Production',
        serverUrl: 'https://sap.company.com',
        port: 443,
        username: 'erp_user',
        password: '••••••••',
        apiKey: '••••••••••••••••',
        connectionTimeout: 30,
        syncFrequency: 'Real-time',
        batchSize: 100,
        retryAttempts: 3,
        retryInterval: 5,
        errorHandling: 'Auto Retry',
        notification: 'Email',
        dataValidation: true,
        logging: true
      })
    }
  }

  const handleAddStore = () => {
    setShowAddStore(true)
  }

  const handleEditStore = (storeId: string) => {
    console.log(`Edit store ${storeId}`)
  }

  const handleDeleteStore = (storeId: string) => {
    if (confirm('Are you sure you want to delete this store mapping?')) {
      setStoreMappings(prev => prev.filter(store => store.id !== storeId))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">⚙️</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">ERP Configuration</h1>
                  <p className="text-sm text-gray-600">Configure ERP system settings and mappings</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleTestConnection}
                disabled={isTesting}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                {isTesting ? 'Testing...' : 'Test Connection'}
              </button>
              <button
                onClick={handleSaveConfig}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
                {isSaving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* ERP System Settings */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">ERP System Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ERP System</label>
              <select
                value={config.erpSystem}
                onChange={(e) => handleConfigChange('erpSystem', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="SAP">SAP</option>
                <option value="Oracle">Oracle</option>
                <option value="Microsoft Dynamics">Microsoft Dynamics</option>
                <option value="NetSuite">NetSuite</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Version</label>
              <select
                value={config.version}
                onChange={(e) => handleConfigChange('version', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="4.7">4.7</option>
                <option value="4.6">4.6</option>
                <option value="4.5">4.5</option>
                <option value="4.4">4.4</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Environment</label>
              <select
                value={config.environment}
                onChange={(e) => handleConfigChange('environment', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Production">Production</option>
                <option value="Staging">Staging</option>
                <option value="Development">Development</option>
                <option value="Testing">Testing</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Server URL</label>
              <input
                type="url"
                value={config.serverUrl}
                onChange={(e) => handleConfigChange('serverUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://sap.company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
              <input
                type="number"
                value={config.port}
                onChange={(e) => handleConfigChange('port', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="443"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={config.username}
                onChange={(e) => handleConfigChange('username', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="erp_user"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={config.password}
                  onChange={(e) => handleConfigChange('password', e.target.value)}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
              <div className="relative">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={config.apiKey}
                  onChange={(e) => handleConfigChange('apiKey', e.target.value)}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Connection Timeout (seconds)</label>
              <select
                value={config.connectionTimeout}
                onChange={(e) => handleConfigChange('connectionTimeout', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={15}>15 seconds</option>
                <option value={30}>30 seconds</option>
                <option value={60}>60 seconds</option>
                <option value={120}>120 seconds</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sync Configuration */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sync Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sync Frequency</label>
              <select
                value={config.syncFrequency}
                onChange={(e) => handleConfigChange('syncFrequency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Real-time">Real-time</option>
                <option value="Every 5 minutes">Every 5 minutes</option>
                <option value="Every 15 minutes">Every 15 minutes</option>
                <option value="Every 30 minutes">Every 30 minutes</option>
                <option value="Hourly">Hourly</option>
                <option value="Daily">Daily</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Batch Size</label>
              <select
                value={config.batchSize}
                onChange={(e) => handleConfigChange('batchSize', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={50}>50 records</option>
                <option value={100}>100 records</option>
                <option value={200}>200 records</option>
                <option value={500}>500 records</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Retry Attempts</label>
              <select
                value={config.retryAttempts}
                onChange={(e) => handleConfigChange('retryAttempts', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={1}>1 attempt</option>
                <option value={3}>3 attempts</option>
                <option value={5}>5 attempts</option>
                <option value={10}>10 attempts</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Retry Interval</label>
              <select
                value={config.retryInterval}
                onChange={(e) => handleConfigChange('retryInterval', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={1}>1 minute</option>
                <option value={5}>5 minutes</option>
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Error Handling</label>
              <select
                value={config.errorHandling}
                onChange={(e) => handleConfigChange('errorHandling', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Auto Retry">Auto Retry</option>
                <option value="Manual Retry">Manual Retry</option>
                <option value="Skip Errors">Skip Errors</option>
                <option value="Stop on Error">Stop on Error</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notification</label>
              <select
                value={config.notification}
                onChange={(e) => handleConfigChange('notification', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Email">Email</option>
                <option value="SMS">SMS</option>
                <option value="Slack">Slack</option>
                <option value="Teams">Teams</option>
                <option value="None">None</option>
              </select>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.dataValidation}
                  onChange={(e) => handleConfigChange('dataValidation', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Data Validation</span>
              </label>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.logging}
                  onChange={(e) => handleConfigChange('logging', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Logging</span>
              </label>
            </div>
          </div>
        </div>

        {/* Store Mapping */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Store Mapping</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddStore}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Store
                </button>
                <button
                  onClick={handleTestConnection}
                  disabled={isTesting}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <TestTube className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                  Test Connection
                </button>
                <button
                  onClick={handleResetConfig}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Store Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ERP Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Sync</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {storeMappings.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{store.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.erpCode}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(store.status)}`}>
                        {store.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.lastSync}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditStore(store.id)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteStore(store.id)}
                          className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
