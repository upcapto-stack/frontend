'use client'

import { useState } from 'react'
import { Plus, Calendar, CheckCircle, XCircle, Clock, Filter, X, Check, X as XIcon, Filter as FilterIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function LeavesPage() {
  const [leaves] = useState([
    { id: 'LV-001', empId: 'EMP001', name: 'Ramesh Gupta', type: 'Sick Leave', from: '2024-10-15', to: '2024-10-17', days: 3, status: 'approved', reason: 'Medical checkup' },
    { id: 'LV-002', empId: 'EMP002', name: 'Kavita Singh', type: 'Casual Leave', from: '2024-10-20', to: '2024-10-21', days: 2, status: 'pending', reason: 'Personal work' },
    { id: 'LV-003', empId: 'EMP003', name: 'Suresh Kumar', type: 'Annual Leave', from: '2024-10-25', to: '2024-10-30', days: 6, status: 'approved', reason: 'Vacation' },
    { id: 'LV-004', empId: 'EMP004', name: 'Anita Desai', type: 'Sick Leave', from: '2024-10-12', to: '2024-10-12', days: 1, status: 'rejected', reason: 'Fever' }
  ])

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'pending': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock }
      case 'rejected': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-200', icon: Calendar }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Leave Management</h1>
          <p className="text-gray-200 mt-1">Manage employee leave requests</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="h-5 w-5" />
          <span>Apply Leave</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Requests</p>
              <p className="text-2xl font-bold text-white mt-1">{leaves.length}</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Approved</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{leaves.filter(l => l.status === 'approved').length}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Pending</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">{leaves.filter(l => l.status === 'pending').length}</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Rejected</p>
              <p className="text-2xl font-bold text-red-400 mt-1">{leaves.filter(l => l.status === 'rejected').length}</p>
            </div>
            <XCircle className="h-8 w-8 text-red-400" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex space-x-4">
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Types</option>
            <option>Sick Leave</option>
            <option>Casual Leave</option>
            <option>Annual Leave</option>
          </select>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Status</option>
            <option>Approved</option>
            <option>Pending</option>
            <option>Rejected</option>
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 border border-white/30 rounded-lg hover:bg-white/10 text-gray-200">
            <Filter className="h-5 w-5" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Leave Table */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Leave Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">From</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">To</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Days</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Reason</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-200 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {leaves.map((leave) => {
              const StatusIcon = getStatusBadge(leave.status).icon
              return (
                <tr key={leave.id} className="hover:bg-white/10">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-white">{leave.name}</div>
                      <div className="text-sm text-gray-200">{leave.empId}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white">{leave.type}</td>
                  <td className="px-6 py-4 text-sm text-gray-200">{leave.from}</td>
                  <td className="px-6 py-4 text-sm text-gray-200">{leave.to}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-blue-400">{leave.days}</td>
                  <td className="px-6 py-4 text-sm text-gray-200">{leave.reason}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full w-fit ${getStatusBadge(leave.status).bg}`}>
                      <StatusIcon className="h-3 w-3" />
                      <span className="capitalize">{leave.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {leave.status === 'pending' && (
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"><CheckCircle className="h-4 w-4" /></button>
                        <button className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><XCircle className="h-4 w-4" /></button>
                      </div>
                    )}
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

