'use client'

import { useState, useEffect } from 'react'
import { Link, Download, RefreshCw, Eye, Edit, Trash2, FileText, BarChart3, TrendingUp, Calendar, Filter, ArrowRight, Plus, Settings, CheckCircle, AlertTriangle, Package, DollarSign, Users, Building, Star, Clock, MapPin } from 'lucide-react'

interface Report {
  id: string
  name: string
  type: string
  description: string
  status: 'generated' | 'pending' | 'failed'
  createdDate: string
  createdBy: string
  format: 'pdf' | 'excel' | 'csv'
  size: string
  lastGenerated: string
}

interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  frequency: string
  isActive: boolean
}

export default function InventoryReports() {
  const [reports, setReports] = useState<Report[]>([])
  const [templates, setTemplates] = useState<ReportTemplate[]>([])
  const [selectedReport, setSelectedReport] = useState<string>('')
  const [selectedFormat, setSelectedFormat] = useState<string>('pdf')
  const [selectedPeriod, setSelectedPeriod] = useState<string>('last-30-days')
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeDetails, setIncludeDetails] = useState(true)
  const [includeSummary, setIncludeSummary] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  // Mock data
  useEffect(() => {
    const mockReports: Report[] = [
      {
        id: '1',
        name: 'Stock Summary Report',
        type: 'Stock Analysis',
        description: 'Comprehensive stock level analysis with category breakdown',
        status: 'generated',
        createdDate: '2024-01-15',
        createdBy: 'admin',
        format: 'pdf',
        size: '2.5 MB',
        lastGenerated: '2024-01-15 10:30:00'
      },
      {
        id: '2',
        name: 'Movement Report',
        type: 'Movement Analysis',
        description: 'Inventory movement trends and patterns',
        status: 'generated',
        createdDate: '2024-01-14',
        createdBy: 'admin',
        format: 'excel',
        size: '1.8 MB',
        lastGenerated: '2024-01-14 15:45:00'
      },
      {
        id: '3',
        name: 'Value Report',
        type: 'Financial Analysis',
        description: 'Inventory value analysis and cost breakdown',
        status: 'generated',
        createdDate: '2024-01-13',
        createdBy: 'admin',
        format: 'pdf',
        size: '3.2 MB',
        lastGenerated: '2024-01-13 09:15:00'
      },
      {
        id: '4',
        name: 'Low Stock Alert',
        type: 'Alert Report',
        description: 'Items with low stock levels requiring attention',
        status: 'pending',
        createdDate: '2024-01-12',
        createdBy: 'system',
        format: 'pdf',
        size: '0.8 MB',
        lastGenerated: '2024-01-12 14:20:00'
      },
      {
        id: '5',
        name: 'Category Report',
        type: 'Category Analysis',
        description: 'Product category performance and distribution',
        status: 'generated',
        createdDate: '2024-01-11',
        createdBy: 'admin',
        format: 'excel',
        size: '2.1 MB',
        lastGenerated: '2024-01-11 11:30:00'
      },
      {
        id: '6',
        name: 'Location Report',
        type: 'Location Analysis',
        description: 'Inventory distribution across different locations',
        status: 'generated',
        createdDate: '2024-01-10',
        createdBy: 'admin',
        format: 'pdf',
        size: '1.5 MB',
        lastGenerated: '2024-01-10 16:45:00'
      },
      {
        id: '7',
        name: 'Supplier Report',
        type: 'Supplier Analysis',
        description: 'Supplier performance and delivery analysis',
        status: 'generated',
        createdDate: '2024-01-09',
        createdBy: 'admin',
        format: 'excel',
        size: '2.8 MB',
        lastGenerated: '2024-01-09 13:15:00'
      },
      {
        id: '8',
        name: 'Timeline Report',
        type: 'Historical Analysis',
        description: 'Historical inventory trends and timeline analysis',
        status: 'failed',
        createdDate: '2024-01-08',
        createdBy: 'admin',
        format: 'pdf',
        size: '0 MB',
        lastGenerated: '2024-01-08 10:00:00'
      }
    ]
    setReports(mockReports)

    const mockTemplates: ReportTemplate[] = [
      {
        id: '1',
        name: 'Stock Summary Report',
        description: 'Comprehensive stock level analysis',
        category: 'Stock Analysis',
        frequency: 'Daily',
        isActive: true
      },
      {
        id: '2',
        name: 'Movement Report',
        description: 'Inventory movement trends',
        category: 'Movement Analysis',
        frequency: 'Weekly',
        isActive: true
      },
      {
        id: '3',
        name: 'Value Report',
        description: 'Inventory value analysis',
        category: 'Financial Analysis',
        frequency: 'Monthly',
        isActive: true
      },
      {
        id: '4',
        name: 'Low Stock Alert',
        description: 'Low stock level alerts',
        category: 'Alert Report',
        frequency: 'Daily',
        isActive: true
      },
      {
        id: '5',
        name: 'Category Report',
        description: 'Product category analysis',
        category: 'Category Analysis',
        frequency: 'Weekly',
        isActive: true
      },
      {
        id: '6',
        name: 'Location Report',
        description: 'Location-based inventory analysis',
        category: 'Location Analysis',
        frequency: 'Monthly',
        isActive: true
      },
      {
        id: '7',
        name: 'Supplier Report',
        description: 'Supplier performance analysis',
        category: 'Supplier Analysis',
        frequency: 'Monthly',
        isActive: true
      },
      {
        id: '8',
        name: 'Timeline Report',
        description: 'Historical inventory trends',
        category: 'Historical Analysis',
        frequency: 'Quarterly',
        isActive: false
      }
    ]
    setTemplates(mockTemplates)
  }, [])

  const handleGenerateReport = async () => {
    if (!selectedReport) {
      alert('Please select a report type')
      return
    }

    setIsGenerating(true)
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 3000))
      alert('Report generated successfully!')
    } catch (error) {
      alert('Error generating report. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadReport = (reportId: string) => {
    console.log('Downloading report:', reportId)
    alert('Report download started!')
  }

  const handleEmailReport = (reportId: string) => {
    console.log('Emailing report:', reportId)
    alert('Report email sent!')
  }

  const handlePrintReport = (reportId: string) => {
    console.log('Printing report:', reportId)
    alert('Report sent to printer!')
  }

  const handleShareReport = (reportId: string) => {
    console.log('Sharing report:', reportId)
    alert('Report share link generated!')
  }

  const handleDeleteReport = (reportId: string) => {
    if (confirm('Are you sure you want to delete this report?')) {
      setReports(prev => prev.filter(report => report.id !== reportId))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'generated':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'generated':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'failed':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      default:
        return <FileText className="w-4 h-4 text-gray-500" />
    }
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf':
        return <FileText className="w-4 h-4 text-red-500" />
      case 'excel':
        return <BarChart3 className="w-4 h-4 text-green-500" />
      case 'csv':
        return <Package className="w-4 h-4 text-blue-500" />
      default:
        return <FileText className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">📊</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Inventory Reports</h1>
                  <p className="text-sm text-gray-600">Generate and manage inventory reports</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Eye className="w-4 h-4" />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Report Generation */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <h2 className="text-lg font-semibold text-gray-900">Generate New Report</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                <select
                  value={selectedReport}
                  onChange={(e) => setSelectedReport(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Report Type</option>
                  <option value="stock-summary">Stock Summary Report</option>
                  <option value="movement">Movement Report</option>
                  <option value="value">Value Report</option>
                  <option value="low-stock">Low Stock Alert</option>
                  <option value="category">Category Report</option>
                  <option value="location">Location Report</option>
                  <option value="supplier">Supplier Report</option>
                  <option value="timeline">Timeline Report</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Period</label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="last-7-days">Last 7 Days</option>
                  <option value="last-30-days">Last 30 Days</option>
                  <option value="last-90-days">Last 90 Days</option>
                  <option value="last-year">Last Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                <select
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="pdf">PDF</option>
                  <option value="excel">Excel</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Include Charts</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeDetails}
                      onChange={(e) => setIncludeDetails(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Include Details</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeSummary}
                      onChange={(e) => setIncludeSummary(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Include Summary</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleGenerateReport}
                disabled={isGenerating || !selectedReport}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FileText className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                {isGenerating ? 'Generating...' : 'Generate Report'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Reports */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <h2 className="text-lg font-semibold text-gray-900">Quick Reports</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <BarChart3 className="w-8 h-8 text-blue-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Stock Summary</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <TrendingUp className="w-8 h-8 text-green-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Movement Report</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <DollarSign className="w-8 h-8 text-purple-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Value Report</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <AlertTriangle className="w-8 h-8 text-red-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Low Stock</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Package className="w-8 h-8 text-orange-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Category Report</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <MapPin className="w-8 h-8 text-indigo-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Location Report</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Building className="w-8 h-8 text-teal-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Supplier Report</span>
              </button>
              <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Calendar className="w-8 h-8 text-pink-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Timeline</span>
              </button>
            </div>
          </div>
        </div>

        {/* Report Preview */}
        {showPreview && (
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <h2 className="text-lg font-semibold text-gray-900">Report Preview</h2>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Stock Summary Report - January 2024</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Total Items</p>
                    <p className="text-2xl font-bold text-gray-900">1,350</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">In Stock</p>
                    <p className="text-2xl font-bold text-green-600">1,250</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Low Stock</p>
                    <p className="text-2xl font-bold text-yellow-600">45</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Out of Stock</p>
                    <p className="text-2xl font-bold text-red-600">55</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Total Value: ₹45.2L | Average Price: ₹33.5K | Categories: 8</p>
                </div>
                <div className="mt-4 flex justify-center gap-4">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Download className="w-4 h-4 inline mr-2" />
                    Download PDF
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    <Eye className="w-4 h-4 inline mr-2" />
                    Email Report
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                    <Package className="w-4 h-4 inline mr-2" />
                    Print
                  </button>
                  <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                    <Users className="w-4 h-4 inline mr-2" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Generated Reports */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Generated Reports</h2>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Format</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/20">
                  {reports.map((report) => (
                    <tr key={report.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{report.name}</div>
                          <div className="text-sm text-gray-500">{report.description}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(report.status)}
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                            {report.status.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getFormatIcon(report.format)}
                          <span className="text-sm text-gray-900">{report.format.toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.size}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.lastGenerated}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDownloadReport(report.id)}
                            className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleEmailReport(report.id)}
                            className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                            title="Email"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handlePrintReport(report.id)}
                            className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50"
                            title="Print"
                          >
                            <Package className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleShareReport(report.id)}
                            className="text-orange-600 hover:text-orange-900 p-1 rounded hover:bg-orange-50"
                            title="Share"
                          >
                            <Users className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteReport(report.id)}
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

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing 1-{reports.length} of {reports.length} reports
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">2</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">3</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}