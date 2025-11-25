'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { 
  ArrowLeft,
  BarChart3,
  Save,
  Download,
  Plus,
  Edit,
  Trash2,
  FileText,
  Mail
} from 'lucide-react'

export default function ReportingPage() {
  const router = useRouter()
  const [reports, setReports] = useState([
    { id: 1, name: 'Monthly Performance Report', frequency: 'Monthly', format: 'PDF', recipients: 5, status: 'active' },
    { id: 2, name: 'Quarterly Analytics', frequency: 'Quarterly', format: 'Excel', recipients: 3, status: 'active' },
    { id: 3, name: 'Annual Summary', frequency: 'Yearly', format: 'PDF', recipients: 10, status: 'active' },
  ])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/performance/admin')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Reporting Configuration</span>
              </div>
            </div>
            <button 
              onClick={() => alert('Generate custom report')}
              className="bg-purple-500 hover:bg-purple-600 active:bg-purple-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Report</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Reports List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Configured Reports</h3>
            
            <div className="space-y-3">
              {reports.map((report) => (
                <div 
                  key={report.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:border-gray-600 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm sm:text-base">{report.name}</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                        {report.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                      <span>Frequency: {report.frequency}</span>
                      <span>Format: {report.format}</span>
                      <span className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        Recipients: {report.recipients}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => alert(`Download report: ${report.name}`)}
                      className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded transition-colors"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => alert(`Edit report: ${report.name}`)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => {
                        if (confirm(`Delete report: ${report.name}?`)) {
                          setReports(reports.filter(r => r.id !== report.id))
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add/Edit Report */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add/Edit Report</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Report Name</label>
                <input 
                  type="text"
                  placeholder="Enter report name..."
                  className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Frequency</label>
                  <select className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Quarterly</option>
                    <option>Yearly</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Format</label>
                  <select className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                    <option>PDF</option>
                    <option>Excel</option>
                    <option>CSV</option>
                    <option>JSON</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">Recipients (Email addresses, comma-separated)</label>
                <input 
                  type="text"
                  placeholder="email1@example.com, email2@example.com..."
                  className="w-full p-2.5 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button 
                  onClick={() => alert('Report configuration saved!')}
                  className="bg-purple-500 hover:bg-purple-600 active:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 shadow-sm hover:shadow-md active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  Save Configuration
                </button>
                <button 
                  onClick={() => router.push('/performance/admin')}
                  className="border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg transition-colors duration-200 active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






