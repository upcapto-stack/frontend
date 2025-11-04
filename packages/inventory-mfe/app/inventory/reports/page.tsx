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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Page Header */}
      <div className="px-4 sm:px-6 py-4 sm:py-6 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-600 dark:bg-green-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
              <BarChart3 className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">Inventory Reports</h1>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Generate and manage inventory reports</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm sm:text-base"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
              <span className="sm:hidden">Preview</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm sm:text-base">
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-4 sm:space-y-6">
        {/* Report Generation */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Generate New Report</h2>
          </div>
          <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Report Type</label>
                <select
                  value={selectedReport}
                  onChange={(e) => setSelectedReport(e.target.value)}
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Period</label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="last-7-days">Last 7 Days</option>
                  <option value="last-30-days">Last 30 Days</option>
                  <option value="last-90-days">Last 90 Days</option>
                  <option value="last-year">Last Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Format</label>
                <select
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="pdf">PDF</option>
                  <option value="excel">Excel</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Options</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">Include Charts</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeDetails}
                      onChange={(e) => setIncludeDetails(e.target.checked)}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">Include Details</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeSummary}
                      onChange={(e) => setIncludeSummary(e.target.checked)}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">Include Summary</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
              <button
                onClick={handleGenerateReport}
                disabled={isGenerating || !selectedReport}
                className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                <FileText className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{isGenerating ? 'Generating...' : 'Generate Report'}</span>
                <span className="sm:hidden">{isGenerating ? 'Generating...' : 'Generate'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Reports */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Quick Reports</h2>
          </div>
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Stock Summary</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-green-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Movement Report</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Value Report</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Low Stock</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Package className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Category Report</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Location Report</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Building className="w-6 h-6 sm:w-8 sm:h-8 text-teal-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Supplier Report</span>
              </button>
              <button className="flex flex-col items-center p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-pink-500 mb-1 sm:mb-2" />
                <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white text-center">Timeline</span>
              </button>
            </div>
          </div>
        </div>

        {/* Report Preview */}
        {showPreview && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg mb-4 sm:mb-6">
            <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Report Preview</h2>
            </div>
            <div className="p-4 sm:p-6">
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 sm:p-6 lg:p-8 text-center">
                <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 dark:text-gray-500 mx-auto mb-3 sm:mb-4" />
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">Stock Summary Report - January 2024</h3>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Items</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">1,350</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">In Stock</p>
                    <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">1,250</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Low Stock</p>
                    <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">45</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Out of Stock</p>
                    <p className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">55</p>
                  </div>
                </div>
                <div className="text-center mb-4 sm:mb-6">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Value: ₹45.2L | Average Price: ₹33.5K | Categories: 8</p>
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4">
                  <button className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-xs sm:text-sm">
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download PDF</span>
                    <span className="sm:hidden">PDF</span>
                  </button>
                  <button className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-xs sm:text-sm">
                    <Eye className="w-4 h-4" />
                    <span className="hidden sm:inline">Email Report</span>
                    <span className="sm:hidden">Email</span>
                  </button>
                  <button className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-purple-600 dark:bg-purple-500 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors text-xs sm:text-sm">
                    <Package className="w-4 h-4" />
                    Print
                  </button>
                  <button className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-gray-600 dark:bg-gray-500 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors text-xs sm:text-sm">
                    <Users className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Generated Reports */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Generated Reports</h2>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm">
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                <div className="overflow-hidden">
                  <table className="w-full min-w-[600px] sm:min-w-[800px] divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Report Name</th>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">Type</th>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Format</th>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Size</th>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Created</th>
                    <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {reports.map((report) => (
                    <tr key={report.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-3 sm:px-4 lg:px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{report.name}</div>
                          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                            <span className="sm:hidden">{report.type}</span>
                            <span className="hidden md:inline">{report.description}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white hidden sm:table-cell">{report.type}</td>
                      <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(report.status)}
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                            {report.status.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          {getFormatIcon(report.format)}
                          <span className="text-sm text-gray-900 dark:text-white">{report.format.toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white hidden lg:table-cell">{report.size}</td>
                      <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white hidden lg:table-cell">{report.lastGenerated}</td>
                      <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <button
                            onClick={() => handleDownloadReport(report.id)}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleEmailReport(report.id)}
                            className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 p-1 rounded hover:bg-green-50 dark:hover:bg-green-900/20"
                            title="Email"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handlePrintReport(report.id)}
                            className="text-purple-600 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 p-1 rounded hover:bg-purple-50 dark:hover:bg-purple-900/20 hidden sm:inline-flex items-center"
                            title="Print"
                          >
                            <Package className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleShareReport(report.id)}
                            className="text-orange-600 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-300 p-1 rounded hover:bg-orange-50 dark:hover:bg-orange-900/20 hidden sm:inline-flex items-center"
                            title="Share"
                          >
                            <Users className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteReport(report.id)}
                            className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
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
            </div>

            {/* Pagination */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
              <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Showing 1-{reports.length} of {reports.length} reports
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 dark:bg-blue-500 text-white rounded text-xs sm:text-sm">1</button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hidden sm:inline-block">2</button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hidden sm:inline-block">3</button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}