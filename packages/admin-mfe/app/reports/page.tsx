'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Building2,
  Clock,
  Filter,
  Search
} from 'lucide-react'

export default function AdminReports() {
  const router = useRouter()
  const [selectedModule, setSelectedModule] = useState('all')
  const [dateRange, setDateRange] = useState('30d')

  const modules = [
    { id: 'all', name: 'All Modules', icon: BarChart3, color: 'text-blue-400' },
    { id: 'hrms', name: 'HRMS', icon: Users, color: 'text-green-400' },
    { id: 'finance', name: 'Finance', icon: DollarSign, color: 'text-emerald-400' },
    { id: 'inventory', name: 'Inventory', icon: Package, color: 'text-purple-400' },
    { id: 'sales', name: 'Sales', icon: ShoppingCart, color: 'text-orange-400' },
    { id: 'crm', name: 'CRM', icon: Building2, color: 'text-teal-600' }
  ]

  const reports = [
    {
      id: 1,
      title: 'Employee Performance Report',
      module: 'HRMS',
      description: 'Comprehensive analysis of employee performance metrics',
      lastGenerated: '2024-01-15',
      size: '2.3 MB',
      type: 'PDF',
      status: 'ready'
    },
    {
      id: 2,
      title: 'Financial Summary Q4',
      module: 'Finance',
      description: 'Quarterly financial performance and revenue analysis',
      lastGenerated: '2024-01-10',
      size: '1.8 MB',
      type: 'Excel',
      status: 'ready'
    },
    {
      id: 3,
      title: 'Inventory Stock Report',
      module: 'Inventory',
      description: 'Current stock levels and inventory turnover analysis',
      lastGenerated: '2024-01-14',
      size: '3.1 MB',
      type: 'PDF',
      status: 'ready'
    },
    {
      id: 4,
      title: 'Sales Performance Dashboard',
      module: 'Sales',
      description: 'Sales metrics, trends, and performance indicators',
      lastGenerated: '2024-01-12',
      size: '4.2 MB',
      type: 'Excel',
      status: 'ready'
    },
    {
      id: 5,
      title: 'Customer Analytics Report',
      module: 'CRM',
      description: 'Customer behavior analysis and engagement metrics',
      lastGenerated: '2024-01-13',
      size: '2.7 MB',
      type: 'PDF',
      status: 'ready'
    },
    {
      id: 6,
      title: 'System Usage Report',
      module: 'All Modules',
      description: 'System usage statistics and user activity analysis',
      lastGenerated: '2024-01-11',
      size: '1.5 MB',
      type: 'PDF',
      status: 'generating'
    }
  ]

  const filteredReports = selectedModule === 'all' 
    ? reports 
    : reports.filter(report => report.module === modules.find(m => m.id === selectedModule)?.name)

  const handleViewReport = (reportId: number) => {
    router.push(`/reports/${reportId}`)
  }

  const handleDownloadReport = (reportId: number) => {
    // Simulate download
    alert(`Downloading report ${reportId}...`)
  }

  const handleGenerateReport = (moduleId: string) => {
    alert(`Generating new report for ${modules.find(m => m.id === moduleId)?.name}...`)
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <FileText className="h-8 w-8 mr-3 text-blue-600" />
                Reports Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-300">Generate and manage reports from all modules</p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button 
                onClick={() => handleGenerateReport(selectedModule)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>

        {/* Module Selection */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200 dark:border-gray-700 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-gray-900 dark:text-white">
              <Filter className="h-5 w-5" />
              <span>Select Module</span>
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">Choose a module to view its reports or generate new ones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {modules.map((module) => (
                <button
                  key={module.id}
                  onClick={() => setSelectedModule(module.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedModule === module.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-gray-800'
                  }`}
                >
                  <module.icon className={`h-6 w-6 mx-auto mb-2 ${module.color}`} />
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{module.name}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {selectedModule === 'all' ? 'All Reports' : `${modules.find(m => m.id === selectedModule)?.name} Reports`}
            </h2>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <Card key={report.id} className="hover:shadow-xl transition-all duration-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200 dark:border-gray-700 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <Badge variant="secondary" className="text-xs text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        {report.module}
                      </Badge>
                    </div>
                    <Badge 
                      variant={report.status === 'ready' ? 'default' : 'secondary'}
                      className={report.status === 'ready' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-300 dark:border-green-700' : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 border-yellow-300 dark:border-yellow-700'}
                    >
                      {report.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg text-gray-900 dark:text-white">{report.title}</CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">{report.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Last generated: {new Date(report.lastGenerated).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4" />
                      <span>Size: {report.size} • {report.type}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="flex items-center space-x-1 text-white border-white/30 hover:bg-white/20"
                        disabled={report.status === 'generating'}
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadReport(report.id)}
                        className="flex items-center space-x-1 text-white border-white/30 hover:bg-white/20"
                        disabled={report.status === 'generating'}
                      >
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </Button>
                    </div>
                    {report.status === 'generating' && (
                      <div className="flex items-center space-x-2 text-blue-400">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        <span className="text-sm">Generating...</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredReports.length === 0 && (
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-12 text-center">
              <FileText className="h-12 w-12 text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No reports found</h3>
              <p className="text-gray-200 mb-4">
                {selectedModule === 'all' 
                  ? 'No reports have been generated yet'
                  : `No reports found for ${modules.find(m => m.id === selectedModule)?.name}`
                }
              </p>
              <Button 
                onClick={() => handleGenerateReport(selectedModule)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <FileText className="h-4 w-4 mr-2" />
                Generate First Report
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{reports.length}</p>
                  <p className="text-sm text-gray-200">Total Reports</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">5</p>
                  <p className="text-sm text-gray-200">Ready Reports</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">1</p>
                  <p className="text-sm text-gray-200">Generating</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">6</p>
                  <p className="text-sm text-gray-200">Modules</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </AdminLayout>
  )
}