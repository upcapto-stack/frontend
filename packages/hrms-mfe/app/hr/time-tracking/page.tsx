'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useRouter } from 'next/navigation'
import { getAuthHeaders } from '@/lib/api-auth'
import { 
  Clock, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  ArrowLeft, 
  Play, 
  Square as Stop,
  Pause,
  PlayCircle,
  Timer,
  Calendar,
  User,
  Briefcase,
  TrendingUp,
  FileText,
  Download,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  DollarSign
} from 'lucide-react'
import { CrossModuleLink } from '@etelios/shared/components/navigation'
// Using Next.js API routes instead of direct backend calls

interface TimeEntry {
  id: string
  employeeId: string
  employeeName: string
  projectId?: string
  projectName?: string
  task?: string
  description?: string
  startTime: string
  endTime?: string
  duration: number // in hours (per API guide; decimal e.g. 0.1 = 6 min)
  date: string
  status: 'running' | 'completed' | 'paused'
  billable?: boolean
  hourlyRate?: number
  createdAt: string
  updatedAt: string
}

interface TimeStats {
  totalHours: number
  todayHours: number
  weekHours: number
  monthHours: number
  activeEntries: number
  completedEntries: number
  billableHours: number
  billableAmount: number
}

export default function TimeTrackingPage() {
  const router = useRouter()
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([])
  const defaultStats: TimeStats = {
    totalHours: 0,
    todayHours: 0,
    weekHours: 0,
    monthHours: 0,
    activeEntries: 0,
    completedEntries: 0,
    billableHours: 0,
    billableAmount: 0
  }
  const [stats, setStats] = useState<TimeStats>(defaultStats)
  const [loading, setLoading] = useState(true)
  const [activeTimer, setActiveTimer] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [isAddingEntry, setIsAddingEntry] = useState(false)
  const [newEntry, setNewEntry] = useState({
    projectName: '',
    task: '',
    description: '',
    billable: false,
    hourlyRate: 0
  })

  useEffect(() => {
    // Initialize with default stats
    setStats(defaultStats)
    
    // Fetch data
    fetchTimeEntries()
    fetchStats()
  }, [])

  const fetchTimeEntries = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/hr/time-tracking', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        setTimeEntries(data?.data ?? data ?? [])
      } else {
        // No mock data - show empty state with error
        setTimeEntries([])
        const errorData = await response.json().catch(() => ({}))
        console.error('Failed to fetch time entries:', errorData.message || 'API request failed')
      }
    } catch (error) {
      console.error('Error fetching time entries:', error)
      // No mock data - show empty state
      setTimeEntries([])
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/hr/time-tracking/stats', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        const statsData = data?.data ?? data ?? {}
        setStats({
          totalHours: statsData.totalHours ?? 0,
          todayHours: statsData.todayHours ?? 0,
          weekHours: statsData.weekHours ?? 0,
          monthHours: statsData.monthHours ?? 0,
          activeEntries: statsData.activeEntries ?? 0,
          completedEntries: statsData.completedEntries ?? 0,
          billableHours: statsData.billableHours ?? 0,
          billableAmount: statsData.billableAmount ?? 0
        })
      } else {
        calculateStatsFromEntries()
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
      calculateStatsFromEntries()
    }
  }

  const calculateStatsFromEntries = () => {
    // Safety check: if no entries, set all stats to 0
    if (!timeEntries || timeEntries.length === 0) {
      setStats(defaultStats)
      return
    }

    try {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay())
      
      // Guide: duration is in hours (decimal)
      const todayHours = (timeEntries
        .filter(entry => entry && entry.date && new Date(entry.date) >= today && entry.status === 'completed')
        .reduce((sum, entry) => sum + (entry.duration || 0), 0)) || 0

      const weekHours = (timeEntries
        .filter(entry => entry && entry.date && new Date(entry.date) >= weekStart && entry.status === 'completed')
        .reduce((sum, entry) => sum + (entry.duration || 0), 0)) || 0

      const monthHours = (timeEntries
        .filter(entry => {
          if (!entry || !entry.date) return false
          const entryDate = new Date(entry.date)
          return entryDate.getMonth() === now.getMonth() && 
                 entryDate.getFullYear() === now.getFullYear() &&
                 entry.status === 'completed'
        })
        .reduce((sum, entry) => sum + (entry.duration || 0), 0)) || 0

      const totalHours = (timeEntries
        .filter(entry => entry && entry.status === 'completed')
        .reduce((sum, entry) => sum + (entry.duration || 0), 0)) || 0

      const activeEntries = timeEntries.filter(entry => entry && entry.status === 'running').length || 0
      const completedEntries = timeEntries.filter(entry => entry && entry.status === 'completed').length || 0

      const billableEntries = timeEntries.filter(entry => entry && entry.billable && entry.status === 'completed')
      const billableHours = (billableEntries.reduce((sum, entry) => sum + (entry.duration || 0), 0)) || 0
      const billableAmount = (billableEntries.reduce((sum, entry) => 
        sum + (entry.duration || 0) * (entry.hourlyRate || 0), 0)) || 0

      setStats({
        totalHours: totalHours ?? 0,
        todayHours: todayHours ?? 0,
        weekHours: weekHours ?? 0,
        monthHours: monthHours ?? 0,
        activeEntries: activeEntries ?? 0,
        completedEntries: completedEntries ?? 0,
        billableHours: billableHours ?? 0,
        billableAmount: billableAmount ?? 0
      })
    } catch (error) {
      console.error('Error calculating stats:', error)
      // Set default stats on error
      setStats(defaultStats)
    }
  }

  useEffect(() => {
    // Always calculate stats when timeEntries changes (even if empty)
    try {
      calculateStatsFromEntries()
    } catch (error) {
      console.error('Error in stats calculation useEffect:', error)
      // Set default stats on error
      setStats(defaultStats)
    }
  }, [timeEntries])

  const handleStartTimer = async (entryId?: string) => {
    try {
      const entryData = entryId
        ? timeEntries.find(e => e.id === entryId)
        : {
            projectName: newEntry.projectName,
            task: newEntry.task,
            description: newEntry.description,
            billable: newEntry.billable,
            hourlyRate: newEntry.hourlyRate
          }

      if (!entryData) return

      const response = await fetch('/api/hr/time-tracking/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(entryData),
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        const entry = data?.data ?? data
        const newEntry = Array.isArray(entry) ? entry[0] : entry
        if (newEntry) {
          setTimeEntries(prev => [...prev, newEntry])
          setActiveTimer(newEntry.id ?? null)
        }
        setIsAddingEntry(false)
        setNewEntry({ projectName: '', task: '', description: '', billable: false, hourlyRate: 0 })
        fetchStats()
      } else {
        // Mock: Create new entry
        const newEntry: TimeEntry = {
          id: Date.now().toString(),
          employeeId: '1',
          employeeName: 'Current User',
          projectName: entryData.projectName,
          task: entryData.task,
          description: entryData.description,
          startTime: new Date().toISOString(),
          duration: 0,
          date: new Date().toISOString().split('T')[0],
          status: 'running',
          billable: entryData.billable,
          hourlyRate: entryData.hourlyRate,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        setTimeEntries(prev => [...prev, newEntry])
        setActiveTimer(newEntry.id)
        setIsAddingEntry(false)
        setNewEntry({ projectName: '', task: '', description: '', billable: false, hourlyRate: 0 })
      }
    } catch (error) {
      console.error('Error starting timer:', error)
    }
  }

  const handleStopTimer = async (entryId: string) => {
    try {
      const response = await fetch(`/api/hr/time-tracking/${entryId}/stop`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        const updated = data?.data ?? data
        setTimeEntries(prev => prev.map(entry => 
          entry.id === entryId ? { ...entry, ...updated, status: 'completed' } : entry
        ))
        setActiveTimer(null)
        fetchStats()
      } else {
        // Mock: Update entry (duration in hours per guide)
        const entry = timeEntries.find(e => e.id === entryId)
        if (entry) {
          const endTime = new Date()
          const startTime = new Date(entry.startTime)
          const duration = (endTime.getTime() - startTime.getTime()) / 3600000
          
          setTimeEntries(prev => prev.map(e => 
            e.id === entryId 
              ? { ...e, endTime: endTime.toISOString(), duration, status: 'completed' as const }
              : e
          ))
          setActiveTimer(null)
          fetchStats()
        }
      }
    } catch (error) {
      console.error('Error stopping timer:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this time entry?')) return

    try {
      const response = await fetch(`/api/hr/time-tracking/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include',
      })

      if (response.ok || response.status === 404) {
        setTimeEntries(prev => prev.filter(entry => entry.id !== id))
        fetchStats()
      }
    } catch (error) {
      console.error('Error deleting entry:', error)
      // Mock: Remove from state
      setTimeEntries(prev => prev.filter(entry => entry.id !== id))
      fetchStats()
    }
  }

  /** Format duration for display. Guide: API sends duration in hours (decimal). Local active timer may be in minutes. */
  const formatDuration = (value: number, isHours = true) => {
    const hours = isHours ? value : value / 60
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    if (h === 0) return `${m}m`
    return m === 0 ? `${h}h` : `${h}h ${m}m`
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const filteredEntries = timeEntries.filter(entry => {
    const matchesSearch = 
      entry.projectName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.task?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.employeeName.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  return (
    <Layout title="Time Tracking" subtitle="Track and manage your working hours">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={() => router.push('/hr/dashboard')}
              className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Time Tracking</h1>
              <p className="text-gray-600 dark:text-gray-400">Track your working hours and project time</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline"
              onClick={fetchTimeEntries}
              className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button 
              variant="outline"
              className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button 
              className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
              onClick={() => setIsAddingEntry(true)}
              disabled={activeTimer !== null}
            >
              <Plus className="w-4 h-4 mr-2" />
              Start Timer
            </Button>
          </div>
        </div>

        {/* Add Entry Form */}
        {isAddingEntry && (
          <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-900/20">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">New Time Entry</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Start tracking time for a project or task</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Project Name</label>
                  <Input
                    value={newEntry.projectName}
                    onChange={(e) => setNewEntry({ ...newEntry, projectName: e.target.value })}
                    placeholder="Enter project name"
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Task</label>
                  <Input
                    value={newEntry.task}
                    onChange={(e) => setNewEntry({ ...newEntry, task: e.target.value })}
                    placeholder="Enter task name"
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Description</label>
                <Textarea
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                  placeholder="Enter description (optional)"
                  className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="billable"
                    checked={newEntry.billable}
                    onChange={(e) => setNewEntry({ ...newEntry, billable: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label htmlFor="billable" className="text-sm font-medium text-gray-700 dark:text-gray-300">Billable</label>
                </div>
                {newEntry.billable && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Hourly Rate</label>
                    <Input
                      type="number"
                      value={newEntry.hourlyRate}
                      onChange={(e) => setNewEntry({ ...newEntry, hourlyRate: parseFloat(e.target.value) || 0 })}
                      placeholder="0.00"
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2">
                <Button 
                  variant="outline"
                  onClick={() => {
                    setIsAddingEntry(false)
                    setNewEntry({ projectName: '', task: '', description: '', billable: false, hourlyRate: 0 })
                  }}
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={() => handleStartTimer()}
                  disabled={!newEntry.projectName || !newEntry.task}
                  className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Timer
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Today's Hours</CardTitle>
              <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{(stats.todayHours ?? 0).toFixed(1)}h</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Total time today</p>
            </CardContent>
          </Card>
          
          <Card className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">This Week</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{(stats.weekHours ?? 0).toFixed(1)}h</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Weekly total</p>
            </CardContent>
          </Card>
          
          <Card className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Timers</CardTitle>
              <PlayCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeEntries ?? 0}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Currently running</p>
            </CardContent>
          </Card>
          
          <Card className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Billable Amount</CardTitle>
              <Briefcase className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹{(stats.billableAmount ?? 0).toFixed(2)}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{(stats.billableHours ?? 0).toFixed(1)}h billable</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search projects, tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="running">Running</option>
                  <option value="completed">Completed</option>
                  <option value="paused">Paused</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Time Entries List */}
        <Card className="border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Time Entries</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="h-6 w-6 text-gray-400 animate-spin" />
                <span className="ml-2 text-gray-600 dark:text-gray-400">Loading...</span>
              </div>
            ) : filteredEntries.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No time entries found</p>
                <Button
                  onClick={() => setIsAddingEntry(true)}
                  className="mt-4 bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Start Your First Timer
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEntries.map((entry) => {
                  const isActive = entry.id === activeTimer
                  const currentDurationMinutes = isActive && !entry.endTime
                    ? Math.round((new Date().getTime() - new Date(entry.startTime).getTime()) / 60000)
                    : null
                  const durationHours = currentDurationMinutes != null ? currentDurationMinutes / 60 : (entry.duration ?? 0)

                  return (
                    <div 
                      key={entry.id} 
                      className={`p-4 border rounded-lg transition-colors ${
                        isActive 
                          ? 'border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              isActive 
                                ? 'bg-blue-100 dark:bg-blue-900/50' 
                                : 'bg-gray-100 dark:bg-gray-700'
                            }`}>
                              {isActive ? (
                                <Play className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-pulse" />
                              ) : (
                                <Clock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                                  {entry.projectName || 'No Project'}
                                </h3>
                                {entry.billable && (
                                  <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs">
                                    Billable
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                {entry.task || 'No task specified'}
                              </p>
                              {entry.description && (
                                <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
                                  {entry.description}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {new Date(entry.date).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Timer className="w-3 h-3" />
                                  {formatDuration(durationHours, true)}
                                </span>
                                {entry.startTime && (
                                  <span className="flex items-center gap-1">
                                    <Play className="w-3 h-3" />
                                    {formatTime(entry.startTime)}
                                  </span>
                                )}
                                {entry.endTime && (
                                  <span className="flex items-center gap-1">
                                    <Stop className="w-3 h-3" />
                                    {formatTime(entry.endTime)}
                                  </span>
                                )}
                                {entry.hourlyRate && entry.billable && (
                                  <span className="flex items-center gap-1">
                                    ₹{entry.hourlyRate}/hr
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {isActive ? (
                            <Button
                              size="sm"
                              onClick={() => handleStopTimer(entry.id)}
                              className="bg-red-600 dark:bg-red-500 hover:bg-red-700 dark:hover:bg-red-600 text-white"
                            >
                              <Stop className="w-4 h-4 mr-2" />
                              Stop
                            </Button>
                          ) : (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleStartTimer(entry.id)}
                                className="border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                              >
                                <Play className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDelete(entry.id)}
                                className="border-red-500 dark:border-red-400 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          <Badge 
                            className={
                              entry.status === 'running' 
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                                : entry.status === 'completed'
                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                            }
                          >
                            {entry.status === 'running' ? 'Running' : entry.status === 'completed' ? 'Completed' : 'Paused'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Cross-Module Links */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="text-lg text-gray-900 dark:text-white">Related Modules</CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-400">Quick access to related workforce modules</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <CrossModuleLink module="hrms" href="/payroll">
                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700 shadow-sm hover:shadow-md hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />
                      <span>Process Payroll</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Process payroll based on tracked time</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>

              <CrossModuleLink module="hrms" href="/attendance">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                      <span>View Attendance</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Check attendance records</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
