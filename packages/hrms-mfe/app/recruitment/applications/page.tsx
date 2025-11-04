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
  Trash2
} from 'lucide-react'

export default function ApplicationsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [jobFilter, setJobFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  
  const [applications, setApplications] = useState([
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma',
      jobApplied: 'Senior Optometrist',
      appliedDate: '2024-01-15',
      status: 'new',
      experience: '5 years',
      rating: 4.8,
      location: 'Mumbai',
      email: 'priya.sharma@email.com',
      phone: '+91 98765 43210',
      source: 'Company Website',
      resume: 'resume.pdf',
      coverLetter: 'cover_letter.pdf',
      expectedSalary: 550000,
      noticePeriod: '30 days',
      availability: 'Immediate'
    },
    {
      id: 2,
      candidateName: 'Rajesh Kumar',
      jobApplied: 'Store Manager',
      appliedDate: '2024-01-14',
      status: 'screening',
      experience: '7 years',
      rating: 4.6,
      location: 'Delhi',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98765 43211',
      source: 'Job Portal',
      resume: 'resume.pdf',
      coverLetter: 'cover_letter.pdf',
      expectedSalary: 650000,
      noticePeriod: '45 days',
      availability: '2 weeks'
    },
    {
      id: 3,
      candidateName: 'Anjali Patel',
      jobApplied: 'Lab Technician',
      appliedDate: '2024-01-13',
      status: 'interview',
      experience: '3 years',
      rating: 4.4,
      location: 'Bangalore',
      email: 'anjali.patel@email.com',
      phone: '+91 98765 43212',
      source: 'Referral',
      resume: 'resume.pdf',
      coverLetter: 'cover_letter.pdf',
      expectedSalary: 400000,
      noticePeriod: '30 days',
      availability: 'Immediate'
    },
    {
      id: 4,
      candidateName: 'Vikram Singh',
      jobApplied: 'Sales Executive',
      appliedDate: '2024-01-12',
      status: 'interview',
      experience: '4 years',
      rating: 4.5,
      location: 'Chennai',
      email: 'vikram.singh@email.com',
      phone: '+91 98765 43213',
      source: 'Social Media',
      resume: 'resume.pdf',
      coverLetter: 'cover_letter.pdf',
      expectedSalary: 450000,
      noticePeriod: '30 days',
      availability: '1 week'
    },
    {
      id: 5,
      candidateName: 'Meera Reddy',
      jobApplied: 'HR Manager',
      appliedDate: '2024-01-10',
      status: 'rejected',
      experience: '6 years',
      rating: 4.2,
      location: 'Mumbai',
      email: 'meera.reddy@email.com',
      phone: '+91 98765 43214',
      source: 'Company Website',
      resume: 'resume.pdf',
      coverLetter: 'cover_letter.pdf',
      expectedSalary: 700000,
      noticePeriod: '60 days',
      availability: '1 month'
    },
    {
      id: 6,
      candidateName: 'Suresh Gupta',
      jobApplied: 'Customer Service Rep',
      appliedDate: '2024-01-08',
      status: 'hired',
      experience: '2 years',
      rating: 4.7,
      location: 'Pune',
      email: 'suresh.gupta@email.com',
      phone: '+91 98765 43215',
      source: 'Job Portal',
      resume: 'resume.pdf',
      coverLetter: 'cover_letter.pdf',
      expectedSalary: 350000,
      noticePeriod: '30 days',
      availability: 'Immediate'
    }
  ])

  const [statuses] = useState([
    { value: 'all', label: 'All Status' },
    { value: 'new', label: 'New' },
    { value: 'screening', label: 'Screening' },
    { value: 'interview', label: 'Interview' },
    { value: 'hired', label: 'Hired' },
    { value: 'rejected', label: 'Rejected' }
  ])

  const [jobs] = useState([
    { value: 'all', label: 'All Jobs' },
    { value: 'senior-optometrist', label: 'Senior Optometrist' },
    { value: 'store-manager', label: 'Store Manager' },
    { value: 'lab-technician', label: 'Lab Technician' },
    { value: 'sales-executive', label: 'Sales Executive' },
    { value: 'hr-manager', label: 'HR Manager' },
    { value: 'customer-service-rep', label: 'Customer Service Rep' }
  ])

  const [sources] = useState([
    { value: 'all', label: 'All Sources' },
    { value: 'company-website', label: 'Company Website' },
    { value: 'job-portal', label: 'Job Portal' },
    { value: 'referral', label: 'Referral' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'recruitment-agency', label: 'Recruitment Agency' }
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
      case 'new': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'screening': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'interview': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      case 'hired': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'new': return FileText
      case 'screening': return Clock
      case 'interview': return Calendar
      case 'hired': return CheckCircle
      case 'rejected': return XCircle
      default: return FileText
    }
  }

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.jobApplied.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter
    const matchesJob = jobFilter === 'all' || app.jobApplied.toLowerCase().replace(' ', '-') === jobFilter
    const matchesSource = sourceFilter === 'all' || app.source.toLowerCase().replace(' ', '-') === sourceFilter
    
    return matchesSearch && matchesStatus && matchesJob && matchesSource
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Applications...</p>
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
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Candidate Applications</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Manage candidate applications and profiles</p>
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
              <button 
                onClick={() => alert('Send Email functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Email
              </button>
              <button 
                onClick={() => alert('Send SMS functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Send SMS
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Filters and Search */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search applications..."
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
                value={jobFilter}
                onChange={(e) => setJobFilter(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {jobs.map((job) => (
                  <option key={job.value} value={job.value}>{job.label}</option>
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
              
              <select 
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {sources.map((source) => (
                  <option key={source.value} value={source.value}>{source.label}</option>
                ))}
              </select>
              
              <button 
                onClick={() => alert('Filter functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              
              <button 
                onClick={() => window.location.reload()}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <input type="checkbox" className="rounded border-slate-300 dark:border-slate-600" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Candidate Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Job Applied</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Applied Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Experience</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rating</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredApplications.map((application) => {
                  const StatusIcon = getStatusIcon(application.status)
                  return (
                    <tr key={application.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input type="checkbox" className="rounded border-slate-300 dark:border-slate-600" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {application.candidateName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-900 dark:text-white">{application.candidateName}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">{application.email}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">{application.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900 dark:text-white">{application.jobApplied}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{application.location}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Source: {application.source}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900 dark:text-white">{application.appliedDate}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Expected: ₹{application.expectedSalary.toLocaleString()}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Notice: {application.noticePeriod}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-slate-900 dark:text-white">{application.experience}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium text-slate-900 dark:text-white">{application.rating}/5</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <StatusIcon className="w-4 h-4" />
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(application.status)}`}>
                            {application.status.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <Link href={`/recruitment/applications/${application.id}`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="View Profile">
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button 
                            onClick={() => alert(`Edit ${application.candidateName}`)}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => window.location.href = `tel:${application.phone}`}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Call"
                          >
                            <Phone className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => window.location.href = `mailto:${application.email}`}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Email"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => alert(`More options for ${application.candidateName}`)}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="More"
                          >
                            <MoreHorizontal className="w-4 h-4" />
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

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Showing {filteredApplications.length} of {applications.length} applications
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => alert('Pagination will be implemented')}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Previous
            </button>
            <button 
              onClick={() => {}}
              className="px-3 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg"
            >
              1
            </button>
            <button 
              onClick={() => alert('Pagination will be implemented')}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              2
            </button>
            <button 
              onClick={() => alert('Pagination will be implemented')}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              3
            </button>
            <button 
              onClick={() => alert('Pagination will be implemented')}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
