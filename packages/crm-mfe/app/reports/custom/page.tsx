'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  FileText,
  BarChart3,
  Eye,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  RefreshCw,
  CheckCircle,
  Clock,
  Star,
  Share2,
  Calendar,
  Activity
} from 'lucide-react'

export default function CustomReports() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [showReportBuilder, setShowReportBuilder] = useState(false)
  const [filterType, setFilterType] = useState('all')

  const reports = [
    { id: 'REP-001', name: 'Sales Report', type: 'Financial', category: 'Sales', views: 200, performance: '95%', status: 'Active' },
    { id: 'REP-002', name: 'Customer Report', type: 'Customer', category: 'CRM', views: 150, performance: '90%', status: 'Active' },
    { id: 'REP-003', name: 'Inventory Report', type: 'Inventory', category: 'Stock', views: 100, performance: '85%', status: 'Active' },
    { id: 'REP-004', name: 'Marketing Report', type: 'Marketing', category: 'Campaign', views: 80, performance: '90%', status: 'Active' },
    { id: 'REP-005', name: 'Performance Report', type: 'Performance', category: 'HR', views: 120, performance: '95%', status: 'Active' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="h-7 w-7 text-blue-600" />
                📊 Custom Reports
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Create & Manage Custom Reports
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" onClick={() => setShowReportBuilder(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Report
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
        {/* Report Overview */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">REPORT OVERVIEW</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Reports</span>
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">25</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View All]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Active Reports</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">20</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Active]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Draft Reports</span>
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">5</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Draft]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Shared Reports</span>
                <Share2 className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">10</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Shared]
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Report Views</span>
                <Eye className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1,200</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Report Performance</span>
                <Activity className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">95%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Data Accuracy</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">99.5%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">User Satisfaction</span>
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">4.8/5 Stars</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg border p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Reports</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="shared">Shared</option>
            </select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Report List */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">REPORT LIST</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Report ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Views</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Performance</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{report.id}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{report.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{report.type}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{report.category}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{report.views}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{report.performance}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        ✅ {report.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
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

        {/* Report Builder */}
        {showReportBuilder && (
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">REPORT CREATION</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter report name"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select type</option>
                    <option>Financial</option>
                    <option>Customer</option>
                    <option>Inventory</option>
                    <option>Marketing</option>
                    <option>Performance</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select category</option>
                    <option>Sales</option>
                    <option>CRM</option>
                    <option>Stock</option>
                    <option>Campaign</option>
                    <option>HR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select priority</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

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
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filters
                </label>
                <input
                  type="text"
                  placeholder="Add filters"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Columns
                </label>
                <input
                  type="text"
                  placeholder="Select columns"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Charts
                </label>
                <input
                  type="text"
                  placeholder="Add charts"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Create Report
                </Button>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button variant="outline" onClick={() => setShowReportBuilder(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

