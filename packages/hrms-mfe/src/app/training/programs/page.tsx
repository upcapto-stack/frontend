'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { fetchTrainingPrograms as fetchTrainingProgramsFromApi } from '@/core/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Filter, Download, Mail, CheckSquare, XSquare, Edit, Eye, Trash2, UserCheck, UserX, Clock, AlertTriangle, ChevronLeft, ChevronRight, BookOpen, Users, Award, Target, UserPlus } from 'lucide-react'

export default function TrainingProgramsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedInstructor, setSelectedInstructor] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [trainingPrograms, setTrainingPrograms] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  // Fetch training programs from backend
  useEffect(() => {
    const fetchTrainingPrograms = async () => {
      try {
        setLoading(true)
        
        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: pagination.limit.toString()
        })
        
        if (searchTerm) params.append('search', searchTerm)
        if (selectedCategory && selectedCategory !== 'All Categories') params.append('category', selectedCategory)
        if (selectedStatus && selectedStatus !== 'All Status') params.append('status', selectedStatus)
        if (selectedDuration && selectedDuration !== 'All Duration') params.append('duration', selectedDuration)
        if (selectedDepartment && selectedDepartment !== 'All Departments') params.append('department', selectedDepartment)
        if (selectedInstructor && selectedInstructor !== 'All Instructors') params.append('instructor', selectedInstructor)
        if (selectedDate) params.append('date', selectedDate)

        const result = (await fetchTrainingProgramsFromApi(
          Object.fromEntries(params) as Record<string, string>
        )) as Record<string, unknown> | unknown[] | null

        if (result) {
          const programsData = Array.isArray(result) ? result : ((result as Record<string, unknown>).data as unknown[]) || []
          setTrainingPrograms(programsData as never[])
          const pag = !Array.isArray(result) ? (result as Record<string, unknown>).pagination : undefined
          setPagination((pag as typeof pagination) || pagination)
        } else {
          }
      } catch (error) {
        console.error('Error fetching training programs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrainingPrograms()
  }, [pagination.page, searchTerm, selectedCategory, selectedStatus, selectedDuration, selectedDepartment, selectedInstructor, selectedDate])

  const categories = ['All Categories', 'Sales', 'Service', 'Leadership', 'Technical', 'Safety', 'Soft Skills', 'Management', 'Marketing']
  const statuses = ['All Status', 'Active', 'Completed', 'Pending', 'Draft', 'Archived']
  const durations = ['All Duration', '1-2 hours', '3-4 hours', '5-8 hours', '9-16 hours', '17+ hours']
  const departments = ['All Departments', 'Sales', 'HR', 'IT', 'Finance', 'Marketing', 'Operations']
  const instructors = ['All Instructors', 'John Smith', 'Jane Doe', 'Mike Johnson', 'Sarah Wilson', 'David Brown']

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(trainingPrograms.map((program: any) => program.id))
      setSelectAll(true)
    }
  }

  const handleBulkAssign = () => {
    if (selectedRecords.length === 0) {
      alert('Please select programs first')
      return
    }
    alert(`Bulk assigning ${selectedRecords.length} programs to employees`)
  }

  const handleBulkActivate = () => {
    if (selectedRecords.length === 0) {
      alert('Please select programs first')
      return
    }
    alert(`Bulk activating ${selectedRecords.length} programs`)
  }

  const handleBulkDeactivate = () => {
    if (selectedRecords.length === 0) {
      alert('Please select programs first')
      return
    }
    alert(`Bulk deactivating ${selectedRecords.length} programs`)
  }

  const handleBulkExport = () => {
    alert('Exporting selected programs...')
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Draft':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Draft</Badge>
      case 'Archived':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Archived</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Training Programs</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage and view training programs</p>
          </div>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Training Programs</CardTitle>
            <CardDescription>View and manage training programs</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center py-8">Loading...</p>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                {trainingPrograms.length > 0 
                  ? `Showing ${trainingPrograms.length} programs`
                  : 'No programs found'}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}