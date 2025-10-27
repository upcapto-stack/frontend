'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BookOpen, Users, CheckCircle, Clock, AlertTriangle, UserCheck, UserX, Plus, Edit, Settings, BarChart3, Search, Filter, Download, Mail, Bell, MapPin, Calendar, Eye, Edit as EditIcon, Trash2, UserPlus, CheckSquare, Square, ArrowRight, ChevronRight, GraduationCap, Award, Target, TrendingUp } from 'lucide-react'

export default function TrainingDashboardPage() {
  const [trainingStats, setTrainingStats] = useState({
    totalPrograms: 25,
    activePrograms: 15,
    completedPrograms: 8,
    pendingPrograms: 2,
    totalParticipants: 1250,
    inProgress: 450,
    completed: 650,
    overdue: 150,
    averageProgress: 68.5,
    completionRate: 52.0,
    passRate: 85.2,
    averageScore: 78.5
  })
  const [loading, setLoading] = useState(true)
  const [recentPrograms, setRecentPrograms] = useState([])

  // Fetch training data from backend
  useEffect(() => {
    const fetchTrainingData = async () => {
      try {
        setLoading(true)
        
        // Fetch training statistics
        const statsResult = await safeFetch('/api/training/stats')
        
        if (statsResult.success) {
          setTrainingStats(statsResult.data)
        } else {
          console.log('Training stats API not available, using mock data:', statsResult.error || statsResult.message)
        }

        // Fetch recent programs
        const programsResult = await safeFetch('/api/training?page=1&limit=5')
        
        if (programsResult.success) {
          setRecentPrograms(programsResult.data)
        } else {
          console.log('Training programs API not available, using mock data:', programsResult.error || programsResult.message)
        }
      } catch (error) {
        console.error('Error fetching training data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrainingData()
  }, [])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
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
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to HR Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">🎓 Training Management Center</span>
                <span className="sm:hidden">🎓 Training</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/training/create">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Create Program</span>
                  <span className="sm:hidden">Create</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Complete training management and employee development system
          </p>
        </div>

        {/* Training Statistics */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📊 Training Statistics
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Complete training metrics and performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{trainingStats.totalPrograms}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Total Programs</p>
                  <Link href="/training/programs">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      View All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{trainingStats.activePrograms}</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Active Programs</p>
                  <Link href="/training/programs?status=active">
                    <Button variant="outline" size="sm" className="mt-2 text-green-600 hover:text-green-700 border-green-300 hover:border-green-400">
                      View Active
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{trainingStats.completedPrograms}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Completed Programs</p>
                  <Link href="/training/programs?status=completed">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      View Completed
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{trainingStats.pendingPrograms}</h3>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending Programs</p>
                  <Link href="/training/programs?status=pending">
                    <Button variant="outline" size="sm" className="mt-2 text-yellow-600 hover:text-yellow-700 border-yellow-300 hover:border-yellow-400">
                      View Pending
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{trainingStats.totalParticipants.toLocaleString()}</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Total Participants</p>
                  <Link href="/training/participants">
                    <Button variant="outline" size="sm" className="mt-2 text-purple-600 hover:text-purple-700 border-purple-300 hover:border-purple-400">
                      View All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{trainingStats.inProgress}</h3>
                  <p className="text-sm text-orange-700 dark:text-orange-300">In Progress (36.0%)</p>
                  <Link href="/training/progress?status=in-progress">
                    <Button variant="outline" size="sm" className="mt-2 text-orange-600 hover:text-orange-700 border-orange-300 hover:border-orange-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                <CardContent className="p-4 text-center">
                  <UserCheck className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{trainingStats.completed}</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Completed (52.0%)</p>
                  <Link href="/training/progress?status=completed">
                    <Button variant="outline" size="sm" className="mt-2 text-green-600 hover:text-green-700 border-green-300 hover:border-green-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{trainingStats.overdue}</h3>
                  <p className="text-sm text-red-700 dark:text-red-300">Overdue (12.0%)</p>
                  <Link href="/training/progress?status=overdue">
                    <Button variant="outline" size="sm" className="mt-2 text-red-600 hover:text-red-700 border-red-300 hover:border-red-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Quick access to common training operations
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Link href="/training/create">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Create Program
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Create new training program
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/training/assign">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <UserPlus className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Assign Training
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Assign training to employees
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/training/progress">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Target className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Track Progress
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Monitor training progress
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/training/reports">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Reports
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Generate training reports
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/training/programs">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Edit className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Manage Programs
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Manage training programs
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/training/settings">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Settings className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Settings
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Training settings
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Card 
                className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => alert('Mobile training app coming soon!')}
              >
                <CardContent className="p-4 text-center">
                  <Bell className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    Mobile App
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Mobile training access
                  </p>
                </CardContent>
              </Card>

              <Link href="/training/search">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Search className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Search
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Search training records
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Training Activities */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📋 Recent Training Activities
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Latest training programs and progress updates
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Program</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Participants</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Progress</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Due Date</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: '1', program: 'Sales Excellence', participants: 25, status: 'Active', progress: '75%', dueDate: '2024-02-15' },
                    { id: '2', program: 'Customer Service', participants: 30, status: 'Active', progress: '60%', dueDate: '2024-02-20' },
                    { id: '3', program: 'Leadership Skills', participants: 15, status: 'Completed', progress: '100%', dueDate: '2024-01-30' },
                    { id: '4', program: 'Safety Training', participants: 50, status: 'Active', progress: '40%', dueDate: '2024-03-01' },
                    { id: '5', program: 'Technical Skills', participants: 20, status: 'Active', progress: '80%', dueDate: '2024-02-25' }
                  ].map((program) => (
                    <tr key={program.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{program.program}</span>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{program.participants}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        {getStatusBadge(program.status)}
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: program.progress }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{program.progress}</span>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{program.dueDate}</span>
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
                              <EditIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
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
                { id: '1', program: 'Sales Excellence', participants: 25, status: 'Active', progress: '75%', dueDate: '2024-02-15' },
                { id: '2', program: 'Customer Service', participants: 30, status: 'Active', progress: '60%', dueDate: '2024-02-20' },
                { id: '3', program: 'Leadership Skills', participants: 15, status: 'Completed', progress: '100%', dueDate: '2024-01-30' },
                { id: '4', program: 'Safety Training', participants: 50, status: 'Active', progress: '40%', dueDate: '2024-03-01' },
                { id: '5', program: 'Technical Skills', participants: 20, status: 'Active', progress: '80%', dueDate: '2024-02-25' }
              ].map((program) => (
                <Card key={program.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{program.program}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{program.participants} participants</p>
                      </div>
                      {getStatusBadge(program.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Progress:</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: program.progress }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{program.progress}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Due Date:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{program.dueDate}</p>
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
                            <EditIcon className="h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-4 text-center">
              <Link href="/training/programs">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  View All Programs
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}