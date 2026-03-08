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
  UserMinus,
  Save,
  Printer,
  Share2,
  Copy,
  CheckCircle2
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function OfferLettersPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  
  const [offers, setOffers] = useState([
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma',
      position: 'Senior Optometrist',
      department: 'Optometry',
      location: 'Mumbai Central',
      startDate: '2024-02-15',
      salary: 450000,
      totalCTC: 662000,
      status: 'draft',
      createdDate: '2024-01-22',
      createdBy: 'HR Manager',
      candidateEmail: 'priya.sharma@email.com',
      candidatePhone: '+91 98765 43210',
      reportingManager: 'Dr. Sarah Johnson',
      probationPeriod: '6 months',
      noticePeriod: '30 days',
      benefits: ['Health Insurance', 'PF', 'ESI', 'Gratuity']
    },
    {
      id: 2,
      candidateName: 'Rajesh Kumar',
      position: 'Store Manager',
      department: 'Management',
      location: 'Delhi Central',
      startDate: '2024-02-20',
      salary: 550000,
      totalCTC: 750000,
      status: 'sent',
      createdDate: '2024-01-20',
      createdBy: 'HR Manager',
      candidateEmail: 'rajesh.kumar@email.com',
      candidatePhone: '+91 98765 43211',
      reportingManager: 'Mr. Rajesh Kumar',
      probationPeriod: '6 months',
      noticePeriod: '30 days',
      benefits: ['Health Insurance', 'PF', 'ESI', 'Gratuity']
    },
    {
      id: 3,
      candidateName: 'Anjali Patel',
      position: 'Lab Technician',
      department: 'Lab',
      location: 'Bangalore Central',
      startDate: '2024-02-10',
      salary: 350000,
      totalCTC: 450000,
      status: 'accepted',
      createdDate: '2024-01-18',
      createdBy: 'HR Manager',
      candidateEmail: 'anjali.patel@email.com',
      candidatePhone: '+91 98765 43212',
      reportingManager: 'Dr. Michael Chen',
      probationPeriod: '6 months',
      noticePeriod: '30 days',
      benefits: ['Health Insurance', 'PF', 'ESI', 'Gratuity']
    },
    {
      id: 4,
      candidateName: 'Vikram Singh',
      position: 'Sales Executive',
      department: 'Sales',
      location: 'Chennai Central',
      startDate: '2024-02-05',
      salary: 400000,
      totalCTC: 520000,
      status: 'declined',
      createdDate: '2024-01-15',
      createdBy: 'HR Manager',
      candidateEmail: 'vikram.singh@email.com',
      candidatePhone: '+91 98765 43213',
      reportingManager: 'Ms. Lisa Wang',
      probationPeriod: '6 months',
      noticePeriod: '30 days',
      benefits: ['Health Insurance', 'PF', 'ESI', 'Gratuity']
    }
  ])

  const [statuses] = useState([
    { value: 'all', label: 'All Status' },
    { value: 'draft', label: 'Draft' },
    { value: 'sent', label: 'Sent' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'declined', label: 'Declined' },
    { value: 'expired', label: 'Expired' }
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
      case 'draft': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      case 'sent': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'accepted': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'declined': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'expired': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'draft': return FileText
      case 'sent': return Send
      case 'accepted': return CheckCircle
      case 'declined': return XCircle
      case 'expired': return Clock
      default: return FileText
    }
  }

  const filteredOffers = offers.filter(offer => {
    const matchesSearch = offer.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         offer.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         toDeptValue(offer.department).toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || offer.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Offer Letters...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-green-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Offer Letters</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Generate and manage offer letters</p>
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
                onClick={() => alert('Generate offer functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Generate Offer
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Offer Letters Table */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Candidate</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Compensation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Start Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredOffers.map((offer) => {
                  const StatusIcon = getStatusIcon(offer.status)
                  return (
                    <tr key={offer.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {offer.candidateName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-900 dark:text-white">{offer.candidateName}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">{toDeptValue(offer.department)} • {offer.location}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">{offer.candidateEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900 dark:text-white">{offer.position}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Reports to: {offer.reportingManager}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Created: {offer.createdDate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900 dark:text-white">₹{offer.salary.toLocaleString()}/year</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">CTC: ₹{offer.totalCTC.toLocaleString()}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Probation: {offer.probationPeriod}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900 dark:text-white">{offer.startDate}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">Notice: {offer.noticePeriod}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <StatusIcon className="w-4 h-4" />
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(offer.status)}`}>
                            {offer.status.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => alert(`Viewing offer for ${offer.candidateName}`)}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="View Offer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => alert(`Editing offer for ${offer.candidateName}`)}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => confirm(`Send offer to ${offer.candidateEmail}?`) && alert('Offer sent successfully')}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Send"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => alert('Downloading offer letter...')}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => window.print()}
                            className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                            title="Print"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => alert(`More options for ${offer.candidateName}`)}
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

        {/* Filters and Search */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search offer letters..."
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

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Showing {filteredOffers.length} of {offers.length} offer letters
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
