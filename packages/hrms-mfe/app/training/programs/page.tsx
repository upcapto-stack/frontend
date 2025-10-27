'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Filter, Download, Mail, CheckSquare, XSquare, Edit, Eye, Trash2, UserCheck, UserX, Clock, AlertTriangle, ChevronLeft, ChevronRight, BookOpen, Users, Award, Target } from 'lucide-react'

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

        const result = await safeFetch(`/api/training/programs?${params}`)
        
        if (result.success) {
          setTrainingPrograms(result.data)
          setPagination(result.pagination || pagination)
        } else {
          console.log('Training programs API not available, using mock data:', result.error || result.message)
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
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📚 Training Programs Management</span>
                <span className="sm:hidden">📚 Programs</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/training/create">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <BookOpen className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Create Program</span>
                  <span className="sm:hidden">Create</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Manage and organize all training programs
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Search & Filters */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔍 Search & Filters
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Filter training programs by various criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Enter program name, description, or instructor..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Duration</Label>
                    <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Duration" />
                      </SelectTrigger>
                      <SelectContent>
                        {durations.map((duration) => (
                          <SelectItem key={duration} value={duration}>
                            {duration}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Departments" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((department) => (
                          <SelectItem key={department} value={department}>
                            {department}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Instructor</Label>
                    <Select value={selectedInstructor} onValueChange={setSelectedInstructor}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Instructors" />
                      </SelectTrigger>
                      <SelectContent>
                        {instructors.map((instructor) => (
                          <SelectItem key={instructor} value={instructor}>
                            {instructor}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</Label>
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                    <Filter className="w-4 h-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Training Programs Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📚 Training Programs
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                {trainingPrograms.length} training programs found
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Bulk Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                    className="w-4 h-4"
                  />
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select All</Label>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button 
                    onClick={handleBulkAssign}
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <UserPlus className="h-4 w-4 mr-1" />
                    Bulk Assign
                  </Button>
                  <Button 
                    onClick={handleBulkActivate}
                    className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <CheckSquare className="h-4 w-4 mr-1" />
                    Bulk Activate
                  </Button>
                  <Button 
                    onClick={handleBulkDeactivate}
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <XSquare className="h-4 w-4 mr-1" />
                    Bulk Deactivate
                  </Button>
                  <Button 
                    onClick={handleBulkExport}
                    variant="outline"
                    className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Export All
                  </Button>
                </div>
              </div>

              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">
                        <Checkbox
                          checked={selectAll}
                          onCheckedChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Program ID</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Category</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Duration</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Participants</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 'TR-001', name: 'Sales Excellence', category: 'Sales', duration: '8 hours', participants: 25, status: 'Active' },
                      { id: 'TR-002', name: 'Customer Service', category: 'Service', duration: '6 hours', participants: 30, status: 'Active' },
                      { id: 'TR-003', name: 'Leadership Skills', category: 'Leadership', duration: '12 hours', participants: 15, status: 'Completed' },
                      { id: 'TR-004', name: 'Safety Training', category: 'Safety', duration: '4 hours', participants: 50, status: 'Active' },
                      { id: 'TR-005', name: 'Technical Skills', category: 'Technical', duration: '10 hours', participants: 20, status: 'Active' },
                      { id: 'TR-006', name: 'Communication Skills', category: 'Soft Skills', duration: '6 hours', participants: 35, status: 'Pending' },
                      { id: 'TR-007', name: 'Project Management', category: 'Management', duration: '16 hours', participants: 12, status: 'Active' },
                      { id: 'TR-008', name: 'Digital Marketing', category: 'Marketing', duration: '8 hours', participants: 18, status: 'Active' }
                    ].map((program) => (
                      <tr key={program.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Checkbox
                            checked={selectedRecords.includes(program.id)}
                            onCheckedChange={() => handleSelectRecord(program.id)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{program.id}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{program.name}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{program.category}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{program.duration}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{program.participants}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          {getStatusBadge(program.status)}
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Link href={`/training/programs/${program.id}`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </Link>
                            <Link href={`/training/programs/${program.id}/edit`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </Link>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {[
                  { id: 'TR-001', name: 'Sales Excellence', category: 'Sales', duration: '8 hours', participants: 25, status: 'Active' },
                  { id: 'TR-002', name: 'Customer Service', category: 'Service', duration: '6 hours', participants: 30, status: 'Active' },
                  { id: 'TR-003', name: 'Leadership Skills', category: 'Leadership', duration: '12 hours', participants: 15, status: 'Completed' },
                  { id: 'TR-004', name: 'Safety Training', category: 'Safety', duration: '4 hours', participants: 50, status: 'Active' },
                  { id: 'TR-005', name: 'Technical Skills', category: 'Technical', duration: '10 hours', participants: 20, status: 'Active' }
                ].map((program) => (
                  <Card key={program.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            checked={selectedRecords.includes(program.id)}
                            onCheckedChange={() => handleSelectRecord(program.id)}
                            className="w-4 h-4"
                          />
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{program.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{program.id}</p>
                          </div>
                        </div>
                        {getStatusBadge(program.status)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Category:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{program.category}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Duration:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{program.duration}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Participants:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{program.participants}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Link href={`/training/programs/${program.id}`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Link href={`/training/programs/${program.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Edit className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Showing 1-8 of 25 programs
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((page) => (
                  <Button
                    key={page}
                    variant={page === 1 ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
