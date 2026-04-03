'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Download, 
  Share, 
  Calendar, 
  FileText, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Building2,
  Clock,
  Eye,
  RefreshCw
} from 'lucide-react'

export default function ReportView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Mock report data based on ID
  const reportData = {
    1: {
      title: 'Employee Performance Report',
      module: 'HRMS',
      description: 'Comprehensive analysis of employee performance metrics',
      lastGenerated: '2024-01-15',
      size: '2.3 MB',
      type: 'PDF',
      status: 'ready',
      metrics: [
        { label: 'Total Employees', value: '156', change: '+12%', trend: 'up' },
        { label: 'Average Performance Score', value: '8.7/10', change: '+0.3', trend: 'up' },
        { label: 'High Performers', value: '45', change: '+8', trend: 'up' },
        { label: 'Training Hours Completed', value: '2,340', change: '+15%', trend: 'up' }
      ],
      charts: [
        { type: 'bar', title: 'Performance by Department', data: 'Performance data visualization' },
        { type: 'pie', title: 'Employee Distribution', data: 'Distribution across departments' },
        { type: 'line', title: 'Performance Trends', data: 'Monthly performance trends' }
      ]
    },
    2: {
      title: 'Financial Summary Q4',
      module: 'Finance',
      description: 'Quarterly financial performance and revenue analysis',
      lastGenerated: '2024-01-10',
      size: '1.8 MB',
      type: 'Excel',
      status: 'ready',
      metrics: [
        { label: 'Total Revenue', value: '$2.4M', change: '+18%', trend: 'up' },
        { label: 'Net Profit', value: '$480K', change: '+22%', trend: 'up' },
        { label: 'Operating Expenses', value: '$1.2M', change: '+5%', trend: 'up' },
        { label: 'Profit Margin', value: '20%', change: '+2%', trend: 'up' }
      ],
      charts: [
        { type: 'bar', title: 'Revenue by Month', data: 'Monthly revenue breakdown' },
        { type: 'pie', title: 'Expense Categories', data: 'Expense distribution' },
        { type: 'line', title: 'Profit Trends', data: 'Quarterly profit trends' }
      ]
    }
  }

  const report =
    reportData[id as unknown as keyof typeof reportData] || {
    title: 'Report Not Found',
    module: 'Unknown',
    description: 'The requested report could not be found',
    lastGenerated: 'N/A',
    size: 'N/A',
    type: 'N/A',
    status: 'error',
    metrics: [],
    charts: []
  }

  const handleDownload = () => {
    alert(`Downloading ${report.title}...`)
  }

  const handleShare = () => {
    alert(`Sharing ${report.title}...`)
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate refresh
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsRefreshing(false)
    alert('Report refreshed successfully!')
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">{report.title}</h1>
              <p className="text-gray-200">{report.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </Button>
            <Button
              variant="outline"
              onClick={handleShare}
              className="flex items-center space-x-2"
            >
              <Share className="h-4 w-4" />
              <span>Share</span>
            </Button>
            <Button
              onClick={handleDownload}
              className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </Button>
          </div>
        </div>

        {/* Report Info */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-200">Module</p>
                  <p className="font-semibold text-white">{report.module}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <Calendar className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-200">Last Generated</p>
                  <p className="font-semibold text-white">{report.lastGenerated}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <FileText className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-200">Size & Type</p>
                  <p className="font-semibold text-white">{report.size} • {report.type}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-200">Status</p>
                  <Badge 
                    variant={report.status === 'ready' ? 'default' : 'secondary'}
                    className={report.status === 'ready' ? 'bg-green-400/20 text-green-300 border-green-400/30' : ''}
                  >
                    {report.status}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        {report.metrics.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {report.metrics.map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-200">{metric.label}</p>
                      <p className="text-2xl font-bold text-white">{metric.value}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {metric.trend === 'up' ? (
                        <TrendingUp className="h-4 w-4 text-green-400" />
                      ) : (
                        <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />
                      )}
                      <span className={`text-sm font-medium ${
                        metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Charts Section */}
        {report.charts.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Data Visualizations</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {report.charts.map((chart, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      {chart.type === 'bar' && <BarChart3 className="h-5 w-5 text-blue-400" />}
                      {chart.type === 'pie' && <PieChart className="h-5 w-5 text-green-400" />}
                      {chart.type === 'line' && <TrendingUp className="h-5 w-5 text-purple-400" />}
                      <span>{chart.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                          {chart.type === 'bar' && <BarChart3 className="h-8 w-8 text-gray-200" />}
                          {chart.type === 'pie' && <PieChart className="h-8 w-8 text-gray-200" />}
                          {chart.type === 'line' && <TrendingUp className="h-8 w-8 text-gray-200" />}
                        </div>
                        <p className="text-sm text-gray-200">{chart.data}</p>
                        <p className="text-xs text-gray-200 mt-1">Interactive chart would be displayed here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Report Content Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>Report Preview</span>
            </CardTitle>
            <CardDescription>Preview of the report content and data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <FileText className="h-16 w-16 text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                {report.title}
              </h3>
              <p className="text-gray-200 mb-4">
                This is a preview of the report content. The actual report would contain detailed data, charts, and analysis.
              </p>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-200">
                <span>Module: {report.module}</span>
                <span>•</span>
                <span>Size: {report.size}</span>
                <span>•</span>
                <span>Type: {report.type}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
