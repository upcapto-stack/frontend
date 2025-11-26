'use client'

export const dynamic = 'force-dynamic'

import { use, useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatusBadge, SLAIndicator, SLAChip } from '@etelios/shared/components/jts'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task, SLAStatus } from '@/lib/types/task.types'
import { handleBackToShell } from '@/lib/back-navigation'
import { 
  ArrowLeft,
  Clock,
  User,
  Calendar,
  Target,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Play,
  Pause,
  CheckCircle,
  FileText,
  Building2,
  Loader2
} from 'lucide-react'

// Helper function to get user role
function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.role || null
    }
  } catch (e) {
    console.warn('Error getting user role:', e)
  }
  return null
}

function TaskDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [task, setTask] = useState<Task | null>(null)
  const [slaStatus, setSlaStatus] = useState<SLAStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerDuration, setTimerDuration] = useState('0:00:00')

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    setUserRole(role)
  }, [])

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true)
        const [taskData, slaData] = await Promise.all([
          jtsClient.getTask(id),
          jtsClient.getSLAStatus(id).catch(() => null)
        ])
        setTask(taskData)
        setSlaStatus(slaData)
      } catch (error) {
        console.error('Error fetching task:', error)
        // Don't use mock data - show error instead
        setTask(null)
      } finally {
        setLoading(false)
      }
    }

    fetchTask()
  }, [id])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      case 'HIGH': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'LOW': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'ASSIGNED': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'PENDING_APPROVAL': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getSLAColor = (status: string) => {
    switch (status) {
      case 'BREACHED': return 'text-red-600 dark:text-red-400'
      case 'WARNING': return 'text-orange-600 dark:text-orange-400'
      case 'ON_TRACK': return 'text-green-600 dark:text-green-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const formatTimeRemaining = (minutes: number) => {
    if (minutes < 0) {
      const absMinutes = Math.abs(minutes)
      const hours = Math.floor(absMinutes / 60)
      const mins = absMinutes % 60
      return `Overdue by ${hours}h ${mins}m`
    }
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  if (loading || !task) {
    // Employee View Loading
    if (isEmployee) {
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
            <div className="flex items-center justify-center min-h-[400px]">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
          </div>
        </div>
      )
    }
    // Admin View Loading
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </AppLayout>
    )
  }
  
  // Employee View - No AppLayout
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Back Button */}
          <div className="mb-6">
            <Button 
              variant="outline" 
              onClick={() => router.push(`/tasks?view=employee`)}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tasks
            </Button>
          </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Task Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{task.title}</h1>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
                
                <div className="flex gap-2 mb-6 flex-wrap">
                  <StatusBadge status={task.status as any} />
                  {slaStatus && (
                    <SLAChip status={slaStatus.status as any} />
                  )}
                  {task.source && (
                    <Badge variant="outline">
                      Source: {task.source}
                    </Badge>
                  )}
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {task.description}
                </p>
              </CardContent>
            </Card>
            
            {/* Timer Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Task Timer</h2>
                </div>
                
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-4xl sm:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {timerDuration}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      {timerRunning ? (
                        <>
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          Timer is running...
                        </>
                      ) : (
                        <>
                          <Pause className="h-4 w-4" />
                          Timer stopped
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    {timerRunning ? (
                      <>
                        <Button 
                          variant="outline"
                          onClick={async () => {
                            try {
                              await jtsClient.pauseTimer(task.id)
                              setTimerRunning(false)
                            } catch (error) {
                              alert('Failed to pause timer')
                            }
                          }}
                        >
                          <Pause className="h-4 w-4 mr-2" />
                          Pause Timer
                        </Button>
                        <Button 
                          onClick={async () => {
                            if (confirm('Mark this task as completed?')) {
                              try {
                                await jtsClient.completeTask(task.id)
                                alert('Task completed successfully!')
                                router.push(`/tasks${isEmployee ? '?view=employee' : ''}`)
                              } catch (error) {
                                alert('Failed to complete task')
                              }
                            }
                          }}
                          className="bg-purple-600 hover:bg-purple-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Complete Task
                        </Button>
                      </>
                    ) : (
                      <Button 
                        onClick={async () => {
                          try {
                            await jtsClient.startTimer(task.id)
                            setTimerRunning(true)
                          } catch (error) {
                            alert('Failed to start timer')
                          }
                        }}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Timer
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Task Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Task Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {task.startedAt && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="w-0.5 h-full bg-gray-300 dark:bg-gray-700"></div>
                      </div>
                      <div className="pb-6">
                        <p className="font-medium text-gray-900 dark:text-white">Task started</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(task.startedAt).toLocaleString()}
                        </p>
                        {task.assignedToEmployee && (
                          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                            by {task.assignedToEmployee.name}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Task assigned</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(task.createdAt).toLocaleString()}
                      </p>
                      {task.createdByEmployee && (
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                          by {task.createdByEmployee.name}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Attachments */}
            {task.attachments && task.attachments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Attachments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {task.attachments.map((file, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        <FileText className="h-5 w-5 text-gray-500" />
                        <span className="flex-1 font-medium text-gray-900 dark:text-white">{file}</span>
                        <Button size="sm" variant="outline">
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Right Column - Metadata */}
          <div className="space-y-6">
            {/* SLA Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  SLA Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {slaStatus ? (
                  <>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time Remaining</p>
                      <p className={`text-3xl font-bold ${getSLAColor(slaStatus.status)}`}>
                        {formatTimeRemaining(slaStatus.remainingMinutes)}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Due Date & Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(task.dueAt).toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">SLA Duration</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {slaStatus.slaMinutes} minutes ({task.estimatedHours || 0}h)
                      </p>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {slaStatus.percentComplete.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all ${
                            slaStatus.status === 'BREACHED' ? 'bg-red-600' :
                            slaStatus.status === 'WARNING' ? 'bg-orange-600' :
                            'bg-green-600'
                          }`}
                          style={{ width: `${Math.min(slaStatus.percentComplete, 100)}%` }}
                        ></div>
                      </div>
                      <p className={`text-xs mt-2 ${
                        slaStatus.status === 'BREACHED' ? 'text-red-600 dark:text-red-400' :
                        slaStatus.status === 'WARNING' ? 'text-orange-600 dark:text-orange-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {slaStatus.status === 'BREACHED' ? '❌ SLA Breached' :
                         slaStatus.status === 'WARNING' ? '⚠️ Warning' :
                         '✅ On track to meet SLA'}
                      </p>
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">SLA information not available</p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Assignment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {task.createdByEmployee && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned By</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.createdByEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.createdByEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.createdByEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {task.assignedToEmployee && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned To</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.assignedToEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.assignedToEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.assignedToEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Task Metadata */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Task ID</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">#{task.id}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Created</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(task.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {task.startedAt && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Started</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {new Date(task.startedAt).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {task.estimatedHours && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Estimated Time</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {task.estimatedHours} hours
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            {/* Quick Actions */}
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Add Note
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Upload File
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <User className="h-4 w-4 mr-2" />
                  Reassign Task
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="outline" asChild>
            <Link href="/tasks">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tasks
            </Link>
          </Button>
        </div>
        
        {/* Main Content - Same as employee view */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Task Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{task.title}</h1>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
                
                <div className="flex gap-2 mb-6 flex-wrap">
                  <StatusBadge status={task.status as any} />
                  {slaStatus && (
                    <SLAChip status={slaStatus.status as any} />
                  )}
                  {task.source && (
                    <Badge variant="outline">
                      Source: {task.source}
                    </Badge>
                  )}
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {task.description}
                </p>
              </CardContent>
            </Card>
            
            {/* Timer Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Task Timer</h2>
                </div>
                
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-4xl sm:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      {timerDuration}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      {timerRunning ? (
                        <>
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          Timer is running...
                        </>
                      ) : (
                        <>
                          <Pause className="h-4 w-4" />
                          Timer stopped
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    {timerRunning ? (
                      <>
                        <Button 
                          variant="outline"
                          onClick={async () => {
                            try {
                              await jtsClient.pauseTimer(task.id)
                              setTimerRunning(false)
                            } catch (error) {
                              alert('Failed to pause timer')
                            }
                          }}
                        >
                          <Pause className="h-4 w-4 mr-2" />
                          Pause Timer
                        </Button>
                        <Button 
                          onClick={async () => {
                            if (confirm('Mark this task as completed?')) {
                              try {
                                await jtsClient.completeTask(task.id)
                                alert('Task completed successfully!')
                                router.push('/tasks')
                              } catch (error) {
                                alert('Failed to complete task')
                              }
                            }
                          }}
                          className="bg-purple-600 hover:bg-purple-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Complete Task
                        </Button>
                      </>
                    ) : (
                      <Button 
                        onClick={async () => {
                          try {
                            await jtsClient.startTimer(task.id)
                            setTimerRunning(true)
                          } catch (error) {
                            alert('Failed to start timer')
                          }
                        }}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Timer
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Task Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Task Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {task.startedAt && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="w-0.5 h-full bg-gray-300 dark:bg-gray-700"></div>
                      </div>
                      <div className="pb-6">
                        <p className="font-medium text-gray-900 dark:text-white">Task started</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(task.startedAt).toLocaleString()}
                        </p>
                        {task.assignedToEmployee && (
                          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                            by {task.assignedToEmployee.name}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Task assigned</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(task.createdAt).toLocaleString()}
                      </p>
                      {task.createdByEmployee && (
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                          by {task.createdByEmployee.name}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Attachments */}
            {task.attachments && task.attachments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Attachments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {task.attachments.map((file, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        <FileText className="h-5 w-5 text-gray-500" />
                        <span className="flex-1 font-medium text-gray-900 dark:text-white">{file}</span>
                        <Button size="sm" variant="outline">
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Right Column - Metadata */}
          <div className="space-y-6">
            {/* SLA Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  SLA Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {slaStatus ? (
                  <>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time Remaining</p>
                      <p className={`text-3xl font-bold ${getSLAColor(slaStatus.status)}`}>
                        {formatTimeRemaining(slaStatus.remainingMinutes)}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Due Date & Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(task.dueAt).toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">SLA Duration</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {slaStatus.slaMinutes} minutes ({task.estimatedHours || 0}h)
                      </p>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {slaStatus.percentComplete.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all ${
                            slaStatus.status === 'BREACHED' ? 'bg-red-600' :
                            slaStatus.status === 'WARNING' ? 'bg-orange-600' :
                            'bg-green-600'
                          }`}
                          style={{ width: `${Math.min(slaStatus.percentComplete, 100)}%` }}
                        ></div>
                      </div>
                      <p className={`text-xs mt-2 ${
                        slaStatus.status === 'BREACHED' ? 'text-red-600 dark:text-red-400' :
                        slaStatus.status === 'WARNING' ? 'text-orange-600 dark:text-orange-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {slaStatus.status === 'BREACHED' ? '❌ SLA Breached' :
                         slaStatus.status === 'WARNING' ? '⚠️ Warning' :
                         '✅ On track to meet SLA'}
                      </p>
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">SLA information not available</p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Assignment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {task.createdByEmployee && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned By</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.createdByEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.createdByEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.createdByEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {task.assignedToEmployee && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned To</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.assignedToEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.assignedToEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.assignedToEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Task Metadata */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Task ID</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">#{task.id}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Created</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(task.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {task.startedAt && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Started</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {new Date(task.startedAt).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {task.estimatedHours && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Estimated Time</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {task.estimatedHours} hours
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            {/* Quick Actions */}
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Add Note
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Upload File
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <User className="h-4 w-4 mr-2" />
                  Reassign Task
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

export default function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <TaskDetailContent params={params} />
    </Suspense>
  )
}
