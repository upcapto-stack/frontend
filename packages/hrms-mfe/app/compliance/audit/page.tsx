'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { safeFetch } from '@/lib/api-utils'
import { 
  Shield, 
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Users,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  ChevronRight,
  Download,
  RefreshCw,
  FileText,
  Award,
  Clock,
  Settings,
  BarChart3,
  UserCheck,
  UserX,
  Clock3,
  AlertTriangle,
  FileCheck,
  Users2,
  Building2,
  Target,
  Activity,
  Bell,
  ArrowRight,
  Sliders,
  BookOpen,
  ClipboardList,
  ShieldCheck,
  AlertCircle as Alert,
  CheckCircle2,
  XCircle as XCircleIcon,
  Clock as ClockIcon,
  Save,
  X,
  Check,
  Upload,
  FileUp,
  Send,
  Calendar as CalendarIcon,
  User,
  Building,
  Target as TargetIcon,
  AlertTriangle as AlertTriangleIcon,
  ToggleLeft,
  ToggleRight,
  Minus,
  Plus as PlusIcon,
  Mail,
  MessageSquare,
  Phone,
  CheckSquare,
  Square,
  ArrowRight as ArrowRightIcon,
  TrendingDown,
  TrendingUp as TrendingUpIcon,
  BarChart,
  PieChart,
  LineChart,
  History,
  UserPlus,
  UserMinus,
  FileEdit,
  Trash2,
  Archive,
  ArchiveRestore as Unarchive
} from 'lucide-react'

