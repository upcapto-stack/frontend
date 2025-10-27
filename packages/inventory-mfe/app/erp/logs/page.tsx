'use client'

import { useState, useEffect } from 'react'
import { Link, AlertTriangle, CheckCircle, XCircle, Clock, RefreshCw, Download, Filter, Search, Eye, Trash2, RotateCcw } from 'lucide-react'

interface ErrorLog {
  id: string
  timestamp: string
  level: 'error' | 'warning' | 'info' | 'success'
  module: string
  operation: string
  message: string
  details: string
  status: 'resolved' | 'pending' | 'investigating'
  user: string
  system: string
}

export default function ErrorLogs() {
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>([])
  const [filteredLogs, setFilteredLogs] = useState<ErrorLog[]>([])
  const [selectedLog, setSelectedLog] = useState<ErrorLog | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [levelFilter, setLevelFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Mock data
  useEffect(() => {
    const mockErrorLogs: ErrorLog[] = [
      {
        id: '1',
        timestamp: '2024-01-15 10:30:45',
        level: 'error',
        module: 'ERP Sync',
        operation: 'Product Sync',
        message: 'Failed to sync product data from ERP system',
        details: 'Connection timeout after 30 seconds. ERP server not responding.',
        status: 'pending',
        user: 'System',
        system: 'ERP-SAP'
      },
      {
        id: '2',
        timestamp: '2024-01-15 09:15:22',
        level: 'warning',
        module: 'Data Mapping',
        operation: 'Field Mapping',
        message: 'Data type mismatch detected',
        details: 'Price field contains non-numeric values. 5 records affected.',
        status: 'investigating',
        user: 'admin',
        system: 'Inventory'
      },
      {
        id: '3',
        timestamp: '2024-01-15 08:45:12',
        level: 'info',
        module: 'Authentication',
        operation: 'User Login',
        message: 'User authentication successful',
        details: 'User admin logged in from IP 192.168.1.100',
        status: 'resolved',
        user: 'admin',
        system: 'Auth'
      },
      {
        id: '4',
        timestamp: '2024-01-15 07:20:33',
        level: 'error',
        module: 'Database',
        operation: 'Data Backup',
        message: 'Database backup failed',
        details: 'Insufficient disk space. Backup process terminated.',
        status: 'pending',
        user: 'System',
        system: 'Database'
      },
      {
        id: '5',
        timestamp: '2024-01-15 06:55:18',
        level: 'success',
        module: 'ERP Sync',
        operation: 'Inventory Sync',
        message: 'Inventory sync completed successfully',
        details: '500 products synchronized from ERP to inventory system.',
        status: 'resolved',
        user: 'System',
        system: 'ERP-SAP'
      },
      {
        id: '6',
        timestamp: '2024-01-15 05:30:45',
        level: 'warning',
        module: 'API',
        operation: 'Rate Limiting',
        message: 'API rate limit exceeded',
        details: 'Too many requests to ERP API. Rate limit: 100 requests/minute.',
        status: 'resolved',
        user: 'System',
        system: 'API'
      },
      {
        id: '7',
        timestamp: '2024-01-15 04:15:22',
        level: 'error',
        module: 'Data Validation',
        operation: 'Product Validation',
        message: 'Invalid product data detected',
        details: 'Product SKU contains special characters. 12 products affected.',
        status: 'investigating',
        user: 'System',
        system: 'Validation'
      },
      {
        id: '8',
        timestamp: '2024-01-15 03:45:12',
        level: 'info',
        module: 'Scheduled Task',
        operation: 'Daily Report',
        message: 'Daily report generation started',
        details: 'Generating inventory and aging reports for all stores.',
        status: 'resolved',
        user: 'System',
        system: 'Scheduler'
      }
    ]
    setErrorLogs(mockErrorLogs)
    setFilteredLogs(mockErrorLogs)
  }, [])

  // Filter logs
  useEffect(() => {
    let filtered = errorLogs

    if (searchTerm) {
      filtered = filtered.filter(log => 
        log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.operation.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (levelFilter !== 'all') {
      filtered = filtered.filter(log => log.level === levelFilter)
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(log => log.status === statusFilter)
    }

    setFilteredLogs(filtered)
  }, [errorLogs, searchTerm, levelFilter, statusFilter])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate refresh
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleViewDetails = (log: ErrorLog) => {
    setSelectedLog(log)
  }

  const handleResolveLog = (id: string) => {
    setErrorLogs(prev => prev.map(log => 
      log.id === id ? { ...log, status: 'resolved' } : log
    ))
  }

  const handleDeleteLog = (id: string) => {
    if (confirm('Are you sure you want to delete this log entry?')) {
      setErrorLogs(prev => prev.filter(log => log.id !== id))
    }
  }

  const handleClearLogs = () => {
    if (confirm('Are you sure you want to clear all log entries?')) {
      setErrorLogs([])
    }
  }

  const handleExportLogs = () => {
    // Simulate export
    alert('Logs exported successfully!')
  }

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'info':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'error':
        return 'bg-red-100 text-red-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'info':
        return 'bg-blue-100 text-blue-800'
      case 'success':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-red-100 text-red-800'
      case 'investigating':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">📋</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Error Logs & Troubleshooting</h1>
                  <p className="text-sm text-gray-600">Monitor system errors and resolve issues</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </button>
              <button
                onClick={handleExportLogs}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
              <button
                onClick={handleClearLogs}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search logs..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                <option value="error">Error</option>
                <option value="warning">Warning</option>
                <option value="info">Info</option>
                <option value="success">Success</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="investigating">Investigating</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Actions</label>
              <div className="flex gap-2">
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Error Logs Table */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <h2 className="text-lg font-semibold text-gray-900">System Error Logs</h2>
            <p className="text-sm text-gray-600">Total logs: {filteredLogs.length}</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Module</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Operation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getLevelIcon(log.level)}
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(log.level)}`}>
                          {log.level.toUpperCase()}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.timestamp}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.module}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.operation}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">{log.message}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(log.status)}`}>
                        {log.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(log)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {log.status !== 'resolved' && (
                          <button
                            onClick={() => handleResolveLog(log.id)}
                            className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                            title="Mark as Resolved"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteLog(log.id)}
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

        {/* Log Details Modal */}
        {selectedLog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Log Details</h3>
                  <button
                    onClick={() => setSelectedLog(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="px-6 py-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Level</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(selectedLog.level)}`}>
                      {selectedLog.level.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedLog.status)}`}>
                      {selectedLog.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Timestamp</label>
                  <p className="text-sm text-gray-900">{selectedLog.timestamp}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Module</label>
                  <p className="text-sm text-gray-900">{selectedLog.module}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Operation</label>
                  <p className="text-sm text-gray-900">{selectedLog.operation}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Message</label>
                  <p className="text-sm text-gray-900">{selectedLog.message}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Details</label>
                  <p className="text-sm text-gray-900">{selectedLog.details}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">User</label>
                    <p className="text-sm text-gray-900">{selectedLog.user}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">System</label>
                    <p className="text-sm text-gray-900">{selectedLog.system}</p>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedLog(null)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                {selectedLog.status !== 'resolved' && (
                  <button
                    onClick={() => {
                      handleResolveLog(selectedLog.id)
                      setSelectedLog(null)
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Mark as Resolved
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
