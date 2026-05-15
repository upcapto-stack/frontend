'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
import { fetchComplianceAssignments, fetchComplianceStats } from '@/core/api'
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
  ArchiveRestore as Unarchive,
  Printer,
  Share2
} from 'lucide-react'

export default function ComplianceReportsPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [formData, setFormData] = useState({
    reportType: '',
    dateRange: { from: '', to: '' },
    policy: '',
    department: '',
    employee: ''
  })

  const [reportTypes] = useState([
    'Policy Compliance', 'Employee Compliance', 'Department Compliance', 'Overall Compliance'
  ])

  const [policies] = useState([
    'All Policies', 'POSH Policy', 'NDA Policy', 'Data Protection Policy', 'Safety Policy', 'Confidentiality Policy'
  ])

  const [departments] = useState([
    'All Departments', 'HR', 'IT', 'Finance', 'Sales', 'Marketing', 'Operations'
  ])

  const [employees] = useState([
    'All Employees', 'John D.', 'Jane S.', 'Bob W.', 'Alice M.', 'Mike R.'
  ])

  const [reportData, setReportData] = useState({
    totalEmployees: 1250,
    compliantEmployees: 1100,
    nonCompliantEmployees: 100,
    pendingCompliance: 50,
    averageComplianceRate: 88.0,
    completionRate: 92.0,
    overdueAssignments: 25,
    criticalIssues: 5,
    poshCompliance: 95.2,
    ndaCompliance: 92.8,
    dataProtectionCompliance: 90.1,
    safetyCompliance: 88.5,
    confidentialityCompliance: 85.2
  })

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        setIsLoading(true)
        const statsResponse = ({ data: await fetchComplianceStats() } as any)
        const statsResult = { success: true, data: statsResponse.data } as import('@/lib/api-utils').ApiResponse
        if (statsResult.success && statsResult.data) {
          setReportData(prev => ({ ...prev, ...statsResult.data }))
        }
      } catch (error) {
        console.error('Error fetching report data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchReportData()
  }, [])

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as object || {}),
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleGenerateReport = async () => {
    if (!formData.reportType) {
      alert('Please select a report type')
      return
    }

    setIsGenerating(true)
    
    try {
      // Fetch data based on report type
      const queryParams = new URLSearchParams()
      if (formData.dateRange.from) queryParams.append('from', formData.dateRange.from)
      if (formData.dateRange.to) queryParams.append('to', formData.dateRange.to)
      if (formData.policy && formData.policy !== 'all') queryParams.append('policy', formData.policy)
      if (formData.department && formData.department !== 'all') queryParams.append('department', formData.department)

      // Fetch assignments for the report
      const response = ({ data: await fetchComplianceAssignments(Object.fromEntries(queryParams) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success) {
        alert(`Report generated successfully! Found ${Array.isArray(result.data) ? result.data.length : 0} records.`)
      } else {
        alert('Failed to generate report')
      }
    } catch (error) {
      console.error('Error generating report:', error)
      alert('An error occurred while generating the report')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadReport = () => {
    // Download report as CSV
    const csv = [
      ['Report Type', 'Date Range', 'Policy', 'Department', 'Total Employees', 'Compliant', 'Non-Compliant', 'Pending'],
      [
        formData.reportType || 'Overall Compliance',
        `${formData.dateRange.from || 'N/A'} to ${formData.dateRange.to || 'N/A'}`,
        formData.policy || 'All',
        formData.department || 'All',
        reportData.totalEmployees,
        reportData.compliantEmployees,
        reportData.nonCompliantEmployees,
        reportData.pendingCompliance
      ]
    ].map(row => row.join(',')).join('\n')
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `compliance-report-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleEmailReport = () => {
    // Email report functionality
    const emailSubject = encodeURIComponent(`Compliance Report - ${formData.reportType || 'Overall'}`)
    const emailBody = encodeURIComponent(`Please find the compliance report attached.\n\nReport Type: ${formData.reportType || 'Overall Compliance'}\nDate Range: ${formData.dateRange.from || 'N/A'} to ${formData.dateRange.to || 'N/A'}`)
    window.location.href = `mailto:?subject=${emailSubject}&body=${emailBody}`
  }

  const handlePrintReport = () => {
    // Print report
    window.print()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Compliance Reports...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">📊 Compliance Reports</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Generate and analyze compliance reports</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={async () => {
                  setIsLoading(true)
                  const statsResponse = ({ data: await fetchComplianceStats() } as any)
                  const statsResult = { success: true, data: statsResponse.data } as import('@/lib/api-utils').ApiResponse
                  if (statsResult.success && statsResult.data) {
                    setReportData(prev => ({ ...prev, ...statsResult.data }))
                  }
                  setIsLoading(false)
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <Link href="/compliance/tracking">
                <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                  <BarChart3 className="w-4 h-4" />
                  Analytics
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Report Generation */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Report Generation</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Report Type
              </label>
              <select
                value={formData.reportType}
                onChange={(e) => handleInputChange('reportType', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                <option value="">Select report type</option>
                {reportTypes.map((type) => (
                  <option key={type} value={type.toLowerCase().replace(' ', '-')}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Date Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={formData.dateRange.from}
                  onChange={(e) => handleInputChange('dateRange.from', e.target.value)}
                  className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="From"
                />
                <input
                  type="date"
                  value={formData.dateRange.to}
                  onChange={(e) => handleInputChange('dateRange.to', e.target.value)}
                  className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="To"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Policy
              </label>
              <select
                value={formData.policy}
                onChange={(e) => handleInputChange('policy', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {policies.map((policy) => (
                  <option key={policy} value={policy.toLowerCase().replace(' ', '-')}>{policy}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept.toLowerCase().replace(' ', '-')}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Employee
              </label>
              <select
                value={formData.employee}
                onChange={(e) => handleInputChange('employee', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {employees.map((employee) => (
                  <option key={employee} value={employee.toLowerCase().replace(' ', '-')}>{employee}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-4 h-4" />
                    <span>Generate Report</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Compliance Summary Report */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Compliance Summary Report</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDownloadReport}
                className="flex items-center space-x-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button
                onClick={handleEmailReport}
                className="flex items-center space-x-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </button>
              <button
                onClick={handlePrintReport}
                className="flex items-center space-x-2 px-3 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Overall Statistics */}
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Overall Statistics</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Total Employees</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.totalEmployees.toLocaleString()}</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Compliant Employees</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.compliantEmployees.toLocaleString()} (88.0%)</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Non-Compliant Employees</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.nonCompliantEmployees.toLocaleString()} (8.0%)</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Pending Compliance</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.pendingCompliance.toLocaleString()} (4.0%)</div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Key Metrics</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Average Compliance Rate</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.averageComplianceRate}%</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Completion Rate</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.completionRate}%</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Overdue Assignments</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.overdueAssignments.toLocaleString()} (2.0%)</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <div className="text-sm text-slate-600 dark:text-slate-400">Critical Issues</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData.criticalIssues.toLocaleString()} (0.4%)</div>
                </div>
              </div>
            </div>

            {/* Policy Performance */}
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Policy Performance</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">POSH Policy</span>
                  <span className="text-sm font-bold text-green-600">{reportData.poshCompliance}% compliance rate</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">NDA Policy</span>
                  <span className="text-sm font-bold text-green-600">{reportData.ndaCompliance}% compliance rate</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Data Protection Policy</span>
                  <span className="text-sm font-bold text-green-600">{reportData.dataProtectionCompliance}% compliance rate</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Safety Policy</span>
                  <span className="text-sm font-bold text-yellow-600">{reportData.safetyCompliance}% compliance rate</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Confidentiality Policy</span>
                  <span className="text-sm font-bold text-yellow-600">{reportData.confidentialityCompliance}% compliance rate</span>
                </div>
              </div>
            </div>

            {/* Department Breakdown */}
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white mb-4">Department Breakdown</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Sales: 450 employees (36.0%)</span>
                    <span className="text-sm font-bold text-green-600">90% compliance rate</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">HR: 50 employees (4.0%)</span>
                    <span className="text-sm font-bold text-green-600">95% compliance rate</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">IT: 200 employees (16.0%)</span>
                    <span className="text-sm font-bold text-yellow-600">85% compliance rate</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Finance: 150 employees (12.0%)</span>
                    <span className="text-sm font-bold text-green-600">92% compliance rate</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Marketing: 100 employees (8.0%)</span>
                    <span className="text-sm font-bold text-yellow-600">88% compliance rate</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Operations: 300 employees (24.0%)</span>
                    <span className="text-sm font-bold text-yellow-600">87% compliance rate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