export default function ComplianceAuditPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState({
    eventType: 'all',
    user: 'all',
    date: 'all'
  })
  
  const [stats, setStats] = useState({
    totalAuditEvents: 0,
    policyChanges: 0,
    assignmentChanges: 0,
    complianceChanges: 0,
    todayEvents: 0,
    weekEvents: 0,
    monthEvents: 0,
    criticalEvents: 0
  })

  const [auditData, setAuditData] = useState<any[]>([])

  useEffect(() => {
    const fetchAuditData = async () => {
      try {
        setIsLoading(true)
        // Fetch audit logs from backend (if available)
        // For now, use mock data structure
        setAuditData([
    {
      timestamp: '2024-01-15 10:30',
      user: 'John D.',
      eventType: 'Policy Created',
      description: 'POSH Policy Created',
      details: 'Policy ID: CP-001',
      action: 'view'
    },
    {
      timestamp: '2024-01-15 11:15',
      user: 'Jane S.',
      eventType: 'Assignment',
      description: 'NDA Assigned to 25 employees',
      details: 'Employee Count: 25',
      action: 'view'
    },
    {
      timestamp: '2024-01-15 14:20',
      user: 'Bob W.',
      eventType: 'Compliance',
      description: 'Data Protection Compliance Updated',
      details: 'Status: Compliant',
      action: 'view'
    },
    {
      timestamp: '2024-01-15 16:45',
      user: 'Alice M.',
      eventType: 'Policy Updated',
      description: 'Safety Policy Updated',
      details: 'Version: 2.1',
      action: 'view'
    },
    {
      timestamp: '2024-01-15 18:00',
      user: 'Mike R.',
      eventType: 'Assignment',
      description: 'Confidentiality Assigned to 50 employees',
      details: 'Employee Count: 50',
      action: 'view'
    }])
      } catch (error) {
        console.error('Error fetching audit data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAuditData()
  }, [])

  const [eventTypes] = useState([
    'All Types', 'Policy Created', 'Policy Updated', 'Assignment', 'Compliance', 'User Action'
  ])

  const [users] = useState([
    'All Users', 'John D.', 'Jane S.', 'Bob W.', 'Alice M.', 'Mike R.'
  ])

  const [dateRanges] = useState([
    'All Dates', 'Today', 'This Week', 'This Month', 'This Quarter', 'This Year'
  ])


  const getEventTypeColor = (eventType: string) => {
    switch(eventType) {
      case 'Policy Created': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'Policy Updated': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'Assignment': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      case 'Compliance': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'User Action': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getEventIcon = (eventType: string) => {
    switch(eventType) {
      case 'Policy Created': return Plus
      case 'Policy Updated': return Edit
      case 'Assignment': return UserCheck
      case 'Compliance': return CheckCircle
      case 'User Action': return User
      default: return Activity
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Audit Trail...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/compliance" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Compliance</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <History className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">🔍 Compliance Audit Trail</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Complete compliance tracking and history</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => {
                  // Export audit data as CSV
                  const csv = [
                    ['Timestamp', 'User', 'Event Type', 'Description', 'Details'],
                    ...auditData.map(item => [
                      item.timestamp || 'N/A',
                      item.user || 'N/A',
                      item.eventType || 'N/A',
                      item.description || 'N/A',
                      item.details || 'N/A'
                    ])
                  ].map(row => row.join(',')).join('\n')
                  
                  const blob = new Blob([csv], { type: 'text/csv' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = `compliance-audit-${new Date().toISOString().split('T')[0]}.csv`
                  a.click()
                  URL.revokeObjectURL(url)
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export Audit Report
              </button>
              <Link href="/compliance/reports">
                <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                  <BarChart3 className="w-4 h-4" />
                  Analytics
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Audit Trail Overview */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Audit Trail Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Total Audit Events</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalAuditEvents.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <button className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Policy Changes</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.policyChanges.toLocaleString()} (6.0%)</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <button className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium">View List</button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Assignment Changes</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.assignmentChanges.toLocaleString()} (32.0%)</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <button className="mt-2 text-purple-600 hover:text-purple-700 text-sm font-medium">View List</button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Compliance Changes</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.complianceChanges.toLocaleString()} (62.0%)</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
              <button className="mt-2 text-yellow-600 hover:text-yellow-700 text-sm font-medium">View List</button>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Today's Events</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.todayEvents.toLocaleString()} (1.0%)</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <button className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium">View List</button>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">This Week's Events</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.weekEvents.toLocaleString()} (6.0%)</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <button className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium">View List</button>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">This Month's Events</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.monthEvents.toLocaleString()} (20.0%)</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <button className="mt-2 text-purple-600 hover:text-purple-700 text-sm font-medium">View List</button>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Critical Events</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.criticalEvents.toLocaleString()} (0.2%)</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <button className="mt-2 text-red-600 hover:text-red-700 text-sm font-medium">View List</button>
          </div>
        </div>

        {/* Audit Trail Table */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Audit Trail</h3>
            <div className="flex items-center space-x-4">
              <select
                value={filters.eventType}
                onChange={(e) => setFilters(prev => ({ ...prev, eventType: e.target.value }))}
                className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type.toLowerCase().replace(' ', '-')}>{type}</option>
                ))}
              </select>
              
              <select
                value={filters.user}
                onChange={(e) => setFilters(prev => ({ ...prev, user: e.target.value }))}
                className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {users.map((user) => (
                  <option key={user} value={user.toLowerCase().replace(' ', '-')}>{user}</option>
                ))}
              </select>
              
              <select
                value={filters.date}
                onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
                className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {dateRanges.map((date) => (
                  <option key={date} value={date.toLowerCase().replace(' ', '-')}>{date}</option>
                ))}
              </select>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Filter className="w-4 h-4" />
                Apply Filters
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Timestamp</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">User</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Event Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Details</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {auditData.map((item, index) => {
                  const EventIcon = getEventIcon(item.eventType)
                  return (
                    <tr key={index} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                      <td className="py-3 px-4">
                        <span className="text-slate-600 dark:text-slate-400">{item.timestamp}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
                            <User className="w-3 h-3 text-slate-600" />
                          </div>
                          <span className="font-medium text-slate-900 dark:text-white">{item.user}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <EventIcon className="w-4 h-4 text-slate-400" />
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getEventTypeColor(item.eventType)}`}>
                            {item.eventType}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-slate-900 dark:text-white">{item.description}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-slate-600 dark:text-slate-400">{item.details}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => {
                              alert(`Viewing audit event: ${item.description}\nUser: ${item.user}\nTimestamp: ${item.timestamp}`)
                            }}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            View
                          </button>
                          <button 
                            onClick={() => {
                              alert(`Audit Event Details:\n\nType: ${item.eventType}\nUser: ${item.user}\nDescription: ${item.description}\nDetails: ${item.details}\nTimestamp: ${item.timestamp}`)
                            }}
                            className="text-green-600 hover:text-green-700 text-sm font-medium"
                          >
                            Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Analytics */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Audit Analytics</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Event Trends</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Policy Changes</span>
                    <span className="text-sm font-bold text-blue-600">6.0%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '6%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Assignment Changes</span>
                    <span className="text-sm font-bold text-purple-600">32.0%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '32%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Compliance Changes</span>
                    <span className="text-sm font-bold text-yellow-600">62.0%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '62%'}}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Recent Activity</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Plus className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">New policy created</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                    <Edit className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Policy updated</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">4 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                    <UserCheck className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Compliance assigned</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">6 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
              <BarChart className="w-4 h-4" />
              <span>View Detailed Analytics</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export Audit Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
