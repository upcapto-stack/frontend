'use client'

import { useState } from 'react'
import { Plus, Search, FileText, Download, Eye, Send, DollarSign, AlertCircle, CheckCircle, Clock, Check, Eye as EyeIcon, Search as SearchIcon, Download as DownloadIcon, DollarSign as DollarIcon, Clock as ClockIcon, FileText as FileTextIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function InvoicesPage() {
  const [invoices] = useState([
    { id: 'INV-001', customer: 'Rajesh Kumar', date: '2024-10-10', dueDate: '2024-10-25', amount: 15890, status: 'paid', items: 3 },
    { id: 'INV-002', customer: 'Priya Sharma', date: '2024-10-09', dueDate: '2024-10-24', amount: 8900, status: 'pending', items: 2 },
    { id: 'INV-003', customer: 'Amit Patel', date: '2024-10-08', dueDate: '2024-10-23', amount: 32500, status: 'overdue', items: 5 },
    { id: 'INV-004', customer: 'Sneha Reddy', date: '2024-10-07', dueDate: '2024-10-22', amount: 5600, status: 'draft', items: 1 }
  ])

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'paid': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'pending': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock }
      case 'overdue': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: AlertCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-200', icon: FileText }
    }
  }

  const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0)
  const pendingAmount = invoices.filter(i => i.status === 'pending').reduce((sum, i) => sum + i.amount, 0)
  const overdueAmount = invoices.filter(i => i.status === 'overdue').reduce((sum, i) => sum + i.amount, 0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Invoices</h1>
          <p className="text-gray-200 mt-1">Manage your invoices and payments</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="h-5 w-5" />
          <span>Create Invoice</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Invoices</p>
              <p className="text-2xl font-bold text-white mt-1">{invoices.length}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Paid</p>
              <p className="text-2xl font-bold text-green-400 mt-1">₹{totalRevenue.toLocaleString()}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Pending</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">₹{pendingAmount.toLocaleString()}</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Overdue</p>
              <p className="text-2xl font-bold text-red-400 mt-1">₹{overdueAmount.toLocaleString()}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-400" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input type="text" placeholder="Search invoices..." className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" />
          </div>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Overdue</option>
            <option>Draft</option>
          </select>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Invoice #</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Due Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-200 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {invoices.map((invoice) => {
              const StatusIcon = getStatusBadge(invoice.status).icon
              return (
                <tr key={invoice.id} className="hover:bg-white/10">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-blue-400 mr-2" />
                      <span className="text-sm font-medium text-white">{invoice.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white">{invoice.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-200">{invoice.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-200">{invoice.dueDate}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-white">₹{invoice.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full w-fit ${getStatusBadge(invoice.status).bg}`}>
                      <StatusIcon className="h-3 w-3" />
                      <span className="capitalize">{invoice.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><Eye className="h-4 w-4" /></button>
                      <button className="p-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"><Download className="h-4 w-4" /></button>
                      <button className="p-2 text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg"><Send className="h-4 w-4" /></button>
                    </div>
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

