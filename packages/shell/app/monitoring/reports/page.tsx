'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  FileText,
  Download,
  Calendar,
  Filter,
  Search,
  RefreshCw,
  Plus,
  Eye,
  Settings,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Database,
  Cpu,
  HardDrive,
  Activity,
  Zap,
  Shield,
  Bell,
  Home,
  Workflow,
  Crown,
  Heart,
  Gift,
  Star,
  Award,
  Package,
  ShoppingCart,
  DollarSign,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
  X,
  Check,
  Edit,
  Link} from 'lucide-react'

export default function MonitoringReports() {
  const router = useRouter()
  const [selectedReport, setSelectedReport] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  // Report Statistics
  const reportStats = [
    {
      name: 'Total Reports',
      value: '24',
      change: '+3 this week',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Generated Today',
      value: '8',
      change: '+2 from yesterday',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Scheduled Reports',
      value: '12',
      change: 'No change',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Export Success',
      value: '98%',
      change: '+1% this week',
      icon: Download,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Reports
  const recentReports = [
    {
      id: 1,
      name: 'System Performance Report',
      type: 'Performance',
      status: 'completed',
      generated: '2 hours ago',
      size: '2.4 MB',
      format: 'PDF'
    },
    {
      id: 2,
      name: 'Alert Summary Report',
      type: 'Alerts',
      status: 'completed',
      generated: '4 hours ago',
      size: '1.8 MB',
      format: 'Excel'
    },
    {
      id: 3,
      name: 'Database Health Report',
      type: 'Database',
      status: 'generating',
      generated: 'In progress',
      size: '-',
      format: 'PDF'
    },
    {
      id: 4,
      name: 'Infrastructure Overview',
      type: 'Infrastructure',
      status: 'completed',
      generated: '1 day ago',
      size: '3.2 MB',
      format: 'PDF'
    },
    {
      id: 5,
      name: 'Application Metrics',
      type: 'Applications',
      status: 'failed',
      generated: '2 days ago',
      size: '-',
      format: 'CSV'
    }
  ]

  // Report Templates
  const reportTemplates = [
    {
      id: 1,
      name: 'Daily System Report',
      description: 'Daily overview of system performance',
      category: 'Performance',
      schedule: 'Daily',
      lastRun: 'Today, 6:00 AM',
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Weekly Alert Summary',
      description: 'Weekly summary of all alerts and incidents',
      category: 'Alerts',
      schedule: 'Weekly',
      lastRun: 'Monday, 8:00 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      name: 'Monthly Infrastructure Report',
      description: 'Monthly infrastructure health and capacity report',
      category: 'Infrastructure',
      schedule: 'Monthly',
      lastRun: '1st of month, 9:00 AM',
      icon: Database,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      name: 'Application Performance Report',
      description: 'Application performance and response times',
      category: 'Applications',
      schedule: 'Daily',
      lastRun: 'Today, 7:00 AM',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'generating':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'scheduled':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'generating':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'scheduled':
        return <Calendar className="h-4 w-4 text-blue-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // View report
  const viewReport = (reportId: number) => {
    alert(`Viewing report ${reportId}...`)
  }

  // Download report
  const downloadReport = (reportId: number) => {
    alert(`Downloading report ${reportId}...`)
  }

  // Schedule report
  const scheduleReport = (templateId: number) => {
    alert(`Scheduling report template ${templateId}...`)
  }

  // Edit template
  const editTemplate = (templateId: number) => {
    alert(`Editing template ${templateId}...`)
  }

  // Delete template
  const deleteTemplate = (templateId: number) => {
    alert(`Deleting template ${templateId}...`)
  }

  // Generate custom report
  const generateCustomReport = () => {
    alert('Opening custom report generator...')
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Monitoring Reports</h1>
                    <p className="text-gray-600 dark:text-gray-300">Generate and manage monitoring reports</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  FileText,
  Download,
  Calendar,
  Filter,
  Search,
  RefreshCw,
  Plus,
  Eye,
  Settings,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Database,
  Cpu,
  HardDrive,
  Activity,
  Zap,
  Shield,
  Bell,
  Home,
  Workflow,
  Crown,
  Heart,
  Gift,
  Star,
  Award,
  Package,
  ShoppingCart,
  DollarSign,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
  X,
  Check,
  Edit,
  Link} from 'lucide-react'

export default function MonitoringReports() {
  const router = useRouter()
  const [selectedReport, setSelectedReport] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  // Report Statistics
  const reportStats = [
    {
      name: 'Total Reports',
      value: '24',
      change: '+3 this week',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Generated Today',
      value: '8',
      change: '+2 from yesterday',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Scheduled Reports',
      value: '12',
      change: 'No change',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Export Success',
      value: '98%',
      change: '+1% this week',
      icon: Download,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Recent Reports
  const recentReports = [
    {
      id: 1,
      name: 'System Performance Report',
      type: 'Performance',
      status: 'completed',
      generated: '2 hours ago',
      size: '2.4 MB',
      format: 'PDF'
    },
    {
      id: 2,
      name: 'Alert Summary Report',
      type: 'Alerts',
      status: 'completed',
      generated: '4 hours ago',
      size: '1.8 MB',
      format: 'Excel'
    },
    {
      id: 3,
      name: 'Database Health Report',
      type: 'Database',
      status: 'generating',
      generated: 'In progress',
      size: '-',
      format: 'PDF'
    },
    {
      id: 4,
      name: 'Infrastructure Overview',
      type: 'Infrastructure',
      status: 'completed',
      generated: '1 day ago',
      size: '3.2 MB',
      format: 'PDF'
    },
    {
      id: 5,
      name: 'Application Metrics',
      type: 'Applications',
      status: 'failed',
      generated: '2 days ago',
      size: '-',
      format: 'CSV'
    }
  ]

  // Report Templates
  const reportTemplates = [
    {
      id: 1,
      name: 'Daily System Report',
      description: 'Daily overview of system performance',
      category: 'Performance',
      schedule: 'Daily',
      lastRun: 'Today, 6:00 AM',
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Weekly Alert Summary',
      description: 'Weekly summary of all alerts and incidents',
      category: 'Alerts',
      schedule: 'Weekly',
      lastRun: 'Monday, 8:00 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      name: 'Monthly Infrastructure Report',
      description: 'Monthly infrastructure health and capacity report',
      category: 'Infrastructure',
      schedule: 'Monthly',
      lastRun: '1st of month, 9:00 AM',
      icon: Database,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      name: 'Application Performance Report',
      description: 'Application performance and response times',
      category: 'Applications',
      schedule: 'Daily',
      lastRun: 'Today, 7:00 AM',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'generating':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'scheduled':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'generating':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'scheduled':
        return <Calendar className="h-4 w-4 text-blue-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // View report
  const viewReport = (reportId: number) => {
    alert(`Viewing report ${reportId}...`)
  }

  // Download report
  const downloadReport = (reportId: number) => {
    alert(`Downloading report ${reportId}...`)
  }

  // Schedule report
  const scheduleReport = (templateId: number) => {
    alert(`Scheduling report template ${templateId}...`)
  }

  // Edit template
  const editTemplate = (templateId: number) => {
    alert(`Editing template ${templateId}...`)
  }

  // Delete template
  const deleteTemplate = (templateId: number) => {
    alert(`Deleting template ${templateId}...`)
  }

  // Generate custom report
  const generateCustomReport = () => {
    alert('Opening custom report generator...')
  }

  
  const handleRefreshCwclassNameh4w4spanRefreshspan = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> functionality
  };
return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Monitoring Reports</h1>
                    <p className="text-gray-600 dark:text-gray-300">Generate and manage monitoring reports</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanRefreshspan}>
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button onClick={generateCustomReport} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </div>

          {/* Report Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {reportStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Reports */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
                <CardDescription>Latest generated monitoring reports</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{report.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{report.type} • {report.generated}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getStatusColor(report.status)}>
                              {report.status.toUpperCase()}
                            </Badge>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {report.size} • {report.format}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => viewReport(report.id)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => downloadReport(report.id)}
                          className="text-green-600 hover:text-green-700"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Report Templates */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Report Templates</CardTitle>
                <CardDescription>Pre-configured report templates</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {reportTemplates.map((template) => {
                    const IconComponent = template.icon
                    return (
                      <div key={template.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${template.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${template.color}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{template.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{template.description}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                                {template.schedule}
                              </Badge>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Last run: {template.lastRun}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => scheduleReport(template.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Calendar className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editTemplate(template.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteTemplate(template.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

                <Button onClick={generateCustomReport} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </div>

          {/* Report Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {reportStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Reports */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
                <CardDescription>Latest generated monitoring reports</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{report.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{report.type} • {report.generated}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getStatusColor(report.status)}>
                              {report.status.toUpperCase()}
                            </Badge>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {report.size} • {report.format}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => viewReport(report.id)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => downloadReport(report.id)}
                          className="text-green-600 hover:text-green-700"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Report Templates */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Report Templates</CardTitle>
                <CardDescription>Pre-configured report templates</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {reportTemplates.map((template) => {
                    const IconComponent = template.icon
                    return (
                      <div key={template.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${template.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${template.color}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{template.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{template.description}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                                {template.schedule}
                              </Badge>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Last run: {template.lastRun}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => scheduleReport(template.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Calendar className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editTemplate(template.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteTemplate(template.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
