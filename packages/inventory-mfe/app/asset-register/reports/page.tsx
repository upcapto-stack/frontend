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
              <h1 className="text-2xl font-bold">Asset Reports</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Asset reports content coming soon...</p>
        </div>
      </div>
    </div>
  )
}