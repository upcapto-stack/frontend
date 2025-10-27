'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Download,
  Upload,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Trash2,
  Plus,
  RefreshCw,
  Filter,
  File,
  FileSpreadsheet,
  Database,
  Activity
} from 'lucide-react'

export default function DataExport() {
  const router = useRouter()
  const [showExportForm, setShowExportForm] = useState(false)

  const exports = [
    { id: 'EXP-001', name: 'Sales Data', type: 'Data', format: 'CSV', size: '25 MB', date: '2024-01-15', status: 'Completed' },
    { id: 'EXP-002', name: 'Customer Data', type: 'Data', format: 'Excel', size: '15 MB', date: '2024-01-14', status: 'Completed' },
    { id: 'EXP-003', name: 'Report Data', type: 'Report', format: 'PDF', size: '5 MB', date: '2024-01-13', status: 'Completed' },
    { id: 'EXP-004', name: 'Analytics Data', type: 'Analytics', format: 'CSV', size: '30 MB', date: '2024-01-12', status: 'Processing' },
    { id: 'EXP-005', name: 'Performance Data', type: 'Performance', format: 'Excel', size: '20 MB', date: '2024-01-11', status: 'Failed' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Download className="h-7 w-7 text-blue-600" />
                📤 Data Export
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Export Data in Multiple Formats
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" onClick={() => setShowExportForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Export
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push('/reports')}>
                Back to Reports
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Export Overview */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">EXPORT OVERVIEW</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Exports</span>
                <Download className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">50</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View All]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Successful Exports</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">45</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Successful]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Failed Exports</span>
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">3</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Failed]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Pending Exports</span>
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">2</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Pending]
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Export Formats</span>
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-sm font-bold text-gray-900">CSV, Excel, PDF</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Formats]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Export Size</span>
                <Database className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-sm font-bold text-gray-900">50 MB Average</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Export Time</span>
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-sm font-bold text-gray-900">2.5 minutes</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Export Quality</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-sm font-bold text-gray-900">99%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>
        </div>

        {/* Export List */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">EXPORT LIST</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Export ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Format</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Size</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {exports.map((exp) => (
                  <tr key={exp.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{exp.id}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{exp.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{exp.type}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-sm text-gray-900">
                        {exp.format === 'CSV' && <File className="h-4 w-4 text-green-600" />}
                        {exp.format === 'Excel' && <FileSpreadsheet className="h-4 w-4 text-green-600" />}
                        {exp.format === 'PDF' && <FileText className="h-4 w-4 text-red-600" />}
                        {exp.format}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{exp.size}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{exp.date}</td>
                    <td className="py-3 px-4">
                      {exp.status === 'Completed' && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          ✅ {exp.status}
                        </span>
                      )}
                      {exp.status === 'Processing' && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          ⏳ {exp.status}
                        </span>
                      )}
                      {exp.status === 'Failed' && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          ❌ {exp.status}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Export Creation Form */}
        {showExportForm && (
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">EXPORT CREATION</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data Source
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select data source</option>
                    <option>Sales Data</option>
                    <option>Customer Data</option>
                    <option>Inventory Data</option>
                    <option>Marketing Data</option>
                    <option>Performance Data</option>
                    <option>Financial Data</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Format
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select format</option>
                    <option>CSV</option>
                    <option>Excel (XLSX)</option>
                    <option>PDF</option>
                    <option>JSON</option>
                    <option>XML</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Range
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    placeholder="Start date"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="date"
                    placeholder="End date"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filters
                </label>
                <input
                  type="text"
                  placeholder="Add filters (e.g., status=active, category=sales)"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Columns to Export
                </label>
                <input
                  type="text"
                  placeholder="Select columns (leave empty for all columns)"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Create Export
                </Button>
                <Button variant="outline" onClick={() => setShowExportForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Export Formats Info */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">SUPPORTED EXPORT FORMATS</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <File className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">CSV</div>
                  <div className="text-xs text-gray-600">Comma-Separated Values</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Best for spreadsheet applications and data analysis tools. Compatible with Excel, Google Sheets.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileSpreadsheet className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Excel (XLSX)</div>
                  <div className="text-xs text-gray-600">Microsoft Excel Format</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Native Excel format with support for multiple sheets, formulas, and formatting.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">PDF</div>
                  <div className="text-xs text-gray-600">Portable Document Format</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Best for reports and documents. Maintains formatting and can be easily shared.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Database className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">JSON</div>
                  <div className="text-xs text-gray-600">JavaScript Object Notation</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Best for API integration and web applications. Machine-readable format.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Database className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">XML</div>
                  <div className="text-xs text-gray-600">Extensible Markup Language</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Best for enterprise integrations and legacy systems. Structured data format.
              </p>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Database className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">SQL</div>
                  <div className="text-xs text-gray-600">SQL Database Dump</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Best for database migrations and backups. Direct import into SQL databases.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">QUICK ACTIONS</h2>
          
          <div className="flex flex-wrap gap-4">
            <Button onClick={() => setShowExportForm(true)}>
              <Download className="h-4 w-4 mr-2" />
              Create Export
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/custom')}>
              <FileText className="h-4 w-4 mr-2" />
              View Reports
            </Button>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter Exports
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh List
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

