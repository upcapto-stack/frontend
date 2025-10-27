'use client'

import { useState, useEffect } from 'react'
import { Download, Eye, Trash2, RefreshCw, FileText, Calendar, BarChart3, Mail, Share } from 'lucide-react'

interface Report {
  id: string
  name: string
  type: string
  generatedDate: string
  status: 'completed' | 'generating' | 'failed'
  size: string
  format: string
  store: string
  period: string
}

export default function ERPReports() {
  const [reports, setReports] = useState<Report[]>([])
  const [reportType, setReportType] = useState('aging')
  const [selectedStore, setSelectedStore] = useState('Head Office')
  const [reportPeriod, setReportPeriod] = useState('30')
  const [reportFormat, setReportFormat] = useState('pdf')
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeDetails, setIncludeDetails] = useState(true)
  const [includeSummary, setIncludeSummary] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)

  // Mock data
  useEffect(() => {
    const mockReports: Report[] = [
      {
        id: 'RPT001',
        name: 'Aging_Analysis_Jan2024.pdf',
        type: 'Aging Analysis Report',
        generatedDate: '2024-01-20',
        status: 'completed',
        size: '2.4 MB',
        format: 'PDF',
        store: 'Head Office',
        period: 'Last 30 Days'
      },
      {
        id: 'RPT002',
        name: 'Aging_Summary_Dec2023.pdf',
        type: 'Aging Summary Report',
        generatedDate: '2023-12-15',
        status: 'completed',
        size: '1.8 MB',
        format: 'PDF',
        store: 'Head Office',
        period: 'Last 30 Days'
      },
      {
        id: 'RPT003',
        name: 'Aging_Report_Nov2023.pdf',
        type: 'Aging Analysis Report',
        generatedDate: '2023-11-10',
        status: 'completed',
        size: '2.1 MB',
        format: 'PDF',
        store: 'Branch Office 1',
        period: 'Last 30 Days'
      },
      {
        id: 'RPT004',
        name: 'Aging_Analysis_Oct2023.pdf',
        type: 'Aging Analysis Report',
        generatedDate: '2023-10-05',
        status: 'completed',
        size: '2.3 MB',
        format: 'PDF',
        store: 'Warehouse 1',
        period: 'Last 30 Days'
      },
      {
        id: 'RPT005',
        name: 'Stock_Movement_Jan2024.xlsx',
        type: 'Stock Movement Report',
        generatedDate: '2024-01-18',
        status: 'completed',
        size: '3.2 MB',
        format: 'Excel',
        store: 'Head Office',
        period: 'Last 30 Days'
      }
    ]
    setReports(mockReports)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'generating': return 'bg-yellow-100 text-yellow-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✅'
      case 'generating': return '⏳'
      case 'failed': return '❌'
      default: return '⏳'
    }
  }

  const handleGenerateReport = async () => {
    setIsGenerating(true)
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsGenerating(false)
    
    // Add new report to list
    const newReport: Report = {
      id: `RPT${String(reports.length + 1).padStart(3, '0')}`,
      name: `${reportType}_${selectedStore.replace(' ', '_')}_${new Date().toISOString().split('T')[0]}.${reportFormat.toLowerCase()}`,
      type: reportType,
      generatedDate: new Date().toISOString().split('T')[0],
      status: 'completed',
      size: '2.1 MB',
      format: reportFormat.toUpperCase(),
      store: selectedStore,
      period: `Last ${reportPeriod} Days`
    }
    setReports(prev => [newReport, ...prev])
  }

  const handleDownload = (reportId: string) => {
    // Simulate download
    console.log(`Downloading report ${reportId}`)
  }

  const handleView = (reportId: string) => {
    // Simulate view
    console.log(`Viewing report ${reportId}`)
  }

  const handleDelete = (reportId: string) => {
    setReports(prev => prev.filter(report => report.id !== reportId))
  }

  const reportTypes = [
    'Aging Analysis Report',
    'Aging Summary Report',
    'Stock Movement Report',
    'Product Performance Report',
    'Value Analysis Report',
    'Location Analytics Report',
    'Time-based Report'
  ]

  const stores = [
    'Head Office',
    'Branch Office 1',
    'Branch Office 2',
    'Warehouse 1',
    'Warehouse 2'
  ]

  const periods = [
    { value: '7', label: 'Last 7 Days' },
    { value: '30', label: 'Last 30 Days' },
    { value: '90', label: 'Last 90 Days' },
    { value: '365', label: 'Last Year' }
  ]

  const formats = [
    { value: 'pdf', label: 'PDF' },
    { value: 'excel', label: 'Excel' },
    { value: 'csv', label: 'CSV' }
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
                  <span className="text-white text-xl">📊</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">ERP Reports</h1>
                  <p className="text-sm text-gray-600">Generate and manage ERP reports</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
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
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Generate New Report</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {reportTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Store</label>
              <select
                value={selectedStore}
                onChange={(e) => setSelectedStore(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {stores.map(store => (
                  <option key={store} value={store}>{store}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Period</label>
              <select
                value={reportPeriod}
                onChange={(e) => setReportPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {periods.map(period => (
                  <option key={period.value} value={period.value}>{period.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
              <select
                value={reportFormat}
                onChange={(e) => setReportFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {formats.map(format => (
                  <option key={format.value} value={format.value}>{format.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Include</label>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeCharts}
                  onChange={(e) => setIncludeCharts(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Charts</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeDetails}
                  onChange={(e) => setIncludeDetails(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Details</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeSummary}
                  onChange={(e) => setIncludeSummary(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Summary</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FileText className="w-4 h-4" />
            {isGenerating ? 'Generating...' : 'Generate Report'}
          </button>
        </div>

        {/* Generated Reports */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Generated Reports</h3>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  Download All
                </button>
                <button className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Mail className="w-4 h-4" />
                  Email Reports
                </button>
                <button className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Trash2 className="w-4 h-4" />
                  Delete Old
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Generated Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Store</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {reports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{report.name}</div>
                          <div className="text-sm text-gray-500">{report.format}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.type}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.generatedDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                        {getStatusIcon(report.status)}
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.size}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.store}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDownload(report.id)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleView(report.id)}
                          className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(report.id)}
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

          {reports.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reports generated</h3>
              <p className="text-gray-600">Generate your first report using the form above</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
