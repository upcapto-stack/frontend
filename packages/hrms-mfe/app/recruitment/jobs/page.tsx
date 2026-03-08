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
  MapPin,
  Building2,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  ChevronRight,
  Download,
  RefreshCw,
  FileText,
  Award,
  TrendingUp,
  ArrowRight,
  Settings,
  Trash2,
  Copy,
  ExternalLink
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function JobPostingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [locationFilter, setLocationFilter] = useState('all')
  
  const [jobPostings, setJobPostings] = useState([
    {
      id: 1,
      title: 'Senior Optometrist',
      department: 'Optometry',
      location: 'Mumbai',
      jobType: 'Full-time',
      experience: '3-5 years',
      salaryRange: '₹4,00,000 - ₹6,00,000',
      postedDate: '2024-01-15',
      deadline: '2024-02-15',
      status: 'active',
      applications: 15,
      interviews: 8,
      hired: 0,
      postedBy: 'HR Manager',
      maxApplications: 50,
      interviewRounds: 2
    },
    {
      id: 2,
      title: 'Store Manager',
      department: 'Management',
      location: 'Delhi',
      jobType: 'Full-time',
      experience: '5-7 years',
      salaryRange: '₹5,00,000 - ₹7,00,000',
      postedDate: '2024-01-10',
      deadline: '2024-02-10',
      status: 'active',
      applications: 12,
      interviews: 6,
      hired: 0,
      postedBy: 'HR Manager',
      maxApplications: 30,
      interviewRounds: 3
    },
    {
      id: 3,
      title: 'Lab Technician',
      department: 'Lab',
      location: 'Bangalore',
      jobType: 'Full-time',
      experience: '2-4 years',
      salaryRange: '₹3,00,000 - ₹4,50,000',
      postedDate: '2024-01-05',
      deadline: '2024-02-05',
      status: 'active',
      applications: 8,
      interviews: 4,
      hired: 0,
      postedBy: 'HR Manager',
      maxApplications: 25,
      interviewRounds: 2
    },
    {
      id: 4,
      title: 'Sales Executive',
      department: 'Sales',
      location: 'Chennai',
      jobType: 'Full-time',
      experience: '1-3 years',
      salaryRange: '₹2,50,000 - ₹4,00,000',
      postedDate: '2024-01-01',
      deadline: '2024-01-31',
      status: 'active',
      applications: 20,
      interviews: 10,
      hired: 2,
      postedBy: 'HR Manager',
      maxApplications: 40,
      interviewRounds: 2
    },
    {
      id: 5,
      title: 'HR Manager',
      department: 'HR',
      location: 'Mumbai',
      jobType: 'Full-time',
      experience: '5-8 years',
      salaryRange: '₹6,00,000 - ₹8,00,000',
      postedDate: '2023-12-15',
      deadline: '2024-01-15',
      status: 'closed',
      applications: 25,
      interviews: 12,
      hired: 1,
      postedBy: 'HR Manager',
      maxApplications: 30,
      interviewRounds: 3
    },
    {
      id: 6,
      title: 'Customer Service Rep',
      department: 'Support',
      location: 'Pune',
      jobType: 'Full-time',
      experience: '1-2 years',
      salaryRange: '₹2,00,000 - ₹3,50,000',
      postedDate: '2023-12-10',
      deadline: '2024-01-10',
      status: 'closed',
      applications: 18,
      interviews: 8,
      hired: 1,
      postedBy: 'HR Manager',
      maxApplications: 25,
      interviewRounds: 2
    }
  ])

  const [departments] = useState([
    { value: 'all', label: 'All Departments' },
    { value: 'optometry', label: 'Optometry' },
    { value: 'management', label: 'Management' },
    { value: 'lab', label: 'Lab' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'HR' },
    { value: 'support', label: 'Support' }
  ])

  const [locations] = useState([
    { value: 'all', label: 'All Locations' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'chennai', label: 'Chennai' },
    { value: 'pune', label: 'Pune' }
  ])

  const [statuses] = useState([
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'closed', label: 'Closed' },
    { value: 'draft', label: 'Draft' },
    { value: 'expired', label: 'Expired' }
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
      case 'closed': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      case 'draft': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'expired': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const filteredJobs = jobPostings.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         toDeptValue(job.department).toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter
    const matchesDepartment = departmentFilter === 'all' || toDeptValue(job.department).toLowerCase() === departmentFilter
    const matchesLocation = locationFilter === 'all' || job.location.toLowerCase() === locationFilter
    
    return matchesSearch && matchesStatus && matchesDepartment && matchesLocation
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Job Postings...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Job Postings</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Manage job postings and openings</p>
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
              <Link href="/recruitment/jobs/create" className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Create Job Posting
              </Link>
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
                  placeholder="Search job postings..."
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
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept.value} value={dept.value}>{dept.label}</option>
                ))}
              </select>
              
              <select 
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {locations.map((location) => (
                  <option key={location.value} value={location.value}>{location.label}</option>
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

        {/* Job Postings Table */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <input type="checkbox" className="rounded border-slate-300 dark:border-slate-600" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Job Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Posted</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Applications</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input type="checkbox" className="rounded border-slate-300 dark:border-slate-600" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">{job.title}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{job.jobType} • {job.experience}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{job.salaryRange}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-900 dark:text-white">{toDeptValue(job.department)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-900 dark:text-white">{job.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{job.postedDate}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">by {job.postedBy}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{job.applications} applications</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{job.interviews} interviews</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{job.hired} hired</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(job.status)}`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Link href={`/recruitment/jobs/${job.id}`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link href={`/recruitment/jobs/${job.id}/edit`} className="p-1 text-slate-400 hover:text-slate-600 transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button 
                          onClick={() => alert(`Copying job posting: ${job.title}`)}
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                          title="Copy"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => window.open(`/recruitment/jobs/${job.id}`, '_blank')}
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                          title="External Link"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>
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

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Showing {filteredJobs.length} of {jobPostings.length} job postings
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
