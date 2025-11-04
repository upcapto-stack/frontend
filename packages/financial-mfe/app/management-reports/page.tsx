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
        </div>
        
        {/* Reports Content */}
        <Card>
          <CardHeader>
            <CardTitle>Management Reports</CardTitle>
            <CardDescription>View and generate management reports</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Management reports functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}