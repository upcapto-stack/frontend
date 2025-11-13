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
  ArrowRight as ArrowRightIcon
} from 'lucide-react'

export default function ComplianceAssignmentPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAssigning, setIsAssigning] = useState(false)
  const [formData, setFormData] = useState({
    policy: '',
    selectionMethod: '',
    department: '',
    role: '',
    individualEmployees: [],
    assignmentDate: '',
    dueDate: '',
    priority: '',
    emailNotification: false,
    smsNotification: false,
    systemNotification: false,
    managerNotification: false,
    hrNotification: false
  })

  const [policies] = useState([
    { id: 'CP-001', name: 'POSH Policy', type: 'POSH' },
    { id: 'CP-002', name: 'NDA Policy', type: 'NDA' },
    { id: 'CP-003', name: 'Data Protection Policy', type: 'Data Protection' },
    { id: 'CP-004', name: 'Safety Policy', type: 'Safety' },
    { id: 'CP-005', name: 'Confidentiality Policy', type: 'Confidentiality' }
  ])

  const [selectionMethods] = useState([
    'Individual', 'Department', 'Role', 'Bulk Import'
  ])

  const [departments] = useState([
    'HR', 'IT', 'Finance', 'Sales', 'Marketing', 'Operations'
  ])

  const [roles] = useState([
    'Manager', 'Employee', 'Intern', 'Contractor'
  ])

  const [priorities] = useState([
    'Critical', 'High', 'Medium', 'Low'
  ])

  const [employees] = useState([
    { id: 'EMP-001', name: 'John Doe', department: 'Sales', role: 'Manager', email: 'john.doe@company.com' },
    { id: 'EMP-002', name: 'Jane Smith', department: 'HR', role: 'Manager', email: 'jane.smith@company.com' },
    { id: 'EMP-003', name: 'Bob Wilson', department: 'IT', role: 'Employee', email: 'bob.wilson@company.com' },
    { id: 'EMP-004', name: 'Alice Brown', department: 'Finance', role: 'Manager', email: 'alice.brown@company.com' },
    { id: 'EMP-005', name: 'Mike Johnson', department: 'Sales', role: 'Employee', email: 'mike.johnson@company.com' }
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleEmployeeSelect = (employeeId: string) => {
    if (formData.individualEmployees.includes(employeeId)) {
      setFormData(prev => ({
        ...prev,
        individualEmployees: prev.individualEmployees.filter(id => id !== employeeId)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        individualEmployees: [...prev.individualEmployees, employeeId]
      }))
    }
  }

  const handleSelectAllDepartment = () => {
    const deptEmployees = employees.filter(emp => emp.department === formData.department)
    const employeeIds = deptEmployees.map(emp => emp.id)
    setFormData(prev => ({
      ...prev,
      individualEmployees: employeeIds
    }))
  }

  const handleSelectAllRole = () => {
    const roleEmployees = employees.filter(emp => emp.role === formData.role)
    const employeeIds = roleEmployees.map(emp => emp.id)
    setFormData(prev => ({
      ...prev,
      individualEmployees: employeeIds
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsAssigning(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log('Compliance assigned:', formData)
    setIsAssigning(false)
    
    // Redirect to compliance tracking
    window.location.href = '/compliance/tracking'
  }

  const handlePreview = () => {
    console.log('Preview assignment:', formData)
    // Implement preview functionality
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Compliance Assignment...</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">👥 Compliance Assignment Management</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Assign compliance policies to employees</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePreview}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <Eye className="w-4 h-4" />
                Preview Assignment
              </button>
              <button
                onClick={() => window.location.href = '/compliance'}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          {/* Select Compliance Policy */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Select Compliance Policy</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Policy *
              </label>
              <select
                value={formData.policy}
                onChange={(e) => handleInputChange('policy', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                required
              >
                <option value="">Select policy</option>
                {policies.map((policy) => (
                  <option key={policy.id} value={policy.id}>{policy.name} ({policy.type})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Select Employees */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Select Employees</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Selection Method *
                </label>
                <select
                  value={formData.selectionMethod}
                  onChange={(e) => handleInputChange('selectionMethod', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                >
                  <option value="">Select method</option>
                  {selectionMethods.map((method) => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
              </div>

              {formData.selectionMethod === 'Department' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Department
                  </label>
                  <div className="flex items-center space-x-4">
                    <select
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    >
                      <option value="">Select department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleSelectAllDepartment}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
                    >
                      <CheckSquare className="w-4 h-4" />
                      <span>Select All from Department</span>
                    </button>
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Role' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Role
                  </label>
                  <div className="flex items-center space-x-4">
                    <select
                      value={formData.role}
                      onChange={(e) => handleInputChange('role', e.target.value)}
                      className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    >
                      <option value="">Select role</option>
                      {roles.map((role) => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleSelectAllRole}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
                    >
                      <CheckSquare className="w-4 h-4" />
                      <span>Select All from Role</span>
                    </button>
                  </div>
                </div>
              )}

              {formData.selectionMethod === 'Individual' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Individual Employees
                  </label>
                  <div className="max-h-60 overflow-y-auto border border-slate-200 dark:border-slate-600 rounded-lg">
                    {employees.map((employee) => (
                      <div key={employee.id} className="flex items-center space-x-3 p-3 border-b border-slate-100 dark:border-slate-700/50 last:border-b-0">
                        <input
                          type="checkbox"
                          checked={formData.individualEmployees.includes(employee.id)}
                          onChange={() => handleEmployeeSelect(employee.id)}
                          className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-slate-900 dark:text-white">{employee.name}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">{employee.department} • {employee.role}</div>
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{employee.email}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Assignment Details */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Assignment Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Assignment Date *
                </label>
                <input
                  type="date"
                  value={formData.assignmentDate}
                  onChange={(e) => handleInputChange('assignmentDate', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Due Date *
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Priority *
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                >
                  <option value="">Select priority</option>
                  {priorities.map((priority) => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Notification Settings</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="emailNotification"
                    checked={formData.emailNotification}
                    onChange={(e) => handleInputChange('emailNotification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="emailNotification" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email notification to employees
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="smsNotification"
                    checked={formData.smsNotification}
                    onChange={(e) => handleInputChange('smsNotification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="smsNotification" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    SMS notification to employees
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="systemNotification"
                    checked={formData.systemNotification}
                    onChange={(e) => handleInputChange('systemNotification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="systemNotification" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    System notification to employees
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="managerNotification"
                    checked={formData.managerNotification}
                    onChange={(e) => handleInputChange('managerNotification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="managerNotification" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email notification to managers
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="hrNotification"
                    checked={formData.hrNotification}
                    onChange={(e) => handleInputChange('hrNotification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="hrNotification" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Email notification to HR team
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={handlePreview}
              className="flex items-center space-x-2 px-6 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
            >
              <Eye className="w-4 h-4" />
              Preview Assignment
            </button>
            
            <button
              type="button"
              onClick={() => window.location.href = '/compliance'}
              className="flex items-center space-x-2 px-6 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isAssigning}
              className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAssigning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Assigning...</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Assign Compliance</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
