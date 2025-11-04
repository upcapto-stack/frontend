'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
  ChevronRight,
  Download,
  RefreshCw,
  FileText,
  Award,
  TrendingUp,
  ArrowRight,
  Settings,
  MessageSquare,
  Send,
  UserCheck,
  UserX,
  CalendarDays,
  Star,
  GraduationCap,
  Briefcase,
  ExternalLink,
  Trash2,
  Video,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  BarChart3,
  PieChart,
  Activity,
  FileText as FileTextIcon,
  DollarSign,
  Clock3,
  UserPlus,
  UserMinus
} from 'lucide-react'

export default function HiringDecisionsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  
  const [pendingDecisions, setPendingDecisions] = useState([
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma',
      jobPosition: 'Senior Optometrist',
      interviewDate: '2024-01-20',
      interviewer: 'Dr. Sarah Johnson',
      status: 'pending',
      rating: 4.8,
      experience: '5 years',
      expectedSalary: 550000,
      interviewScore: 92,
      recommendation: 'Hire',
      confidenceLevel: 'High',
      nextSteps: 'Schedule Final Interview'
    },
    {
      id: 2,
      candidateName: 'Rajesh Kumar',
      jobPosition: 'Store Manager',
      interviewDate: '2024-01-18',
      interviewer: 'Mr. Rajesh Kumar',
      status: 'pending',
      rating: 4.6,
      experience: '7 years',
      expectedSalary: 650000,
      interviewScore: 88,
      recommendation: 'Hire',
      confidenceLevel: 'Medium',
      nextSteps: 'Reference Check'
    },
    {
      id: 3,
      candidateName: 'Anjali Patel',
      jobPosition: 'Lab Technician',
      interviewDate: '2024-01-16',
      interviewer: 'Dr. Michael Chen',
      status: 'pending',
      rating: 4.4,
      experience: '3 years',
      expectedSalary: 400000,
      interviewScore: 85,
      recommendation: 'Hire',
      confidenceLevel: 'High',
      nextSteps: 'Background Verification'
    },
    {
      id: 4,
      candidateName: 'Vikram Singh',
      jobPosition: 'Sales Executive',
      interviewDate: '2024-01-15',
      interviewer: 'Ms. Lisa Wang',
      status: 'pending',
      rating: 4.5,
      experience: '4 years',
      expectedSalary: 450000,
      interviewScore: 90,
      recommendation: 'Hire',
      confidenceLevel: 'High',
      nextSteps: 'Offer Letter Generation'
    }
  ])

  const [recentDecisions, setRecentDecisions] = useState([
    {
      id: 5,
      candidateName: 'Suresh Gupta',
      jobPosition: 'Customer Service Rep',
      decisionDate: '2024-01-22',
      status: 'hired',
      interviewer: 'Ms. Priya Sharma',
      rating: 4.7,
      experience: '2 years',
      salary: 350000,
      startDate: '2024-02-01'
    },
    {
      id: 6,
      candidateName: 'Meera Reddy',
      jobPosition: 'HR Manager',
      decisionDate: '2024-01-20',
      status: 'rejected',
      interviewer: 'Dr. Sarah Johnson',
      rating: 4.2,
      experience: '6 years',
      reason: 'Overqualified for the position',
      feedback: 'Excellent candidate but looking for more senior role'
    },
    {
      id: 7,
      candidateName: 'John Doe',
      jobPosition: 'Sales Executive',
      decisionDate: '2024-01-18',
      status: 'hired',
      interviewer: 'Ms. Lisa Wang',
      rating: 4.9,
      experience: '3 years',
      salary: 420000,
      startDate: '2024-01-25'
    },
    {
      id: 8,
      candidateName: 'Sarah Wilson',
      jobPosition: 'Lab Technician',
      decisionDate: '2024-01-15',
      status: 'rejected',
      interviewer: 'Dr. Michael Chen',
      rating: 3.8,
      experience: '2 years',
      reason: 'Insufficient technical skills',
      feedback: 'Good attitude but needs more experience'
    }
  ])

  const [onboardingPipeline] = useState({
    paperworkPending: 2,
    orientationScheduled: 3,
    readyToStart: 1,
    onboardingComplete: 5
  })

  const [statuses] = useState([
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'hired', label: 'Hired' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'on-hold', label: 'On Hold' }
  ])

  const [dateRanges] = useState([
    { value: 'all', label: 'All Dates' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'hired': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'on-hold': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending': return Clock
      case 'hired': return CheckCircle
      case 'rejected': return XCircle
      case 'on-hold': return AlertCircle
      default: return Clock
    }
  }

  const getRecommendationColor = (recommendation: string) => {
    switch(recommendation) {
      case 'Hire': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'Reject': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'Hold': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const filteredDecisions = [...pendingDecisions, ...recentDecisions].filter(decision => {
    const matchesSearch = decision.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         decision.jobPosition.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || decision.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Hiring Decisions...</p>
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
              <Link href="/recruitment" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Recruitment</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Hiring Decisions</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Manage hiring decisions and onboarding pipeline</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </button>
              <button 
                onClick={() => alert('Decision making functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Make Decision
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Onboarding Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Paperwork Pending</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{onboardingPipeline.paperworkPending}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Orientation Scheduled</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{onboardingPipeline.orientationScheduled}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Ready to Start</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{onboardingPipeline.readyToStart}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Onboarding Complete</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{onboardingPipeline.onboardingComplete}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Pending Decisions */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Pending Decisions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Candidate</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Position</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interview Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rating</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Recommendation</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {pendingDecisions.map((decision) => (
                  <tr key={decision.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {decision.candidateName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900 dark:text-white">{decision.candidateName}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">{decision.experience} experience</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{decision.jobPosition}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Interviewer: {decision.interviewer}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{decision.interviewDate}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Score: {decision.interviewScore}/100</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{decision.rating}/5</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRecommendationColor(decision.recommendation)}`}>
                          {decision.recommendation}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{decision.confidenceLevel}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => confirm(`Hire ${decision.candidateName}?`) && alert(`${decision.candidateName} hired successfully`)}
                          className="p-1 text-green-600 hover:text-green-700 transition-colors"
                          title="Hire"
                        >
                          <UserCheck className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => confirm(`Reject ${decision.candidateName}?`) && alert(`${decision.candidateName} rejected`)}
                          className="p-1 text-red-600 hover:text-red-700 transition-colors"
                          title="Reject"
                        >
                          <UserX className="w-4 h-4" />
                        </button>
                        <Link href={`/recruitment/applications/${decision.id}`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="View Details">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button 
                          onClick={() => alert(`More options for ${decision.candidateName}`)}
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                          title="More"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Decisions */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Decisions</h3>
          <div className="space-y-3">
            {recentDecisions.map((decision) => {
              const StatusIcon = getStatusIcon(decision.status)
              return (
                <div key={decision.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {decision.candidateName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-slate-900 dark:text-white">{decision.candidateName}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(decision.status)}`}>
                          {decision.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{decision.jobPosition} • {decision.decisionDate}</p>
                      {decision.status === 'hired' && (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Salary: ₹{decision.salary?.toLocaleString()} • Start: {decision.startDate}</p>
                      )}
                      {decision.status === 'rejected' && (
                        <p className="text-sm text-slate-500 dark:text-slate-400">Reason: {decision.reason}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{decision.rating}/5</span>
                    </div>
                    <Link href={`/recruitment/applications/${decision.id}`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="View Details">
                      <Eye className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search decisions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
              
              <select 
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {dateRanges.map((date) => (
                  <option key={date.value} value={date.value}>{date.label}</option>
                ))}
              </select>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
