'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleSettingsclassNameh4w4mr2Settings = () => {
    console.log('<Settings className="h-4 w-4 mr-2" />
              Settings clicked');
    // TODO: Implement <Settings className="h-4 w-4 mr-2" />
              Settings functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Buttonvariant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10" onClick={handleSettingsclassNameh4w4mr2Settings}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewAll = () => {
    console.log('View All clicked');
    // TODO: Implement View All functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewAll}>
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewDetails}>
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewSchedule = () => {
    console.log('View Schedule clicked');
    // TODO: Implement View Schedule functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewSchedule}>
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewCustom = () => {
    console.log('View Custom clicked');
    // TODO: Implement View Custom functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewCustom}>
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleLineChartclassNameh5w5mr2Analytics = () => {
    console.log('<LineChart className="h-5 w-5 mr-2" />
                Analytics clicked');
    // TODO: Implement <LineChart className="h-5 w-5 mr-2" />
                Analytics functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Buttonvariant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12" onClick={handleLineChartclassNameh5w5mr2Analytics}>
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleFileTextclassNameh5w5mr2Templates = () => {
    console.log('<FileText className="h-5 w-5 mr-2" />
                Templates clicked');
    // TODO: Implement <FileText className="h-5 w-5 mr-2" />
                Templates functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Buttonvariant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12" onClick={handleFileTextclassNameh5w5mr2Templates}>
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleSettingsclassNameh5w5mr2Settings = () => {
    console.log('<Settings className="h-5 w-5 mr-2" />
                Settings clicked');
    // TODO: Implement <Settings className="h-5 w-5 mr-2" />
                Settings functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Buttonvariant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12" onClick={handleSettingsclassNameh5w5mr2Settings}>
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewTypes = () => {
    console.log('View Types clicked');
    // TODO: Implement View Types functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewTypes}>
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewFormats = () => {
    console.log('View Formats clicked');
    // TODO: Implement View Formats functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewFormats}>
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Download, 
  Share2, 
  Settings, 
  Plus,
  TrendingUp,
  Clock,
  Users,
  PieChart,
  LineChart,
  Filter,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'

export default function ManagementReportsDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  // Mock data for reports
  const reports = [
    {
      id: 1,
      name: 'P&L Statement',
      type: 'Financial',
      lastGenerated: '2 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 25,
      exports: 18
    },
    {
      id: 2,
      name: 'Budget vs Actual',
      type: 'Financial',
      lastGenerated: '4 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 18,
      exports: 15
    },
    {
      id: 3,
      name: 'Cash Flow Statement',
      type: 'Financial',
      lastGenerated: '6 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 15,
      exports: 12
    },
    {
      id: 4,
      name: 'Sales Performance',
      type: 'Operational',
      lastGenerated: '8 hours ago',
      status: 'active',
      format: 'Excel',
      scheduled: 'Weekly',
      views: 12,
      exports: 10
    },
    {
      id: 5,
      name: 'Inventory Analysis',
      type: 'Operational',
      lastGenerated: '12 hours ago',
      status: 'active',
      format: 'PDF',
      scheduled: 'Monthly',
      views: 8,
      exports: 6
    }
  ]

  const reportTypes = ['all', 'Financial', 'Operational', 'Analytical', 'Custom']
  
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateReport = () => {
    router.push('/financial/management-reports/builder')
  }

  const handleViewReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}`)
  }

  const handleEditReport = (reportId: number) => {
    router.push(`/financial/management-reports/${reportId}/edit`)
  }

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Are you sure you want to delete this report?')) {
      alert('Report deleted successfully!')
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📊 Management Reports</h1>
            <p className="text-gray-600 dark:text-gray-300">Comprehensive reporting and analytics dashboard</p>
          </div>
          <div className="flex space-x-3">
            <Button 
              onClick={handleCreateReport}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Reports Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">45</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Generated Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports generated</p>
              <Buttonvariant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={handleViewDetails}>
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Reports scheduled</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-gray-900 dark:text-white flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Custom Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Custom reports</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Custom
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                onClick={handleCreateReport}
                className="bg-blue-600 hover:bg-blue-700 text-white h-12"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Create Report
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <LineChart className="h-5 w-5 mr-2" />
                Analytics
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <FileText className="h-5 w-5 mr-2" />
                Templates
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 h-12"
              >
                <Settings className="h-5 w-5 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/20 border border-gray-300 dark:border-white/30 rounded-md text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-white/30 rounded-md bg-white dark:bg-white/20 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Your most recently generated and accessed reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold">{report.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {report.lastGenerated}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 dark:bg-green-400/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-400/30">
                          {report.status}
                        </Badge>
                        <span>{report.format}</span>
                        <span>{report.scheduled}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                      <div>{report.views} views</div>
                      <div>{report.exports} exports</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReport(report.id)}
                        className="border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.id)}
                        className="border-red-300 dark:border-red-400/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-400/10"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Report Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">8</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Different report types</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Types
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Export Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">4</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Export formats available</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Formats
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-white/20 shadow-sm dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Last Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">2 hours ago</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Most recent report</p>
              <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
