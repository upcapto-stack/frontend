'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  FileText, 
  Download, 
  Mail, 
  Printer, 
  Share,
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  AlertTriangle,
  BarChart3,
  PieChart,
  Calendar,
  Filter
} from 'lucide-react'

export default function AssetRegisterReportsPage() {
  const [selectedReport, setSelectedReport] = useState('assignment')
  const [reportPeriod, setReportPeriod] = useState('last30days')
  const [reportFormat, setReportFormat] = useState('pdf')
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeDetails, setIncludeDetails] = useState(true)
  const [includeSummary, setIncludeSummary] = useState(true)

  const [reportData, setReportData] = useState({
    totalAssignments: 89,
    acknowledged: 67,
    returned: 45,
    overdue: 12,
    assignmentRate: 78,
    returnRate: 67,
    overdueRate: 13
  })

  const quickReports = [
    {
      id: 'assignment',
      title: 'Assignment Summary',
      description: 'Overview of asset assignments',
      icon: <FileText className="w-6 h-6" />,
      color: 'blue'
    },
    {
      id: 'employee',
      title: 'Employee Assets',
      description: 'Assets by employee',
      icon: <Users className="w-6 h-6" />,
      color: 'green'
    },
    {
      id: 'utilization',
      title: 'Utilization Report',
      description: 'Asset utilization trends',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'purple'
    },
    {
      id: 'overdue',
      title: 'Overdue Report',
      description: 'Overdue assets analysis',
      icon: <AlertTriangle className="w-6 h-6" />,
      color: 'red'
    },
    {
      id: 'value',
      title: 'Value Report',
      description: 'Asset value analysis',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'orange'
    },
    {
      id: 'location',
      title: 'Location Report',
      description: 'Assets by location',
      icon: <Package className="w-6 h-6" />,
      color: 'indigo'
    },
    {
      id: 'timeline',
      title: 'Timeline Report',
      description: 'Assignment timeline',
      icon: <Calendar className="w-6 h-6" />,
      color: 'pink'
    },
    {
      id: 'maintenance',
      title: 'Maintenance Report',
      description: 'Asset maintenance status',
      icon: <Clock className="w-6 h-6" />,
      color: 'teal'
    }
  ]

  const handleGenerateReport = () => {
    console.log('Generating report:', {
      report: selectedReport,
      period: reportPeriod,
      format: reportFormat,
      options: {
        charts: includeCharts,
        details: includeDetails,
        summary: includeSummary
      }
    })
  }

  const handleDownloadReport = () => {
    console.log('Downloading report')
  }

  const handleEmailReport = () => {
    console.log('Emailing report')
  }

  const handlePrintReport = () => {
    console.log('Printing report')
  }

  const handleShareReport = () => {
    console.log('Sharing report')
  }

  const getReportColor = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      red: 'bg-red-100 text-red-800 border-red-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      indigo: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      pink: 'bg-pink-100 text-pink-800 border-pink-200',
      teal: 'bg-teal-100 text-teal-800 border-teal-200'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  FileText, 
  Download, 
  Mail, 
  Printer, 
  Share,
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  AlertTriangle,
  BarChart3,
  PieChart,
  Calendar,
  Filter
} from 'lucide-react'

