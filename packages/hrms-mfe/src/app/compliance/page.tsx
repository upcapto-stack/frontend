'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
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
  Clock as ClockIcon
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchComplianceAssignments, fetchComplianceStats } from '@/core/api'


export default function CompliancePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  
  const [stats, setStats] = useState({
    totalEmployees: 0,
    compliantEmployees: 0,
    nonCompliantEmployees: 0,
    pendingCompliance: 0,
    poshCompliance: 0,
    ndaCompliance: 0,
    confidentialityCompliance: 0,
    dataProtectionCompliance: 0
  })

  const [alerts, setAlerts] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        
        // Fetch stats
        const statsResponse = ({ data: await fetchComplianceStats() } as any)
        const statsResult = { success: true, data: statsResponse.data } as import('@/lib/api-utils').ApiResponse
        if (statsResult.success && statsResult.data) {
          setStats(statsResult.data)
        }

        // Fetch assignments for alerts (overdue/pending)
        const assignmentsResponse = ({ data: await fetchComplianceAssignments({ status: 'PENDING' } as any) } as any)
        const assignmentsResult = { success: true, data: assignmentsResponse.data } as import('@/lib/api-utils').ApiResponse
        if (assignmentsResult.success && assignmentsResult.data) {
          const assignments = Array.isArray(assignmentsResult.data) ? assignmentsResult.data : []
          const today = new Date()
          const alertsData = assignments
            .filter((a: any) => {
              if (a.dueDate) {
                const dueDate = new Date(a.dueDate)
                return dueDate < today || dueDate.getTime() - today.getTime() < 7 * 24 * 60 * 60 * 1000 // Within 7 days
              }
              return false
            })
            .map((a: any, index: number) => ({
              id: `AL-${String(index + 1).padStart(3, '0')}`,
              employee: a.employeeName || 'Unknown',
              department: toDeptValue(a.department) || 'N/A',
              type: a.policyName || 'Compliance',
              status: a.dueDate && new Date(a.dueDate) < today ? 'Critical' : 'High',
              dueDate: a.dueDate,
              priority: a.dueDate && new Date(a.dueDate) < today ? 'high' : 'medium'
            }))
          setAlerts(alertsData)
        }
      } catch (error) {
        console.error('Error fetching compliance data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  const getAlertColor = (status: string) => {
    switch(status) {
      case 'Critical': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'High': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'Low': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'low': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Compliance Dashboard...</p>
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
              <Link href="/" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to HR Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">⚖️ Compliance Management Dashboard</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Complete compliance control center</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link href="/compliance/reports">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                  <BarChart3 className="w-4 h-4" />
                  Reports
                </button>
              </Link>
              <Link href="/compliance/settings">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </Link>
              <Link href="/compliance/policies/create">
                <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                  <Plus className="w-4 h-4" />
                  Create Policy
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Compliance Statistics */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Compliance Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Total Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalEmployees.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <Link href="/compliance/tracking">
                <button className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
              </Link>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Compliant Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.compliantEmployees.toLocaleString()} (88.0%)</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <button 
                onClick={() => router.push('/compliance/tracking?status=COMPLIANT')}
                className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium"
              >
                View List
              </button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Non-Compliant Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.nonCompliantEmployees.toLocaleString()} (8.0%)</p>
                </div>
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <button 
                onClick={() => router.push('/compliance/tracking?status=NON_COMPLIANT')}
                className="mt-2 text-red-600 hover:text-red-700 text-sm font-medium"
              >
                View List
              </button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Pending Compliance</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.pendingCompliance.toLocaleString()} (4.0%)</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                  <Clock3 className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
              <button 
                onClick={() => router.push('/compliance/tracking?status=PENDING')}
                className="mt-2 text-yellow-600 hover:text-yellow-700 text-sm font-medium"
              >
                View List
              </button>
            </div>
          </div>
        </div>

        {/* Policy Compliance Rates */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Policy Compliance Rates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-900 dark:text-white">POSH Compliance</h4>
                <span className="text-sm font-bold text-green-600">{stats.poshCompliance}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: `${stats.poshCompliance}%`}}></div>
              </div>
              <button 
                onClick={() => router.push('/compliance/policies?type=POSH')}
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Details
              </button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-900 dark:text-white">NDA Compliance</h4>
                <span className="text-sm font-bold text-green-600">{stats.ndaCompliance}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: `${stats.ndaCompliance}%`}}></div>
              </div>
              <button 
                onClick={() => router.push('/compliance/policies?type=NDA')}
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Details
              </button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-900 dark:text-white">Confidentiality Compliance</h4>
                <span className="text-sm font-bold text-yellow-600">{stats.confidentialityCompliance}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{width: `${stats.confidentialityCompliance}%`}}></div>
              </div>
              <button 
                onClick={() => router.push('/compliance/policies?type=Confidentiality')}
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Details
              </button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-900 dark:text-white">Data Protection Compliance</h4>
                <span className="text-sm font-bold text-green-600">{stats.dataProtectionCompliance}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: `${stats.dataProtectionCompliance}%`}}></div>
              </div>
              <button 
                onClick={() => router.push('/compliance/policies?type=Data Protection')}
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/compliance/policies" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Create Policy</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Add new compliance policy</p>
              </div>
            </Link>
            
            <Link href="/compliance/assign" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Assign Compliance</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Assign to employees</p>
              </div>
            </Link>
            
            <Link href="/compliance/reports" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Reports</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Generate compliance reports</p>
              </div>
            </Link>
            
            <Link href="/compliance/settings" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Settings</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Configure compliance</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Additional Quick Actions */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/compliance/audit" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Audit Trail</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">View compliance history</p>
              </div>
            </Link>
            
            <Link href="/compliance/tracking" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Tracking</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Track compliance status</p>
              </div>
            </Link>
            
            <Link href="/compliance/audit" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/20 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Audit Trail</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">View compliance history</p>
              </div>
            </Link>
            
            <Link href="/compliance/policies" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/20 rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Policies</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Manage policies</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Compliance Alerts */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Compliance Alerts</h3>
            <Link href="/compliance/tracking">
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All Alerts</button>
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Alert</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Department</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Due Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((alert) => (
                  <tr key={alert.id} className="border-b border-slate-100 dark:border-slate-700/50">
                    <td className="py-3 px-4">
                      <span className="font-medium text-slate-900 dark:text-white">{alert.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-900 dark:text-white">{alert.employee}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{toDeptValue(alert.department)}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{alert.type}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAlertColor(alert.status)}`}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{alert.dueDate}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Link href={`/compliance/tracking?employee=${alert.employee}`}>
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View</button>
                        </Link>
                        <Link href="/compliance/assign">
                          <button className="text-green-600 hover:text-green-700 text-sm font-medium">Resolve</button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
