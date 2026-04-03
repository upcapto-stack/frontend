'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Target, Users, TrendingUp, Award, Clock, AlertTriangle, Eye, Edit, Download, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react'

export default function TrainingProgressPage() {
  const [progressStats, setProgressStats] = useState({
    totalAssignments: 1250,
    inProgress: 450,
    completed: 650,
    overdue: 150,
    averageProgress: 68.5,
    completionRate: 52.0,
    passRate: 85.2,
    averageScore: 78.5
  })
  const [progressRecords, setProgressRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    program: '',
    employee: '',
    status: ''
  })
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  // Fetch progress data from backend
  useEffect(() => {
    const fetchProgressData = async () => {
      try {
        setLoading(true)
        
        // Fetch progress statistics
        const statsResponse = await apiClient.get('/api/training/progress/stats')
        const statsResult = { success: true, data: statsResponse.data } as import('@/lib/api-utils').ApiResponse
        
        if (statsResult.success && statsResult.data) {
          setProgressStats(statsResult.data)
        }

        // Fetch progress records
        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: pagination.limit.toString()
        })
        
        if (filters.program) params.append('program', filters.program)
        if (filters.employee) params.append('employee', filters.employee)
        if (filters.status) params.append('status', filters.status)

        const recordsResponse = await apiClient.get('/api/training/progress', {
          params: Object.fromEntries(params)
        })
        const recordsResult = { success: true, data: recordsResponse.data } as import('@/lib/api-utils').ApiResponse
        
        if (recordsResult.success && recordsResult.data) {
          setProgressRecords(recordsResult.data)
          if (recordsResult.pagination && typeof recordsResult.pagination === 'object') {
            const p = recordsResult.pagination as {
              page?: number
              limit?: number
              totalRecords?: number
              totalPages?: number
              hasNext?: boolean
              hasPrev?: boolean
            }
            setPagination((prev) => ({
              page: p.page ?? prev.page,
              limit: p.limit ?? prev.limit,
              totalRecords: p.totalRecords ?? 0,
              totalPages: p.totalPages ?? 0,
              hasNext: p.hasNext ?? false,
              hasPrev: p.hasPrev ?? false
            }))
          }
        }
      } catch (error) {
        console.error('Error fetching progress data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProgressData()
  }, [pagination.page, filters])

  const programs = ['All Programs', 'Sales Excellence', 'Customer Service', 'Leadership Skills', 'Safety Training', 'Technical Skills']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']
  const statuses = ['All', 'In Progress', 'Completed', 'Overdue', 'Not Started']

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">In Progress</Badge>
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      case 'Not Started':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Not Started</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleExport = () => {
    alert('Exporting progress report...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Training
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Training Progress</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Track training progress and completion</p>
          </div>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Training Progress</CardTitle>
            <CardDescription>View training progress statistics</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center py-8">Loading...</p>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                Progress tracking functionality coming soon...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}