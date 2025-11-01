'use client'

import { useState, useEffect } from 'react'
import { RefreshCw, BarChart3, Settings, RotateCcw, AlertTriangle, CheckCircle, Clock, Database, Store, TrendingUp } from 'lucide-react'

interface Store {
  id: string
  name: string
  code: string
  status: 'connected' | 'warning' | 'error' | 'disconnected'
  lastSync: string
  records: number
  errors: number
  erpSystem: string
  version: string
}

interface SyncStatus {
  totalStores: number
  connectedStores: number
  dataSyncRecords: number
  pendingRecords: number
  failedRecords: number
  totalRecords: number
  lastSync: string
  nextSync: string
  syncFrequency: string
}

export default function ERPDashboard() {
  const [selectedStore, setSelectedStore] = useState('Head Office')
  const [activeTab, setActiveTab] = useState('aging')
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null)
  const [stores, setStores] = useState<Store[]>([])
  const [isSyncing, setIsSyncing] = useState(false)

  // Mock data
  useEffect(() => {
    const mockSyncStatus: SyncStatus = {
      totalStores: 5,
      connectedStores: 4,
      dataSyncRecords: 234,
      pendingRecords: 12,
      failedRecords: 3,
      totalRecords: 254,
      lastSync: '2 minutes ago',
      nextSync: '1 minute',
      syncFrequency: 'Real-time'
    }
    setSyncStatus(mockSyncStatus)

    const mockStores: Store[] = [
      {
        id: '1',
        name: 'Head Office',
        code: 'HO001',
        status: 'connected',
        lastSync: '2 min ago',
        records: 1250,
        errors: 0,
        erpSystem: 'SAP',
        version: '4.7'
      },
      {
        id: '2',
        name: 'Branch Office 1',
        code: 'BO001',
        status: 'connected',
        lastSync: '3 min ago',
        records: 890,
        errors: 0,
        erpSystem: 'SAP',
        version: '4.7'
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
        version: '4.7'
      },
      {
        id: '4',
        name: 'Warehouse 1',
        code: 'WH001',
        status: 'connected',
        lastSync: '1 min ago',
        records: 1100,
        errors: 0,
        erpSystem: 'SAP',
        version: '4.7'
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
        version: '4.7'
      }
    ]
    setStores(mockStores)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-100 text-green-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      case 'disconnected': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return <CheckCircle className="w-4 h-4" />
      case 'warning': return <AlertTriangle className="w-4 h-4" />
      case 'error': return <AlertTriangle className="w-4 h-4" />
      case 'disconnected': return <Clock className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const handleSync = async () => {
    setIsSyncing(true)
    // Simulate sync process
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSyncing(false)
  }

  const tabs = [
    { id: 'aging', name: 'Aging Dashboard', icon: BarChart3 },
    { id: 'reports', name: 'Reports', icon: BarChart3 },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp },
    { id: 'sync', name: 'Sync Status', icon: RotateCcw },
    { id: 'config', name: 'Configuration', icon: Settings }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🔗</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">ERP Integration Dashboard</h1>
                  <p className="text-sm text-gray-600">Seamless ERP connectivity and management</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleSync}
                disabled={isSyncing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                {isSyncing ? 'Syncing...' : 'Sync'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <BarChart3 className="w-4 h-4" />
                Reports
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Settings className="w-4 h-4" />
                Config
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Store Selection & Status */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Store Selection & Status</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">ERP System:</span>
              <span className="text-sm font-medium text-gray-900">SAP</span>
              <span className="text-sm text-gray-600">•</span>
              <span className="text-sm text-gray-600">Version:</span>
              <span className="text-sm font-medium text-gray-900">4.7</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Selected Store</label>
              <select
                value={selectedStore}
                onChange={(e) => setSelectedStore(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {stores.map(store => (
                  <option key={store.id} value={store.name}>{store.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3" />
                  Connected
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Sync</label>
              <p className="text-sm text-gray-900">2 min ago</p>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            <p>Sync Frequency: Real-time • Records Processed: 234 • Errors: 0</p>
          </div>
        </div>

        {/* Integration Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Connected</h3>
              <Database className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{syncStatus?.connectedStores}</div>
            <p className="text-xs text-gray-600">Stores</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Data Sync</h3>
              <RotateCcw className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{syncStatus?.dataSyncRecords}</div>
            <p className="text-xs text-gray-600">Records</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Pending</h3>
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{syncStatus?.pendingRecords}</div>
            <p className="text-xs text-gray-600">Records</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Failed</h3>
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{syncStatus?.failedRecords}</div>
            <p className="text-xs text-gray-600">Records</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Total</h3>
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{syncStatus?.totalRecords}</div>
            <p className="text-xs text-gray-600">Records</p>
          </div>
        </div>

        {/* ERP Tabs Navigation */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200/20">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.name}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'aging' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Aging Analysis Summary</h3>
                
                {/* Aging Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-blue-900">Total Products</h4>
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-blue-900 mb-1">1,250</div>
                    <p className="text-xs text-blue-700">(100%)</p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-green-900">Fast Moving</h4>
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-900 mb-1">890</div>
                    <p className="text-xs text-green-700">(71%)</p>
                  </div>
                  
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-yellow-900">Slow Moving</h4>
                      <Clock className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div className="text-2xl font-bold text-yellow-900 mb-1">280</div>
                    <p className="text-xs text-yellow-700">(22%)</p>
                  </div>
                  
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-red-900">Dead Stock</h4>
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="text-2xl font-bold text-red-900 mb-1">80</div>
                    <p className="text-xs text-red-700">(6%)</p>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-purple-900">Average Age</h4>
                      <Clock className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-purple-900 mb-1">2.3</div>
                    <p className="text-xs text-purple-700">years</p>
                  </div>
                </div>

                {/* Aging Analysis Table */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">Aging Analysis Table</h4>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Filter
                      </button>
                      <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Export
                      </button>
                      <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Refresh
                      </button>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 font-medium text-gray-700">Product Name</th>
                          <th className="text-left py-2 font-medium text-gray-700">Current</th>
                          <th className="text-left py-2 font-medium text-gray-700">0-30 Days</th>
                          <th className="text-left py-2 font-medium text-gray-700">31-60 Days</th>
                          <th className="text-left py-2 font-medium text-gray-700">61-90 Days</th>
                          <th className="text-left py-2 font-medium text-gray-700">90+ Days</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-medium">Laptop Dell</td>
                          <td className="py-2">45</td>
                          <td className="py-2">35</td>
                          <td className="py-2">8</td>
                          <td className="py-2">2</td>
                          <td className="py-2">0</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-medium">Office Chair</td>
                          <td className="py-2">120</td>
                          <td className="py-2">95</td>
                          <td className="py-2">20</td>
                          <td className="py-2">5</td>
                          <td className="py-2">0</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-medium">Printer HP</td>
                          <td className="py-2">25</td>
                          <td className="py-2">15</td>
                          <td className="py-2">6</td>
                          <td className="py-2">3</td>
                          <td className="py-2">1</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-medium">Monitor Samsung</td>
                          <td className="py-2">80</td>
                          <td className="py-2">60</td>
                          <td className="py-2">15</td>
                          <td className="py-2">4</td>
                          <td className="py-2">1</td>
                        </tr>
                        <tr>
                          <td className="py-2 font-medium">Desk Wooden</td>
                          <td className="py-2">200</td>
                          <td className="py-2">150</td>
                          <td className="py-2">35</td>
                          <td className="py-2">10</td>
                          <td className="py-2">5</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-600">1-10 of 1,250 Products</span>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1 text-sm text-gray-500 border border-gray-300 rounded hover:bg-gray-50">
                        Previous
                      </button>
                      <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded">1</button>
                      <button className="px-3 py-1 text-sm text-gray-500 border border-gray-300 rounded hover:bg-gray-50">2</button>
                      <button className="px-3 py-1 text-sm text-gray-500 border border-gray-300 rounded hover:bg-gray-50">3</button>
                      <button className="px-3 py-1 text-sm text-gray-500 border border-gray-300 rounded hover:bg-gray-50">4</button>
                      <button className="px-3 py-1 text-sm text-gray-500 border border-gray-300 rounded hover:bg-gray-50">5</button>
                      <button className="px-3 py-1 text-sm text-gray-500 border border-gray-300 rounded hover:bg-gray-50">
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sync' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">ERP Synchronization Status</h3>
                
                {/* Sync Overview */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Last Sync</p>
                      <p className="text-lg font-semibold text-gray-900">2 minutes ago</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Next Sync</p>
                      <p className="text-lg font-semibold text-gray-900">1 minute</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3" />
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-gray-600">
                    <p>ERP System: SAP • Version: 4.7 • Connection: Stable</p>
                    <p>Sync Frequency: Real-time • Records Processed: 234 • Errors: 0</p>
                  </div>
                </div>

                {/* Store Sync Status */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h4 className="text-lg font-semibold text-gray-900">Store Sync Status</h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Store Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Sync</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Records</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Errors</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {stores.map((store) => (
                          <tr key={store.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{store.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(store.status)}`}>
                                {getStatusIcon(store.status)}
                                {store.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.lastSync}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.records}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{store.errors}</td>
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
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <RotateCcw className="w-4 h-4" />
                    Sync All
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <Clock className="w-4 h-4" />
                    Pause Sync
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <BarChart3 className="w-4 h-4" />
                    View Logs
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <Settings className="w-4 h-4" />
                    Configure
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">ERP Reports</h3>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Reports Module</h4>
                  <p className="text-gray-600">Comprehensive reporting system coming soon...</p>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">ERP Analytics</h3>
                <div className="text-center py-12">
                  <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Analytics Dashboard</h4>
                  <p className="text-gray-600">Advanced analytics and insights coming soon...</p>
                </div>
              </div>
            )}

            {activeTab === 'config' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">ERP Configuration</h3>
                <div className="text-center py-12">
                  <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Configuration Panel</h4>
                  <p className="text-gray-600">ERP system configuration and settings coming soon...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
