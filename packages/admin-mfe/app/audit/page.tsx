'use client'

import { useState } from 'react'
import { Search, Shield, User, FileText, Settings, Eye, Filter } from 'lucide-react'

export default function AuditLogsPage() {
  const [logs] = useState([
    { id: '1', action: 'User Login', user: 'admin@lenstrack.com', ip: '192.168.1.100', timestamp: '2024-10-10 14:30:25', module: 'Auth', status: 'success', details: 'Successful login attempt' },
    { id: '2', action: 'Product Updated', user: 'manager@lenstrack.com', ip: '192.168.1.105', timestamp: '2024-10-10 14:25:10', module: 'Inventory', status: 'success', details: 'Updated product SKU RB3025' },
    { id: '3', action: 'Order Created', user: 'sales@lenstrack.com', ip: '192.168.1.110', timestamp: '2024-10-10 14:20:45', module: 'Sales', status: 'success', details: 'Created order ORD-001' },
    { id: '4', action: 'Failed Login', user: 'unknown@example.com', ip: '45.123.45.67', timestamp: '2024-10-10 14:15:30', module: 'Auth', status: 'failed', details: 'Invalid credentials' },
    { id: '5', action: 'Settings Changed', user: 'admin@lenstrack.com', ip: '192.168.1.100', timestamp: '2024-10-10 14:10:15', module: 'Settings', status: 'success', details: 'Updated notification preferences' }
  ])

  const getStatusColor = (status: string) => {
    return status === 'success' 
      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
      : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
  }

  const getModuleIcon = (module: string) => {
    switch(module) {
      case 'Auth': return Shield
      case 'Inventory': return FileText
      case 'Settings': return Settings
      default: return User
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Shield className="h-8 w-8 mr-3 text-blue-600" />
            Audit Logs
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Track all system activities and changes</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Filter className="h-5 w-5" />
          <span>Advanced Filter</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Events</p>
              <p className="text-2xl font-bold text-white mt-1">{logs.length}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Successful</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{logs.filter(l => l.status === 'success').length}</p>
            </div>
            <Shield className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Failed</p>
              <p className="text-2xl font-bold text-red-400 mt-1">{logs.filter(l => l.status === 'failed').length}</p>
            </div>
            <Shield className="h-8 w-8 text-red-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Unique Users</p>
              <p className="text-2xl font-bold text-purple-400 mt-1">{new Set(logs.map(l => l.user)).size}</p>
            </div>
            <User className="h-8 w-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input type="text" placeholder="Search logs..." className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" />
          </div>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Modules</option>
            <option>Auth</option>
            <option>Inventory</option>
            <option>Sales</option>
            <option>Settings</option>
          </select>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Status</option>
            <option>Success</option>
            <option>Failed</option>
          </select>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Timestamp</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Action</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">IP Address</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Module</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-200 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {logs.map((log) => {
              const ModuleIcon = getModuleIcon(log.module)
              return (
                <tr key={log.id} className="hover:bg-white/10">
                  <td className="px-6 py-4 text-sm text-gray-200">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-white">{log.action}</div>
                    <div className="text-sm text-gray-200">{log.details}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white">{log.user}</td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-200">{log.ip}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <ModuleIcon className="h-4 w-4 text-blue-400" />
                      <span className="text-sm text-white">{log.module}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(log.status)}`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

