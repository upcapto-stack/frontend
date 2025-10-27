'use client'

import { useState, useEffect } from 'react'
import { RefreshCw, Settings, AlertTriangle, CheckCircle, Clock, Database, Store, Pause, Play, BarChart3, Mail, Wrench } from 'lucide-react'

interface StoreSyncStatus {
  id: string
  name: string
  code: string
  status: 'active' | 'warning' | 'error' | 'paused'
  lastSync: string
  records: number
  errors: number
  erpSystem: string
  version: string
  connectionStatus: 'connected' | 'disconnected' | 'timeout'
}

interface SyncOverview {
  lastSync: string
  nextSync: string
  status: string
  erpSystem: string
  version: string
  connection: string
  syncFrequency: string
  recordsProcessed: number
  errors: number
  totalStores: number
  connectedStores: number
  errorRate: number
  successRate: number
  averageResolution: string
}

export default function ERPSyncStatus() {
  const [syncOverview, setSyncOverview] = useState<SyncOverview | null>(null)
  const [storeStatuses, setStoreStatuses] = useState<StoreSyncStatus[]>([])
  const [isSyncing, setIsSyncing] = useState(false)
  const [selectedStores, setSelectedStores] = useState<string[]>([])
  const [showLogs, setShowLogs] = useState(false)

  // Mock data
  useEffect(() => {
    const mockSyncOverview: SyncOverview = {
      lastSync: '2 minutes ago',
      nextSync: '1 minute',
      status: 'Active',
      erpSystem: 'SAP',
      version: '4.7',
      connection: 'Stable',
      syncFrequency: 'Real-time',
      recordsProcessed: 234,
      errors: 0,
      totalStores: 5,
      connectedStores: 4,
      errorRate: 2.1,
      successRate: 97.9,
      averageResolution: '15 minutes'
    }
    setSyncOverview(mockSyncOverview)

    const mockStoreStatuses: StoreSyncStatus[] = [
      {
        id: '1',
        name: 'Head Office',
        code: 'HO001',
        status: 'active',
        lastSync: '2 min ago',
        records: 1250,
        errors: 0,
        erpSystem: 'SAP',
        version: '4.7',
        connectionStatus: 'connected'
      },
      {
        id: '2',
        name: 'Branch Office 1',
        code: 'BO001',
        status: 'active',
        lastSync: '3 min ago',
        records: 890,
        errors: 0,
        erpSystem: 'SAP',
        version: '4.7',
        connectionStatus: 'connected'
      },
      {
        id: '3',
        name: 'Branch Office 2',
        code: 'BO002',
        status: 'warning',
        lastSync: '15 min ago',
        records: 650,
        errors: 2,
        erpSystem: 'SAP',
        version: '4.7',
        connectionStatus: 'timeout'
      },
      {
        id: '4',
        name: 'Warehouse 1',
        code: 'WH001',
        status: 'active',
        lastSync: '1 min ago',
        records: 1100,
        errors: 0,
        erpSystem: 'SAP',
        version: '4.7',
        connectionStatus: 'connected'
      },
      {
        id: '5',
        name: 'Warehouse 2',
        code: 'WH002',
        status: 'error',
        lastSync: '2 hours ago',
        records: 0,
        errors: 5,
        erpSystem: 'SAP',
        version: '4.7',
        connectionStatus: 'disconnected'
      }
    ]
    setStoreStatuses(mockStoreStatuses)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      case 'paused': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'warning': return <AlertTriangle className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
      case 'paused': return <Pause className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getConnectionColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-100 text-green-800'
      case 'timeout': return 'bg-yellow-100 text-yellow-800'
      case 'disconnected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSyncAll = async () => {
    setIsSyncing(true)
    // Simulate sync process
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsSyncing(false)
  }

  const handleSyncSelected = async () => {
    if (selectedStores.length === 0) return
    setIsSyncing(true)
    // Simulate sync process
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSyncing(false)
  }

  const handlePauseSync = () => {
    // Simulate pause sync
    console.log('Pausing sync...')
  }

  const handleResumeSync = () => {
    // Simulate resume sync
    console.log('Resuming sync...')
  }

  const toggleStoreSelection = (storeId: string) => {
    setSelectedStores(prev => 
      prev.includes(storeId) 
        ? prev.filter(id => id !== storeId)
        : [...prev, storeId]
    )
  }

  const handleSelectAll = () => {
    setSelectedStores(storeStatuses.map(store => store.id))
  }

  const handleDeselectAll = () => {
    setSelectedStores([])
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
                  <span className="text-white text-xl">🔄</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">ERP Synchronization Status</h1>
                  <p className="text-sm text-gray-600">Monitor and manage ERP sync operations</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLogs(!showLogs)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                View Logs
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Settings className="w-4 h-4" />
                Configure
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Sync Overview */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sync Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-700">Last Sync</h3>
                <Clock className="w-4 h-4 text-gray-500" />
              </div>
              <p className="text-lg font-semibold text-gray-900">{syncOverview?.lastSync}</p>
              <p className="text-sm text-gray-600">Next: {syncOverview?.nextSync}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-700">Status</h3>
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800`}>
                  <CheckCircle className="w-3 h-3" />
                  {syncOverview?.status}
                </span>
              </div>
              <p className="text-sm text-gray-600">ERP: {syncOverview?.erpSystem} v{syncOverview?.version}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-700">Connection</h3>
                <Database className="w-4 h-4 text-gray-500" />
              </div>
              <p className="text-lg font-semibold text-gray-900">{syncOverview?.connection}</p>
              <p className="text-sm text-gray-600">Frequency: {syncOverview?.syncFrequency}</p>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{syncOverview?.recordsProcessed}</div>
              <div className="text-sm text-gray-600">Records Processed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{syncOverview?.errors}</div>
              <div className="text-sm text-gray-600">Errors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{syncOverview?.connectedStores}/{syncOverview?.totalStores}</div>
              <div className="text-sm text-gray-600">Connected Stores</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{syncOverview?.successRate}%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Store Sync Status */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Store Sync Status</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSelectAll}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Select All
                </button>
                <button
                  onClick={handleDeselectAll}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Deselect All
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      checked={selectedStores.length === storeStatuses.length}
                      onChange={() => selectedStores.length === storeStatuses.length ? handleDeselectAll() : handleSelectAll()}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Store Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Sync</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Records</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Errors</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Connection</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {storeStatuses.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedStores.includes(store.id)}
                        onChange={() => toggleStoreSelection(store.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{store.name}</div>
                        <div className="text-sm text-gray-500">{store.code}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(store.status)}`}>
                        {getStatusIcon(store.status)}
                        {store.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.lastSync}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.records}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.errors}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConnectionColor(store.connectionStatus)}`}>
                        {store.connectionStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="Sync">
                          <RefreshCw className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50" title="Configure">
                          <Settings className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sync Actions */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sync Actions</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleSyncAll}
              disabled={isSyncing}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync All'}
            </button>
            <button
              onClick={handleSyncSelected}
              disabled={isSyncing || selectedStores.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              Sync Selected ({selectedStores.length})
            </button>
            <button
              onClick={handlePauseSync}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              <Pause className="w-4 h-4" />
              Pause Sync
            </button>
            <button
              onClick={handleResumeSync}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Play className="w-4 h-4" />
              Resume Sync
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <BarChart3 className="w-4 h-4" />
              View Logs
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Settings className="w-4 h-4" />
              Configure
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Wrench className="w-4 h-4" />
              Troubleshoot
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Mail className="w-4 h-4" />
              Notifications
            </button>
          </div>
        </div>

        {/* Error Logs (if enabled) */}
        {showLogs && (
          <div className="mt-6 bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <h3 className="text-lg font-semibold text-gray-900">Sync Logs</h3>
            </div>
            <div className="p-6">
              <div className="text-center py-12">
                <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Sync Logs</h4>
                <p className="text-gray-600">Detailed sync logs and error tracking coming soon...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
