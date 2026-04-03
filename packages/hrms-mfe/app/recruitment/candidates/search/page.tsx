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
  Trash2,
  User,
  Target,
  BarChart3,
  Sliders,
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

interface SearchCandidateRow {
  id: number
  name: string
  email: string
  phone: string
  location: string
  experience: string
  skills: string[]
  education: string
  availability: string
  expectedSalary: number
  status: string
  source: string
  lastActive: string
  rating: number
  profileCompleteness: number
  resume: string
  linkedin: string
  portfolio: string
}

export default function CandidateSearchPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [advancedSearch, setAdvancedSearch] = useState(false)
  const [filters, setFilters] = useState({
    experience: '',
    location: '',
    skills: '',
    education: '',
    availability: '',
    salaryRange: { min: '', max: '' },
    status: 'all',
    source: 'all',
    dateRange: 'all'
  })
  
  const [candidates, setCandidates] = useState<SearchCandidateRow[]>([
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 98765 43210',
      location: 'Mumbai',
      experience: '5 years',
      skills: ['Optometry', 'Clinical Skills', 'Patient Care', 'Equipment Handling'],
      education: 'B.Optom, M.Optom',
      availability: 'Immediate',
      expectedSalary: 550000,
      status: 'available',
      source: 'Company Website',
      lastActive: '2 hours ago',
      rating: 4.8,
      profileCompleteness: 95,
      resume: 'resume.pdf',
      linkedin: 'linkedin.com/in/priyasharma',
      portfolio: 'priyasharma.com'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98765 43211',
      location: 'Delhi',
      experience: '7 years',
      skills: ['Management', 'Leadership', 'Sales', 'Team Building'],
      education: 'MBA, B.Com',
      availability: '2 weeks',
      expectedSalary: 650000,
      status: 'available',
      source: 'Job Portal',
      lastActive: '1 day ago',
      rating: 4.6,
      profileCompleteness: 88,
      resume: 'resume.pdf',
      linkedin: 'linkedin.com/in/rajeshkumar',
      portfolio: 'rajeshkumar.com'
    },
    {
      id: 3,
      name: 'Anjali Patel',
      email: 'anjali.patel@email.com',
      phone: '+91 98765 43212',
      location: 'Bangalore',
      experience: '3 years',
      skills: ['Lab Technician', 'Quality Control', 'Equipment Maintenance', 'Data Analysis'],
      education: 'B.Sc, Lab Technician Certification',
      availability: 'Immediate',
      expectedSalary: 400000,
      status: 'available',
      source: 'Referral',
      lastActive: '3 hours ago',
      rating: 4.4,
      profileCompleteness: 92,
      resume: 'resume.pdf',
      linkedin: 'linkedin.com/in/anjalipatel',
      portfolio: 'anjalipatel.com'
    },
    {
      id: 4,
      name: 'Vikram Singh',
      email: 'vikram.singh@email.com',
      phone: '+91 98765 43213',
      location: 'Chennai',
      experience: '4 years',
      skills: ['Sales', 'Customer Relations', 'Negotiation', 'Market Analysis'],
      education: 'BBA, Sales Certification',
      availability: '1 week',
      expectedSalary: 450000,
      status: 'available',
      source: 'Social Media',
      lastActive: '5 hours ago',
      rating: 4.5,
      profileCompleteness: 85,
      resume: 'resume.pdf',
      linkedin: 'linkedin.com/in/vikramsingh',
      portfolio: 'vikramsingh.com'
    },
    {
      id: 5,
      name: 'Meera Reddy',
      email: 'meera.reddy@email.com',
      phone: '+91 98765 43214',
      location: 'Mumbai',
      experience: '6 years',
      skills: ['HR Management', 'Recruitment', 'Employee Relations', 'Training'],
      education: 'MBA HR, B.Com',
      availability: '1 month',
      expectedSalary: 700000,
      status: 'available',
      source: 'Company Website',
      lastActive: '1 day ago',
      rating: 4.2,
      profileCompleteness: 90,
      resume: 'resume.pdf',
      linkedin: 'linkedin.com/in/meerareddy',
      portfolio: 'meerareddy.com'
    }
  ])

  const [searchResults, setSearchResults] = useState<SearchCandidateRow[]>([])
  const [totalResults, setTotalResults] = useState(0)

  const [locations] = useState([
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata', 'Ahmedabad'
  ])

  const [skills] = useState([
    'Optometry', 'Management', 'Sales', 'Lab Technician', 'HR', 'Finance', 'Technology', 'Marketing'
  ])

  const [educationLevels] = useState([
    'High School', 'Diploma', 'Bachelor\'s', 'Master\'s', 'PhD', 'Certification'
  ])

  const [availabilityOptions] = useState([
    'Immediate', '1 week', '2 weeks', '1 month', '2 months', '3 months'
  ])

  const [statuses] = useState([
    { value: 'all', label: 'All Status' },
    { value: 'available', label: 'Available' },
    { value: 'employed', label: 'Employed' },
    { value: 'not-looking', label: 'Not Looking' }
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
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    performSearch()
  }, [searchTerm, filters])

  const performSearch = () => {
    let results = candidates

    // Text search
    if (searchTerm) {
      results = results.filter(candidate => 
        candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
        candidate.education.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by experience
    if (filters.experience) {
      results = results.filter(candidate => 
        candidate.experience.includes(filters.experience)
      )
    }

    // Filter by location
    if (filters.location) {
      results = results.filter(candidate => 
        candidate.location.toLowerCase() === filters.location.toLowerCase()
      )
    }

    // Filter by skills
    if (filters.skills) {
      results = results.filter(candidate => 
        candidate.skills.some(skill => 
          skill.toLowerCase().includes(filters.skills.toLowerCase())
        )
      )
    }

    // Filter by education
    if (filters.education) {
      results = results.filter(candidate => 
        candidate.education.toLowerCase().includes(filters.education.toLowerCase())
      )
    }

    // Filter by availability
    if (filters.availability) {
      results = results.filter(candidate => 
        candidate.availability === filters.availability
      )
    }

    // Filter by salary range
    if (filters.salaryRange.min) {
      results = results.filter(candidate => 
        candidate.expectedSalary >= parseInt(filters.salaryRange.min)
      )
    }
    if (filters.salaryRange.max) {
      results = results.filter(candidate => 
        candidate.expectedSalary <= parseInt(filters.salaryRange.max)
      )
    }

    // Filter by status
    if (filters.status !== 'all') {
      results = results.filter(candidate => 
        candidate.status === filters.status
      )
    }

    // Filter by source
    if (filters.source !== 'all') {
      results = results.filter(candidate => 
        candidate.source.toLowerCase().replace(' ', '-') === filters.source
      )
    }

    setSearchResults(results)
    setTotalResults(results.length)
  }

  const clearFilters = () => {
    setFilters({
      experience: '',
      location: '',
      skills: '',
      education: '',
      availability: '',
      salaryRange: { min: '', max: '' },
      status: 'all',
      source: 'all',
      dateRange: 'all'
    })
    setSearchTerm('')
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'available': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'employed': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'not-looking': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Candidate Search...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Candidate Search</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Find and discover talent</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setAdvancedSearch(!advancedSearch)}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Sliders className="w-4 h-4" />
                {advancedSearch ? 'Simple Search' : 'Advanced Search'}
              </button>
              <button 
                onClick={() => alert('Export functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
              <button 
                onClick={() => alert('Add candidate functionality will be implemented')}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Candidate
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search Bar */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search candidates by name, skills, education..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={clearFilters}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear Filters
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Search Filters */}
        {advancedSearch && (
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Advanced Search Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Experience</label>
                <select
                  value={filters.experience}
                  onChange={(e) => setFilters(prev => ({ ...prev, experience: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="">Any Experience</option>
                  <option value="0-1">0-1 years</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-10">5-10 years</option>
                  <option value="10+">10+ years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="">Any Location</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Skills</label>
                <input
                  type="text"
                  value={filters.skills}
                  onChange={(e) => setFilters(prev => ({ ...prev, skills: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="e.g., Optometry, Management"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Education</label>
                <select
                  value={filters.education}
                  onChange={(e) => setFilters(prev => ({ ...prev, education: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="">Any Education</option>
                  {educationLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Availability</label>
                <select
                  value={filters.availability}
                  onChange={(e) => setFilters(prev => ({ ...prev, availability: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="">Any Availability</option>
                  {availabilityOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  {statuses.map((status) => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Salary Range (Min)</label>
                <input
                  type="number"
                  value={filters.salaryRange.min}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    salaryRange: { ...prev.salaryRange, min: e.target.value }
                  }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Min salary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Salary Range (Max)</label>
                <input
                  type="number"
                  value={filters.salaryRange.max}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    salaryRange: { ...prev.salaryRange, max: e.target.value }
                  }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Max salary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Source</label>
                <select
                  value={filters.source}
                  onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  {sources.map((source) => (
                    <option key={source.value} value={source.value}>{source.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Search Results</h3>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {totalResults} candidates found
            </div>
          </div>

          {searchResults.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400">No candidates found matching your search criteria</p>
              <button 
                onClick={clearFilters}
                className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {searchResults.map((candidate) => (
                <div key={candidate.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-slate-900 dark:text-white">{candidate.name}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(candidate.status)}`}>
                          {candidate.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{candidate.email} • {candidate.phone}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{candidate.location} • {candidate.experience} • ₹{candidate.expectedSalary.toLocaleString()}</p>
                      <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                        <span>Skills: {candidate.skills.slice(0, 3).join(', ')}</span>
                        <span>Education: {candidate.education}</span>
                        <span>Availability: {candidate.availability}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right mr-4">
                      <div className="flex items-center space-x-1 mb-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{candidate.rating}/5</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {candidate.profileCompleteness}% complete
                      </div>
                    </div>
                    <Link href={`/recruitment/applications/${candidate.id}`} className="p-2 text-slate-400 hover:text-slate-600 transition-colors" title="View Profile">
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button 
                      onClick={() => window.location.href = `mailto:${candidate.email}`}
                      className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                      title="Contact"
                    >
                      <Mail className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => confirm(`Add ${candidate.name} to recruitment pipeline?`) && alert('Candidate added to pipeline')}
                      className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                      title="Add to Pipeline"
                    >
                      <UserCheck className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => alert(`More options for ${candidate.name}`)}
                      className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                      title="More"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {searchResults.length > 0 && (
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600 dark:text-slate-400">
              Showing {searchResults.length} of {totalResults} candidates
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
        )}
      </div>
    </div>
  )
}