export default function AssetRegisterReportsPage() {
  const [selectedReport, setSelectedReport] = useState('assignment')
  const [reportPeriod, setReportPeriod] = useState('last30days')
  const [reportFormat, setReportFormat] = useState('pdf')
  const [includeCharts, setIncludeCharts] = useState(true)
  const [includeDetails, setIncludeDetails] = useState(true)
  const [includeSummary, setIncludeSummary] = useState(true)

  const [reportData, setReportData] = useState({
    totalAssignments: 89,
    acknowledged: 67,
    returned: 45,
    overdue: 12,
    assignmentRate: 78,
    returnRate: 67,
    overdueRate: 13
  })

  const quickReports = [
    {
      id: 'assignment',
      title: 'Assignment Summary',
      description: 'Overview of asset assignments',
      icon: <FileText className="w-6 h-6" />,
      color: 'blue'
    },
    {
      id: 'employee',
      title: 'Employee Assets',
      description: 'Assets by employee',
      icon: <Users className="w-6 h-6" />,
      color: 'green'
    },
    {
      id: 'utilization',
      title: 'Utilization Report',
      description: 'Asset utilization trends',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'purple'
    },
    {
      id: 'overdue',
      title: 'Overdue Report',
      description: 'Overdue assets analysis',
      icon: <AlertTriangle className="w-6 h-6" />,
      color: 'red'
    },
    {
      id: 'value',
      title: 'Value Report',
      description: 'Asset value analysis',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'orange'
    },
    {
      id: 'location',
      title: 'Location Report',
      description: 'Assets by location',
      icon: <Package className="w-6 h-6" />,
      color: 'indigo'
    },
    {
      id: 'timeline',
      title: 'Timeline Report',
      description: 'Assignment timeline',
      icon: <Calendar className="w-6 h-6" />,
      color: 'pink'
    },
    {
      id: 'maintenance',
      title: 'Maintenance Report',
      description: 'Asset maintenance status',
      icon: <Clock className="w-6 h-6" />,
      color: 'teal'
    }
  ]

  const handleGenerateReport = () => {
    console.log('Generating report:', {
      report: selectedReport,
      period: reportPeriod,
      format: reportFormat,
      options: {
        charts: includeCharts,
        details: includeDetails,
        summary: includeSummary
      }
    })
  }

  const handleDownloadReport = () => {
    console.log('Downloading report')
  }

  const handleEmailReport = () => {
    console.log('Emailing report')
  }

  const handlePrintReport = () => {
    console.log('Printing report')
  }

  const handleShareReport = () => {
    console.log('Sharing report')
  }

  const getReportColor = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      red: 'bg-red-100 text-red-800 border-red-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      indigo: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      pink: 'bg-pink-100 text-pink-800 border-pink-200',
      teal: 'bg-teal-100 text-teal-800 border-teal-200'
    }
    return colors[color] || colors.blue
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-purple-600">ASSET REGISTER REPORTS</span>
                  <div className="w-2 h-2 bg-purple-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Report Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Report Selection
              </CardTitle>
              <CardDescription>Generate comprehensive reports for asset management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                  <select 
                    value={selectedReport}
                    onChange={(e) => setSelectedReport(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="assignment">Asset Assignment Report</option>
                    <option value="employee">Employee Assets Report</option>
                    <option value="utilization">Utilization Report</option>
                    <option value="overdue">Overdue Assets Report</option>
                    <option value="value">Asset Value Report</option>
                    <option value="location">Location Report</option>
                    <option value="timeline">Timeline Report</option>
                    <option value="maintenance">Maintenance Report</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Period</label>
                  <select 
                    value={reportPeriod}
                    onChange={(e) => setReportPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="last7days">Last 7 Days</option>
                    <option value="last30days">Last 30 Days</option>
                    <option value="last90days">Last 90 Days</option>
                    <option value="last6months">Last 6 Months</option>
                    <option value="lastyear">Last Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                  <select 
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="csv">CSV</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Include Options</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                    />
                    <span className="text-sm text-gray-700">Charts</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeDetails}
                      onChange={(e) => setIncludeDetails(e.target.checked)}
                    />
                    <span className="text-sm text-gray-700">Details</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeSummary}
                      onChange={(e) => setIncludeSummary(e.target.checked)}
                    />
                    <span className="text-sm text-gray-700">Summary</span>
                  </label>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end">
                <Button 
                  onClick={handleGenerateReport}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Reports */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle>Quick Reports</CardTitle>
              <CardDescription>Access commonly used reports with one click</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickReports.map((report) => (
                  <Button
                    key={report.id}
                    variant="outline"
                    className={`h-20 flex flex-col items-center justify-center border-2 hover:shadow-md transition-all ${
                      selectedReport === report.id ? 'border-purple-500 bg-purple-50' : ''
                    }`}
                    onClick={() => setSelectedReport(report.id)}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${getReportColor(report.color)}`}>
                      {report.icon}
                    </div>
                    <div className="text-sm font-medium text-gray-900">{report.title}</div>
                    <div className="text-xs text-gray-500 text-center">{report.description}</div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Preview */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle>Report Preview</CardTitle>
              <CardDescription>Preview of the selected report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Header */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-900">Asset Assignment Report - January 2024</h3>
                  <div className="text-sm text-gray-600 mt-1">
                    Generated on: {new Date().toLocaleDateString()} | Period: Last 30 Days | Format: PDF
                  </div>
                </div>

                {/* Report Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{reportData.totalAssignments}</div>
                    <div className="text-sm text-blue-800">Total Assignments</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{reportData.acknowledged}</div>
                    <div className="text-sm text-green-800">Acknowledged</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">{reportData.returned}</div>
                    <div className="text-sm text-gray-800">Returned</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{reportData.overdue}</div>
                    <div className="text-sm text-red-800">Overdue</div>
                  </div>
                </div>

                {/* Report Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-purple-600">{reportData.assignmentRate}%</div>
                    <div className="text-sm text-purple-800">Assignment Rate</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-green-600">{reportData.returnRate}%</div>
                    <div className="text-sm text-green-800">Return Rate</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-red-600">{reportData.overdueRate}%</div>
                    <div className="text-sm text-red-800">Overdue Rate</div>
                  </div>
                </div>

                {/* Chart Placeholder */}
                {includeCharts && (
                  <div className="bg-gray-50 p-8 rounded-lg">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Assignment trends chart will be displayed here</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4">
                  <Button 
                    variant="outline" 
                    onClick={handleDownloadReport}
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleEmailReport}
                    className="flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Email Report
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handlePrintReport}
                    className="flex items-center gap-2"
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleShareReport}
                    className="flex items-center gap-2"
                  >
                    <Share className="w-4 h-4" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-purple-600">ASSET REGISTER REPORTS</span>
                  <div className="w-2 h-2 bg-purple-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Report Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Report Selection
              </CardTitle>
              <CardDescription>Generate comprehensive reports for asset management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                  <select 
                    value={selectedReport}
                    onChange={(e) => setSelectedReport(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="assignment">Asset Assignment Report</option>
                    <option value="employee">Employee Assets Report</option>
                    <option value="utilization">Utilization Report</option>
                    <option value="overdue">Overdue Assets Report</option>
                    <option value="value">Asset Value Report</option>
                    <option value="location">Location Report</option>
                    <option value="timeline">Timeline Report</option>
                    <option value="maintenance">Maintenance Report</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Period</label>
                  <select 
                    value={reportPeriod}
                    onChange={(e) => setReportPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="last7days">Last 7 Days</option>
                    <option value="last30days">Last 30 Days</option>
                    <option value="last90days">Last 90 Days</option>
                    <option value="last6months">Last 6 Months</option>
                    <option value="lastyear">Last Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                  <select 
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="csv">CSV</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Include Options</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                    />
                    <span className="text-sm text-gray-700">Charts</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeDetails}
                      onChange={(e) => setIncludeDetails(e.target.checked)}
                    />
                    <span className="text-sm text-gray-700">Details</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeSummary}
                      onChange={(e) => setIncludeSummary(e.target.checked)}
                    />
                    <span className="text-sm text-gray-700">Summary</span>
                  </label>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end">
                <Button 
                  onClick={handleGenerateReport}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Reports */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle>Quick Reports</CardTitle>
              <CardDescription>Access commonly used reports with one click</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickReports.map((report) => (
                  <Button
                    key={report.id}
                    variant="outline"
                    className={`h-20 flex flex-col items-center justify-center border-2 hover:shadow-md transition-all ${
                      selectedReport === report.id ? 'border-purple-500 bg-purple-50' : ''
                    }`}
                    onClick={() => setSelectedReport(report.id)}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${getReportColor(report.color)}`}>
                      {report.icon}
                    </div>
                    <div className="text-sm font-medium text-gray-900">{report.title}</div>
                    <div className="text-xs text-gray-500 text-center">{report.description}</div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Preview */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle>Report Preview</CardTitle>
              <CardDescription>Preview of the selected report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Header */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-900">Asset Assignment Report - January 2024</h3>
                  <div className="text-sm text-gray-600 mt-1">
                    Generated on: {new Date().toLocaleDateString()} | Period: Last 30 Days | Format: PDF
                  </div>
                </div>

                {/* Report Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{reportData.totalAssignments}</div>
                    <div className="text-sm text-blue-800">Total Assignments</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{reportData.acknowledged}</div>
                    <div className="text-sm text-green-800">Acknowledged</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">{reportData.returned}</div>
                    <div className="text-sm text-gray-800">Returned</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{reportData.overdue}</div>
                    <div className="text-sm text-red-800">Overdue</div>
                  </div>
                </div>

                {/* Report Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-purple-600">{reportData.assignmentRate}%</div>
                    <div className="text-sm text-purple-800">Assignment Rate</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-green-600">{reportData.returnRate}%</div>
                    <div className="text-sm text-green-800">Return Rate</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-red-600">{reportData.overdueRate}%</div>
                    <div className="text-sm text-red-800">Overdue Rate</div>
                  </div>
                </div>

                {/* Chart Placeholder */}
                {includeCharts && (
                  <div className="bg-gray-50 p-8 rounded-lg">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Assignment trends chart will be displayed here</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4">
                  <Button 
                    variant="outline" 
                    onClick={handleDownloadReport}
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleEmailReport}
                    className="flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Email Report
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handlePrintReport}
                    className="flex items-center gap-2"
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleShareReport}
                    className="flex items-center gap-2"
                  >
                    <Share className="w-4 h-4" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
