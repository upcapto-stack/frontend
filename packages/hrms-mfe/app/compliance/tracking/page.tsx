'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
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
  LineChart
} from 'lucide-react'

export default function ComplianceTrackingPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState({
    policy: 'all',
    employee: 'all',
    status: 'all'
  })
  
  const [stats, setStats] = useState({
    totalAssignments: 1250,
    compliantAssignments: 1100,
    nonCompliantAssignments: 100,
    pendingAssignments: 50,
    averageCompliance: 88.0,
    completionRate: 92.0,
    overdueAssignments: 25,
    criticalIssues: 5
  })

  const [trackingData, setTrackingData] = useState([
    {
      employee: 'John D.',
      policy: 'POSH Policy',
      status: 'Compliant',
      compliance: 100,
      dueDate: '2024-02-15',
      lastUpdated: '2024-02-10'
    },
    {
      employee: 'Jane S.',
      policy: 'NDA Policy',
      status: 'Compliant',
      compliance: 100,
      dueDate: '2024-02-20',
      lastUpdated: '2024-02-15'
    },
    {
      employee: 'Bob W.',
      policy: 'Data Protection',
      status: 'Non-Compliant',
      compliance: 0,
      dueDate: '2024-03-01',
      lastUpdated: '2024-02-20'
    },
    {
      employee: 'Alice M.',
      policy: 'Safety Policy',
      status: 'Pending',
      compliance: 0,
      dueDate: '2024-03-15',
      lastUpdated: '2024-02-25'
    },
    {
      employee: 'Mike R.',
      policy: 'Confidentiality',
      status: 'Compliant',
      compliance: 100,
      dueDate: '2024-02-25',
      lastUpdated: '2024-02-20'
    }
  ])

  const [policies] = useState([
    'All Policies', 'POSH Policy', 'NDA Policy', 'Data Protection', 'Safety Policy', 'Confidentiality'
  ])

  const [employees] = useState([
    'All Employees', 'John D.', 'Jane S.', 'Bob W.', 'Alice M.', 'Mike R.'
  ])

  const [statuses] = useState([
    'All', 'Compliant', 'Non-Compliant', 'Pending'
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Compliant': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'Non-Compliant': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'Pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getComplianceColor = (compliance: number) => {
    if (compliance >= 90) return 'text-green-600'
    if (compliance >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Compliance Tracking...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">📊 Compliance Tracking</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Monitor compliance progress and analytics</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Compliance Overview */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Compliance Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Total Assignments</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.totalAssignments.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <button className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Compliant Assignments</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.compliantAssignments.toLocaleString()} (88.0%)</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <button className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium">View List</button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Non-Compliant Assignments</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.nonCompliantAssignments.toLocaleString()} (8.0%)</p>
                </div>
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <button className="mt-2 text-red-600 hover:text-red-700 text-sm font-medium">View List</button>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Pending Assignments</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.pendingAssignments.toLocaleString()} (4.0%)</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                  <Clock3 className="w-5 h-5 text-yellow-600" />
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
                <p className="text-sm text-slate-600 dark:text-slate-400">Average Compliance</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.averageCompliance}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <button className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium">View Details</button>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Completion Rate</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.completionRate}%</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <button className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium">View Details</button>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Overdue Assignments</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.overdueAssignments.toLocaleString()} (2.0%)</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <button className="mt-2 text-red-600 hover:text-red-700 text-sm font-medium">View List</button>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Critical Issues</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.criticalIssues.toLocaleString()} (0.4%)</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <button className="mt-2 text-red-600 hover:text-red-700 text-sm font-medium">View List</button>
          </div>
        </div>

        {/* Compliance Tracking Table */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Compliance Tracking</h3>
            <div className="flex items-center space-x-4">
              <select
                value={filters.policy}
                onChange={(e) => setFilters(prev => ({ ...prev, policy: e.target.value }))}
                className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {policies.map((policy) => (
                  <option key={policy} value={policy.toLowerCase().replace(' ', '-')}>{policy}</option>
                ))}
              </select>
              
              <select
                value={filters.employee}
                onChange={(e) => setFilters(prev => ({ ...prev, employee: e.target.value }))}
                className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {employees.map((employee) => (
                  <option key={employee} value={employee.toLowerCase().replace(' ', '-')}>{employee}</option>
                ))}
              </select>
              
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {statuses.map((status) => (
                  <option key={status} value={status.toLowerCase().replace(' ', '-')}>{status}</option>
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
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Policy</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Compliance</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Due Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {trackingData.map((item, index) => (
                  <tr key={index} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <td className="py-3 px-4">
                      <span className="font-medium text-slate-900 dark:text-white">{item.employee}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{item.policy}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              item.compliance >= 90 ? 'bg-green-500' :
                              item.compliance >= 70 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{width: `${item.compliance}%`}}
                          ></div>
                        </div>
                        <span className={`text-sm font-medium ${getComplianceColor(item.compliance)}`}>
                          {item.compliance}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{item.dueDate}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View</button>
                        <button className="text-green-600 hover:text-green-700 text-sm font-medium">Edit</button>
                        {item.status === 'Non-Compliant' && (
                          <button className="text-red-600 hover:text-red-700 text-sm font-medium">Resolve</button>
                        )}
                        {item.status === 'Pending' && (
                          <button className="text-yellow-600 hover:text-yellow-700 text-sm font-medium">Assign</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compliance Analytics */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Compliance Analytics</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Policy Performance</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">POSH Policy</span>
                    <span className="text-sm font-bold text-green-600">95.2%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '95.2%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">NDA Policy</span>
                    <span className="text-sm font-bold text-green-600">92.8%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '92.8%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Data Protection</span>
                    <span className="text-sm font-bold text-green-600">90.1%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '90.1%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Safety Policy</span>
                    <span className="text-sm font-bold text-yellow-600">88.5%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '88.5%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Confidentiality</span>
                    <span className="text-sm font-bold text-yellow-600">85.2%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '85.2%'}}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Department Breakdown</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Sales: 450 employees (36.0%)</span>
                  <span className="text-sm font-bold text-green-600">90%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">HR: 50 employees (4.0%)</span>
                  <span className="text-sm font-bold text-green-600">95%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">IT: 200 employees (16.0%)</span>
                  <span className="text-sm font-bold text-yellow-600">85%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Finance: 150 employees (12.0%)</span>
                  <span className="text-sm font-bold text-green-600">92%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Marketing: 100 employees (8.0%)</span>
                  <span className="text-sm font-bold text-yellow-600">88%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Operations: 300 employees (24.0%)</span>
                  <span className="text-sm font-bold text-yellow-600">87%</span>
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
              <span>Export Compliance Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
