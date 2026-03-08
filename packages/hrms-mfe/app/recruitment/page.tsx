'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  UserPlus, 
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Building2,
  ChevronRight,
  Download,
  RefreshCw,
  FileText,
  Award,
  TrendingUp,
  BarChart3,
  Target,
  AlertCircle,
  CheckCircle2,
  UserCheck,
  CalendarDays,
  Briefcase,
  GraduationCap,
  Star,
  MessageSquare,
  Settings,
  ArrowRight,
  Activity,
  Zap
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function RecruitmentDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  
  const [stats, setStats] = useState({
    activeJobPostings: 12,
    appliedCandidates: 45,
    interviewedThisMonth: 28,
    hiredThisMonth: 8,
    pendingInterviews: 3,
    pendingScreening: 5,
    expiringPostings: 2,
    successRate: 67.5,
    avgTimeToHire: 18,
    totalApplications: 156
  })

  const [recentActivities] = useState([
    { 
      id: 1, 
      type: 'application', 
      message: 'New application received for "Senior Optometrist"', 
      time: '2 hours ago',
      status: 'new',
      candidate: 'Dr. Priya Sharma',
      position: 'Senior Optometrist'
    },
    { 
      id: 2, 
      type: 'interview', 
      message: 'Interview scheduled for "Store Manager"', 
      time: 'Tomorrow 10:00 AM',
      status: 'scheduled',
      candidate: 'Rajesh Kumar',
      position: 'Store Manager'
    },
    { 
      id: 3, 
      type: 'posting', 
      message: 'Job posting "Lab Technician" published', 
      time: '1 day ago',
      status: 'published',
      candidate: null,
      position: 'Lab Technician'
    },
    { 
      id: 4, 
      type: 'hire', 
      message: 'Candidate "John Doe" hired for "Sales Executive"', 
      time: '2 days ago',
      status: 'hired',
      candidate: 'John Doe',
      position: 'Sales Executive'
    }
  ])

  const [urgentTasks] = useState([
    { id: 1, type: 'feedback', message: '3 interviews pending feedback', priority: 'high' },
    { id: 2, type: 'screening', message: '5 applications need initial screening', priority: 'medium' },
    { id: 3, type: 'expiring', message: '2 job postings expiring in 3 days', priority: 'high' }
  ])

  const [jobPostings] = useState([
    {
      id: 1,
      title: 'Senior Optometrist',
      department: 'Optometry',
      location: 'Mumbai',
      postedDate: '2 days ago',
      status: 'active',
      applications: 15,
      interviews: 8,
      hired: 0
    },
    {
      id: 2,
      title: 'Store Manager',
      department: 'Management',
      location: 'Delhi',
      postedDate: '1 week ago',
      status: 'active',
      applications: 12,
      interviews: 6,
      hired: 0
    },
    {
      id: 3,
      title: 'Lab Technician',
      department: 'Lab',
      location: 'Bangalore',
      postedDate: '2 weeks ago',
      status: 'active',
      applications: 8,
      interviews: 4,
      hired: 0
    },
    {
      id: 4,
      title: 'Sales Executive',
      department: 'Sales',
      location: 'Chennai',
      postedDate: '3 weeks ago',
      status: 'active',
      applications: 20,
      interviews: 10,
      hired: 2
    }
  ])

  const [candidates] = useState([
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      position: 'Senior Optometrist',
      appliedDate: '2 hours ago',
      status: 'new',
      experience: '5 years',
      rating: 4.8,
      location: 'Mumbai'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      position: 'Store Manager',
      appliedDate: '1 day ago',
      status: 'screening',
      experience: '7 years',
      rating: 4.6,
      location: 'Delhi'
    },
    {
      id: 3,
      name: 'Anjali Patel',
      position: 'Lab Technician',
      appliedDate: '2 days ago',
      status: 'interview',
      experience: '3 years',
      rating: 4.4,
      location: 'Bangalore'
    }
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'new': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'screening': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'interview': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      case 'hired': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'published': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'scheduled': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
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
          <p className="text-slate-600 dark:text-slate-400">Loading Recruitment Dashboard...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Recruitment Dashboard</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Complete hiring pipeline and candidate management</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => alert('Export functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
              <Link href="/recruitment/jobs/create" className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
                <Plus className="w-4 h-4" />
                Create Job Posting
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Active Job Postings</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{stats.activeJobPostings}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Applied Candidates</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{stats.appliedCandidates}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Interviewed This Month</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{stats.interviewedThisMonth}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Hired This Month</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{stats.hiredThisMonth}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/recruitment/jobs/create" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <Plus className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Create Job Posting</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Post new job openings</p>
              </div>
            </Link>
            
            <Link href="/recruitment/applications" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">View Applications</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Review candidate applications</p>
              </div>
            </Link>
            
            <Link href="/recruitment/interviews/schedule" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Schedule Interview</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Set up candidate interviews</p>
              </div>
            </Link>
            
            <Link href="/recruitment/analytics" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Generate Reports</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">View recruitment analytics</p>
              </div>
            </Link>
            
            <Link href="/recruitment/candidates/search" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Search Candidates</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Find specific candidates</p>
              </div>
            </Link>
            
            <Link href="/recruitment/settings" className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-900/20 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Recruitment Settings</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Configure recruitment process</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Activity className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.message}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Urgent Tasks */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Urgent Tasks</h3>
            <div className="space-y-3">
              {urgentTasks.map((task) => (
                <div key={task.id} className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{task.message}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Job Postings Overview */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Active Job Postings</h3>
            <Link href="/recruitment/jobs" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Job Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Department</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Location</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Applications</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {jobPostings.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{job.title}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Posted {job.postedDate}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{toDeptValue(job.department)}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{job.location}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{job.applications} applications</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{job.interviews} interviews</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(job.status)}`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Link href={`/recruitment/jobs/${job.id}`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link href={`/recruitment/jobs/${job.id}/edit`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button 
                          onClick={() => alert(`More options for ${job.title}`)}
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
      </div>
    </div>
  )
}