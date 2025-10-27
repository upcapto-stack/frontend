'use client'

import { useState, useEffect } from 'react'
import { Download, Mail, Printer, Share, BarChart3, PieChart, TrendingUp, FileText, Calendar, DollarSign, Users, MapPin } from 'lucide-react'

interface ReportData {
  totalAssets: number
  availableAssets: number
  assignedAssets: number
  maintenanceAssets: number
  retiredAssets: number
  totalValue: number
  averageAge: number
  utilizationRate: number
  categoryBreakdown: { category: string; count: number; value: number }[]
  locationBreakdown: { location: string; count: number; value: number }[]
  statusBreakdown: { status: string; count: number; percentage: number }[]
  monthlyTrends: { month: string; assets: number; value: number }[]
}

export default function AssetReports() {
  const [reportType, setReportType] = useState('summary')
  const [reportPeriod, setReportPeriod] = useState('30')
  const [reportFormat, setReportFormat] = useState('pdf')
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeDetails, setIncludeDetails] = useState(true)
  const [includeSummary, setIncludeSummary] = useState(true)
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  // Mock report data
  useEffect(() => {
    const mockData: ReportData = {
      totalAssets: 234,
      availableAssets: 125,
      assignedAssets: 89,
      maintenanceAssets: 12,
      retiredAssets: 8,
      totalValue: 45200000,
      averageAge: 2.3,
      utilizationRate: 78,
      categoryBreakdown: [
        { category: 'IT Equipment', count: 145, value: 32000000 },
        { category: 'Furniture', count: 67, value: 8500000 },
        { category: 'Vehicles', count: 15, value: 3500000 },
        { category: 'Machinery', count: 7, value: 1200000 }
      ],
      locationBreakdown: [
        { location: 'Head Office', count: 156, value: 28000000 },
        { location: 'Branch Office', count: 45, value: 8500000 },
        { location: 'Warehouse', count: 23, value: 4200000 },
        { location: 'Conference Room', count: 10, value: 4500000 }
      ],
      statusBreakdown: [
        { status: 'Available', count: 125, percentage: 53.4 },
        { status: 'Assigned', count: 89, percentage: 38.0 },
        { status: 'Maintenance', count: 12, percentage: 5.1 },
        { status: 'Retired', count: 8, percentage: 3.4 }
      ],
      monthlyTrends: [
        { month: 'Jan 2024', assets: 15, value: 2500000 },
        { month: 'Feb 2024', assets: 12, value: 1800000 },
        { month: 'Mar 2024', assets: 18, value: 3200000 },
        { month: 'Apr 2024', assets: 8, value: 1200000 }
      ]
    }
    setReportData(mockData)
  }, [])

  const reportTypes = [
    { id: 'summary', name: 'Asset Summary', icon: BarChart3, description: 'Overview of all assets' },
    { id: 'utilization', name: 'Utilization Report', icon: TrendingUp, description: 'Asset usage analysis' },
    { id: 'value', name: 'Value Report', icon: DollarSign, description: 'Financial asset valuation' },
    { id: 'assignment', name: 'Assignment Report', icon: Users, description: 'Employee asset assignments' },
    { id: 'location', name: 'Location Report', icon: MapPin, description: 'Asset distribution by location' },
    { id: 'purchase', name: 'Purchase Report', icon: Calendar, description: 'Asset acquisition history' },
    { id: 'disposal', name: 'Disposal Report', icon: FileText, description: 'Asset retirement tracking' }
  ]

  const handleGenerateReport = async () => {
    setIsGenerating(true)
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsGenerating(false)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-IN').format(num)
  }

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
                  <h1 className="text-2xl font-bold text-gray-900">Asset Reports</h1>
                  <p className="text-sm text-gray-600">Comprehensive asset analytics and reporting</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Share className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Report Configuration */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {reportTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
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
                <option value="7">Last 7 Days</option>
                <option value="30">Last 30 Days</option>
                <option value="90">Last 90 Days</option>
                <option value="365">Last Year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
              <select
                value={reportFormat}
                onChange={(e) => setReportFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="pdf">PDF</option>
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? 'Generating...' : 'Generate Report'}
              </button>
            </div>
          </div>
          
          <div className="mt-4">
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
        </div>

        {/* Quick Reports */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Reports</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {reportTypes.map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  onClick={() => setReportType(type.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    reportType === type.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-blue-600" />
                    <div className="text-left">
                      <div className="font-medium text-gray-900">{type.name}</div>
                      <div className="text-xs text-gray-600">{type.description}</div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Report Preview */}
        {reportData && (
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {reportTypes.find(t => t.id === reportType)?.name} Report - {reportPeriod} Days
                </h3>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-3 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-blue-900">Total Assets</h4>
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-blue-900">{formatNumber(reportData.totalAssets)}</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-green-900">Available</h4>
                    <PieChart className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-green-900">{formatNumber(reportData.availableAssets)}</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-purple-900">Assigned</h4>
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-purple-900">{formatNumber(reportData.assignedAssets)}</div>
                </div>
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-orange-900">Total Value</h4>
                    <DollarSign className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-900">{formatCurrency(reportData.totalValue)}</div>
                </div>
              </div>

              {/* Charts and Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Breakdown */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Category Breakdown</h4>
                  <div className="space-y-3">
                    {reportData.categoryBreakdown.map((item, index) => (
                      <div key={item.category} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            index === 0 ? 'bg-blue-500' :
                            index === 1 ? 'bg-green-500' :
                            index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                          }`} />
                          <span className="text-sm font-medium text-gray-900">{item.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{item.count}</div>
                          <div className="text-xs text-gray-600">{formatCurrency(item.value)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status Breakdown */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Status Breakdown</h4>
                  <div className="space-y-3">
                    {reportData.statusBreakdown.map((item, index) => (
                      <div key={item.status} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            index === 0 ? 'bg-green-500' :
                            index === 1 ? 'bg-blue-500' :
                            index === 2 ? 'bg-yellow-500' : 'bg-gray-500'
                          }`} />
                          <span className="text-sm font-medium text-gray-900">{item.status}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{item.count}</div>
                          <div className="text-xs text-gray-600">{item.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location Breakdown */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Location Breakdown</h4>
                  <div className="space-y-3">
                    {reportData.locationBreakdown.map((item, index) => (
                      <div key={item.location} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-900">{item.location}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{item.count}</div>
                          <div className="text-xs text-gray-600">{formatCurrency(item.value)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Monthly Trends */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Monthly Trends</h4>
                  <div className="space-y-3">
                    {reportData.monthlyTrends.map((item, index) => (
                      <div key={item.month} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-900">{item.month}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{item.assets} assets</div>
                          <div className="text-xs text-gray-600">{formatCurrency(item.value)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Additional Metrics */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-900">{reportData.averageAge} years</div>
                  <div className="text-sm text-blue-700">Average Age</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-900">{reportData.utilizationRate}%</div>
                  <div className="text-sm text-green-700">Utilization Rate</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-900">{reportData.maintenanceAssets}</div>
                  <div className="text-sm text-purple-700">Under Maintenance</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
