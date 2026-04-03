'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ChevronRight,
  Download,
  RefreshCw,
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  CheckCircle,
  Clock,
  Award,
  Target,
  PieChart,
  Activity,
  FileText,
  Building2,
  MapPin,
  Star,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function RecruitmentAnalyticsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('month')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  
  const [keyMetrics] = useState({
    jobPostings: 15,
    totalApplications: 120,
    interviewSuccessRate: 65,
    hiringSuccessRate: 25
  })

  const [recruitmentFunnel] = useState({
    applications: 120,
    screening: 80,
    interview: 52,
    hired: 13,
    conversionRates: {
      screening: 67,
      interview: 43,
      hired: 11
    }
  })

  const [timeToHire] = useState({
    average: 18,
    fastest: 5,
    slowest: 35,
    industryAverage: 25
  })

  const [sourceEffectiveness] = useState([
    {
      source: 'Company Website',
      percentage: 45,
      applications: 54,
      hires: 8,
      conversionRate: 14.8
    },
    {
      source: 'Job Portals',
      percentage: 30,
      applications: 36,
      hires: 3,
      conversionRate: 8.3
    },
    {
      source: 'Referrals',
      percentage: 15,
      applications: 18,
      hires: 2,
      conversionRate: 11.1
    },
    {
      source: 'Social Media',
      percentage: 10,
      applications: 12,
      hires: 0,
      conversionRate: 0
    }
  ])

  const [departmentAnalysis] = useState([
    {
      department: 'Optometry',
      postings: 8,
      applications: 45,
      hires: 6,
      conversionRate: 13.3
    },
    {
      department: 'Sales',
      postings: 4,
      applications: 35,
      hires: 4,
      conversionRate: 11.4
    },
    {
      department: 'Lab',
      postings: 2,
      applications: 25,
      hires: 2,
      conversionRate: 8.0
    },
    {
      department: 'Management',
      postings: 1,
      applications: 15,
      hires: 1,
      conversionRate: 6.7
    }
  ])

  const [monthlyTrends] = useState([
    { month: 'Jan', applications: 45, interviews: 28, hires: 8 },
    { month: 'Feb', applications: 52, interviews: 32, hires: 10 },
    { month: 'Mar', applications: 38, interviews: 25, hires: 6 },
    { month: 'Apr', applications: 41, interviews: 28, hires: 7 },
    { month: 'May', applications: 48, interviews: 30, hires: 9 },
    { month: 'Jun', applications: 55, interviews: 35, hires: 12 }
  ])

  const [topPerformers] = useState([
    {
      name: 'Dr. Sarah Johnson',
      department: 'Optometry',
      interviews: 15,
      hires: 8,
      successRate: 53.3
    },
    {
      name: 'Mr. Rajesh Kumar',
      department: 'Management',
      interviews: 12,
      hires: 6,
      successRate: 50.0
    },
    {
      name: 'Ms. Priya Sharma',
      department: 'HR',
      interviews: 18,
      hires: 7,
      successRate: 38.9
    }
  ])

  const [departments] = useState([
    { value: 'all', label: 'All Departments' },
    { value: 'optometry', label: 'Optometry' },
    { value: 'sales', label: 'Sales' },
    { value: 'lab', label: 'Lab' },
    { value: 'management', label: 'Management' },
    { value: 'hr', label: 'HR' }
  ])

  const [timeRanges] = useState([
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

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <ArrowUp className="w-4 h-4 text-green-500" />
    if (current < previous) return <ArrowDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-slate-500" />
  }

  const getTrendColor = (current: number, previous: number) => {
    if (current > previous) return 'text-green-600'
    if (current < previous) return 'text-red-600'
    return 'text-slate-600'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Analytics...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Recruitment Analytics</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Comprehensive recruitment insights and reporting</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {timeRanges.map((range) => (
                  <option key={range.value} value={range.value}>{range.label}</option>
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
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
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
                <p className="text-sm text-slate-600 dark:text-slate-400">Job Postings</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{keyMetrics.jobPostings}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Total Applications</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{keyMetrics.totalApplications}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Interview Success Rate</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{keyMetrics.interviewSuccessRate}%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Hiring Success Rate</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{keyMetrics.hiringSuccessRate}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recruitment Funnel */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recruitment Funnel</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Applications</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.applications} candidates</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{recruitmentFunnel.applications}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">100%</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Screening</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.screening} candidates</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{recruitmentFunnel.screening}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.conversionRates.screening}%</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Interview</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.interview} candidates</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{recruitmentFunnel.interview}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.conversionRates.interview}%</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">Hired</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.hired} candidates</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{recruitmentFunnel.hired}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{recruitmentFunnel.conversionRates.hired}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Time to Hire Analysis */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Time to Hire Analysis</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">Average Time to Hire</span>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">{timeToHire.average} days</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">Fastest Hire</span>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">{timeToHire.fastest} days</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-red-600" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">Slowest Hire</span>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">{timeToHire.slowest} days</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <BarChart3 className="w-5 h-5 text-slate-600" />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">Industry Average</span>
                </div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">{timeToHire.industryAverage} days</span>
              </div>
            </div>
          </div>

          {/* Source Effectiveness */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Source Effectiveness</h3>
            <div className="space-y-3">
              {sourceEffectiveness.map((source, index) => (
                <div key={index} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{source.source}</span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">{source.percentage}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{source.applications} applications</span>
                    <span>{source.hires} hires</span>
                    <span>{source.conversionRate}% conversion</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Analysis */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Department-wise Analysis</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Department</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Postings</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Applications</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Hires</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Conversion Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {departmentAnalysis.map((dept, index) => (
                  <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{toDeptValue(dept.department)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{dept.postings}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{dept.applications}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{dept.hires}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{dept.conversionRate}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Monthly Trends</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Month</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Applications</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interviews</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Hires</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {monthlyTrends.map((trend, index) => (
                  <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{trend.month}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{trend.applications}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{trend.interviews}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-slate-900 dark:text-white">{trend.hires}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(trend.hires, index > 0 ? monthlyTrends[index - 1].hires : 0)}
                        <span className={`text-sm ${getTrendColor(trend.hires, index > 0 ? monthlyTrends[index - 1].hires : 0)}`}>
                          {index > 0 ? 
                            `${trend.hires - monthlyTrends[index - 1].hires > 0 ? '+' : ''}${trend.hires - monthlyTrends[index - 1].hires}` : 
                            '0'
                          }
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Top Interviewers</h3>
          <div className="space-y-3">
            {topPerformers.map((performer, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {performer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{performer.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{toDeptValue(performer.department)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Interviews</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{performer.interviews}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Hires</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{performer.hires}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Success Rate</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{performer.successRate}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
