'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, User, Building, Award, Clock, DollarSign, Heart, Shield, FileText, Download, Share2, CreditCard, Briefcase, Home } from 'lucide-react'
import { apiUtils } from '@etelios/shared'

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [employee, setEmployee] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [debugBackend, setDebugBackend] = useState<{ apiUrl: string; keys: string[]; emptyOrMissing: string[]; raw: Record<string, unknown> } | null>(null)

  useEffect(() => {
    // Fetch employee data from API
    const fetchEmployee = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const apiUrl = `/api/hr/employees/${resolvedParams.id}`
        const response = await apiUtils.get(apiUrl)
        const result = response.data

        // Debug: tally backend response vs frontend (see console + debug panel below)
        const raw = (result || {}) as Record<string, unknown>
        const backendKeys = Object.keys(raw)
        const emptyOrMissing = backendKeys.filter((k) => raw[k] == null || raw[k] === '')
        console.log('[Employee View] API URL:', apiUrl)
        console.log('[Employee View] Backend response keys:', backendKeys)
        console.log('[Employee View] Backend raw response:', raw)
        console.log('[Employee View] Keys empty or missing in backend:', emptyOrMissing)
        setDebugBackend({ apiUrl, keys: backendKeys, emptyOrMissing, raw })
        if (typeof window !== 'undefined') {
          (window as any).__employeeViewBackendResponse = { apiUrl, backendKeys: backendKeys, raw, emptyOrMissing }
        }

        if (result) {
          // Support both camelCase and snake_case from backend (same as edit page)
          const apiEmployee = result as Record<string, any>
          const wl = apiEmployee.workLocation || apiEmployee.work_location || {}
          const ca = apiEmployee.currentAddress || apiEmployee.current_address || {}
          const ec = apiEmployee.emergencyContact || apiEmployee.emergency_contact || {}
          const ba = apiEmployee.bankAccount || apiEmployee.bank_account || {}
          const sb = apiEmployee.salary_breakdown || apiEmployee.salaryBreakdown || {}
          const pe = apiEmployee.previousEmployment || apiEmployee.previous_employment || {}

          const toDisplayDate = (v: any) => (v ? new Date(v).toLocaleDateString('en-IN') : 'N/A')
          const orNa = (v: any) => (v != null && v !== '' ? v : 'N/A')

          const transformedEmployee = {
            id: apiEmployee.id || resolvedParams.id,
            employeeId: orNa(apiEmployee.employeeId ?? apiEmployee.employee_id),
            code: orNa(apiEmployee.code ?? apiEmployee.employeeId ?? apiEmployee.employee_id),
            fullName: orNa(apiEmployee.fullName ?? apiEmployee.full_name ?? `${apiEmployee.firstName ?? apiEmployee.first_name ?? ''} ${apiEmployee.lastName ?? apiEmployee.last_name ?? ''}`.trim()),
            firstName: orNa(apiEmployee.firstName ?? apiEmployee.first_name),
            lastName: orNa(apiEmployee.lastName ?? apiEmployee.last_name),
            email: orNa(apiEmployee.email),
            phone: orNa(apiEmployee.phone),
            avatar: apiEmployee.avatar || '👤',

            // Work Details
            department: orNa(apiEmployee.department),
            designation: orNa(apiEmployee.designation),
            jobTitle: orNa(apiEmployee.jobTitle ?? apiEmployee.job_title ?? apiEmployee.designation),
            roleFamily: orNa(apiEmployee.roleFamily ?? apiEmployee.role_family),
            gradeBand: orNa(apiEmployee.gradeBand ?? apiEmployee.grade_band),
            status: (() => {
              const s = (apiEmployee.status ?? apiEmployee.employee_status ?? '').toString().toLowerCase()
              if (s === 'active') return 'Active'
              if (s === 'inactive') return 'Inactive'
              if (s === 'on-leave' || s === 'on_leave') return 'On Leave'
              if (s === 'terminated') return 'Terminated'
              if (s === 'pending') return 'Pending'
              return s ? 'Active' : 'N/A'
            })(),
            salary: orNa(apiEmployee.salary),
            annual_ctc: orNa(apiEmployee.annual_ctc ?? apiEmployee.annualCtc),
            salary_breakdown: {
              basic: orNa(sb.basic),
              hra: orNa(sb.hra),
              special_allowance: orNa(sb.special_allowance ?? sb.specialAllowance),
              pf_employer: orNa(sb.pf_employer ?? sb.pfEmployer),
              gratuity: orNa(sb.gratuity),
              other_allowances: orNa(sb.other_allowances ?? sb.otherAllowances)
            },

            // Dates
            doj: toDisplayDate(apiEmployee.doj),
            dob: toDisplayDate(apiEmployee.dob),
            gender: orNa(apiEmployee.gender),
            confirmationDate: toDisplayDate(apiEmployee.confirmationDate ?? apiEmployee.confirmation_date),

            // Reporting
            reportingManager: orNa(apiEmployee.reportingManager ?? apiEmployee.reporting_manager),
            reportingManagerName: orNa(apiEmployee.reportingManagerName ?? apiEmployee.reporting_manager_name),

            // Work Location
            workLocation: wl,
            storeName: orNa(wl.storeName ?? wl.store_name),
            storeCity: orNa(wl.city),
            storeState: orNa(wl.state),
            storePincode: orNa(wl.pincode),

            // Address
            currentAddress: ca,
            addressLine1: orNa(ca.lines?.[0] ?? ca.address_line_1 ?? ca.line1),
            addressLine2: ca.lines?.[1] ?? ca.address_line_2 ?? ca.line2 ?? '',
            addressCity: orNa(ca.city),
            addressState: orNa(ca.state),
            addressPincode: orNa(ca.pincode),
            addressCountry: ca.country || 'India',

            // Emergency Contact (normalized for display)
            emergencyContact: {
              name: orNa(ec.name),
              relationship: orNa(ec.relationship),
              phone: orNa(ec.phone ?? ec.contact_number)
            },

            // Statutory
            uan: orNa(apiEmployee.uan),
            esiNo: orNa(apiEmployee.esiNo ?? apiEmployee.esi_no ?? apiEmployee.esiNumber),
            panNumber: orNa(apiEmployee.panNumber ?? apiEmployee.pan_number ?? apiEmployee.pan),
            aadharMasked: orNa(apiEmployee.aadharMasked ?? apiEmployee.aadhar_masked ?? apiEmployee.aadhar),

            // Bank Account (normalized for display)
            bankAccount: {
              accountNumber: orNa(ba.accountNumber ?? ba.account_number ?? ba.account_no),
              ifscCode: orNa(ba.ifscCode ?? ba.ifsc_code ?? ba.ifsc),
              bankName: orNa(ba.bankName ?? ba.bank_name),
              branchName: orNa(ba.branchName ?? ba.branch_name ?? ba.branch),
              accountType: orNa(ba.accountType ?? ba.account_type)
            },

            // Previous Employment (normalized for display)
            previousEmployment: {
              has_previous_employment: pe.has_previous_employment ?? pe.hasPreviousEmployment ?? false,
              employer_name: pe.employer_name ?? pe.employerName ?? '',
              from_date: pe.from_date ?? pe.fromDate ?? '',
              to_date: pe.to_date ?? pe.toDate ?? '',
              form_16_available: pe.form_16_available ?? pe.form16Available ?? false
            },

            // Documents
            documents: apiEmployee.documents || [],

            // Legacy
            performance: apiEmployee.performance ?? 4.3,
            attendance: apiEmployee.attendance ?? 94.2,
            leaves: apiEmployee.leaves ?? 12,
            training: apiEmployee.training ?? 8,
            benefits: apiEmployee.benefits ?? ['Health Insurance', 'Life Insurance', 'PF']
          }
          setEmployee(transformedEmployee)
        } else {
          setError(result.error || 'Failed to fetch employee details')
        }
      } catch (err) {
        console.error('Error fetching employee:', err)
        setError('Failed to fetch employee details')
      } finally {
        setLoading(false)
      }
    }

    if (resolvedParams.id) {
      fetchEmployee()
    }
  }, [resolvedParams.id])

  const handleBack = () => {
    router.push('/employees')
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      case 'On Leave':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">On Leave</Badge>
      case 'Terminated':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Terminated</Badge>
      case 'Pending':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Loading employee details...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (error || (!loading && !employee)) {
    return (
      <AppLayout>
        <div className="text-center py-8 sm:py-12 px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">Employee Not Found</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
            {error || "The employee you're looking for doesn't exist."}
          </p>
          <Button onClick={handleBack} variant="outline" className="w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Debug: Backend response tally (why fields are empty) */}
        {debugBackend && (
          <Card className="mb-4 border-2 border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-700">
            <CardHeader className="py-2">
              <CardTitle className="text-sm">🔍 Backend vs View – Tally</CardTitle>
              <CardDescription className="text-xs">
                API: {debugBackend.apiUrl} • Keys from backend: {debugBackend.keys.length}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-xs space-y-2 py-2">
              <p><strong>All keys from backend:</strong> {debugBackend.keys.join(', ') || '(none)'}</p>
              <p><strong>Keys empty/missing in backend (reason view shows N/A):</strong> {debugBackend.emptyOrMissing.length ? debugBackend.emptyOrMissing.join(', ') : 'None'}</p>
              <pre className="bg-white dark:bg-gray-800 p-2 rounded overflow-auto max-h-48 text-[10px]">
                {JSON.stringify(debugBackend.raw, null, 2)}
              </pre>
            </CardContent>
          </Card>
        )}

        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <Button onClick={handleBack} variant="outline" className="flex items-center space-x-2 w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Employees</span>
              <span className="sm:hidden">Back</span>
            </Button>
            <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center sm:justify-start">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                Employee Details
              </h1>
            </div>
            <div className="flex space-x-2 w-full sm:w-auto">
              <Link href={`/employees/${employee.id}/edit`} className="flex-1 sm:flex-initial">
                <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Employee Info Card */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 mb-4 sm:mb-6">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl sm:text-2xl text-white font-bold mx-auto sm:mx-0 overflow-hidden">
                {employee.avatar && (employee.avatar.startsWith('http') || employee.avatar.startsWith('/')) ? (
                  <img 
                    src={employee.avatar} 
                    alt={employee.fullName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      if (target.nextSibling) {
                        (target.nextSibling as HTMLElement).style.display = 'flex';
                      }
                    }}
                  />
                ) : null}
                <span className={employee.avatar && (employee.avatar.startsWith('http') || employee.avatar.startsWith('/')) ? 'hidden' : 'flex items-center justify-center w-full h-full'}>
                  {employee.fullName ? 
                    employee.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) 
                    : '👤'}
                </span>
              </div>
              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 gap-2">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white break-words">{employee.fullName}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">ID: {employee.employeeId}</p>
                  </div>
                  {getStatusBadge(employee.status)}
                </div>
                <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-4 break-words">{employee.designation}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="flex items-start sm:items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.email}</span>
                  </div>
                  <div className="flex items-start sm:items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.phone}</span>
                  </div>
                  <div className="flex items-start sm:items-center space-x-2">
                    <Building className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.department}</span>
                  </div>
                  <div className="flex items-start sm:items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.storeName}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 sm:gap-2">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
            <TabsTrigger value="work" className="text-xs sm:text-sm">Work Details</TabsTrigger>
            <TabsTrigger value="statutory" className="text-xs sm:text-sm">Statutory</TabsTrigger>
            <TabsTrigger value="bank" className="text-xs sm:text-sm">Bank Details</TabsTrigger>
            <TabsTrigger value="documents" className="text-xs sm:text-sm">Documents</TabsTrigger>
            <TabsTrigger value="benefits" className="text-xs sm:text-sm">Benefits</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Personal Details */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <User className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Personal Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Full Name:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.fullName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">First Name:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.firstName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Last Name:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.lastName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Date of Birth:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.dob}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Gender:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.gender}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Employee ID:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.employeeId}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Code:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.code}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Employment Details */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Employment Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Join Date:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.doj}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Confirmation Date:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.confirmationDate}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Department:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.department}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Designation:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.designation}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Reporting Manager:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.reportingManagerName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Salary:</span>
                    <span className="text-sm sm:text-base font-medium break-words">₹{employee.salary}</span>
                  </div>
                </CardContent>
              </Card>
              
              {/* Salary & Compensation */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Salary & Compensation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Annual CTC:</span>
                    <span className="text-sm sm:text-base font-medium break-words">₹{employee.annual_ctc}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Monthly Gross:</span>
                    <span className="text-sm sm:text-base font-medium break-words">
                      ₹{employee.annual_ctc !== 'N/A' ? (parseFloat(employee.annual_ctc) / 12).toFixed(2) : 'N/A'}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Salary Breakdown (Annual):</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Basic:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.basic}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">HRA:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.hra}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Special Allowance:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.special_allowance}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">PF Employer:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.pf_employer}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Gratuity:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.gratuity}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Other Allowances:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.other_allowances}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Address and Work Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Current Address */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Current Address</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div>
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400 block mb-1">Address:</span>
                    <div className="text-sm sm:text-base font-medium break-words space-y-1">
                      {employee.addressLine1 !== 'N/A' && <div>{employee.addressLine1}</div>}
                      {employee.addressLine2 && <div>{employee.addressLine2}</div>}
                      <div>{employee.addressCity}, {employee.addressState} {employee.addressPincode}</div>
                      <div>{employee.addressCountry}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Work Location */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Work Location</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Store:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storeName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">City:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storeCity}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">State:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storeState}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Pincode:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storePincode}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Emergency Contact */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Emergency Contact</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Name:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact?.name || 'N/A'}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Relationship:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact?.relationship || 'N/A'}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Phone:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact?.phone || 'N/A'}</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Work Details Tab */}
          <TabsContent value="work" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Work Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Designation:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.designation}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Job Title:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.jobTitle}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Role Family:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.roleFamily}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Grade Band:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.gradeBand}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Department:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.department}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Status:</span>
                    <span className="text-sm sm:text-base font-medium">{getStatusBadge(employee.status)}</span>
                  </div>
                </div>
                
                {employee.previousEmployment?.has_previous_employment && (
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">Previous Employment</h4>
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row justify-between gap-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Previous Employer:</span>
                        <span className="text-sm font-medium">{employee.previousEmployment.employer_name}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between gap-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Duration:</span>
                        <span className="text-sm font-medium">
                          {new Date(employee.previousEmployment.from_date).toLocaleDateString('en-IN')} to {new Date(employee.previousEmployment.to_date).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between gap-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Form 16 Available:</span>
                        <span className="text-sm font-medium">{employee.previousEmployment.form_16_available ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Statutory Tab */}
          <TabsContent value="statutory" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Statutory & Compliance Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">UAN (EPF):</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.uan}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">ESI Number:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.esiNo}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">PAN Number:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.panNumber}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Aadhar (Masked):</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.aadharMasked}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bank Details Tab */}
          <TabsContent value="bank" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Bank Account Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Account Number:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.bankAccount?.accountNumber || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">IFSC Code:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.bankAccount?.ifscCode || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Bank Name:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.bankAccount?.bankName || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Branch Name:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.bankAccount?.branchName || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Account Type:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.bankAccount?.accountType || 'N/A'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Employee Documents</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                {employee.documents && employee.documents.length > 0 ? (
                  <div className="space-y-3">
                    {employee.documents.map((doc: any, index: number) => (
                      <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex-1">
                          <span className="text-sm sm:text-base font-medium break-words block">{doc.type || doc}</span>
                          {doc.uploaded_at && (
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              Uploaded: {new Date(doc.uploaded_at).toLocaleDateString('en-IN')}
                            </span>
                          )}
                        </div>
                        <div className="flex space-x-2 w-full sm:w-auto">
                          <Button size="sm" variant="outline" className="flex-1 sm:flex-initial text-xs sm:text-sm" onClick={() => doc.url && window.open(doc.url)}>
                            <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                            Download
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 sm:flex-initial text-xs sm:text-sm">
                            <Share2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No documents uploaded</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Benefits Tab */}
          <TabsContent value="benefits" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Employee Benefits</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {employee.benefits && employee.benefits.map((benefit: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base font-medium break-words">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                {/* Performance Metrics */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-base font-semibold mb-4 text-gray-900 dark:text-white">Performance Metrics</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <Award className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Performance</p>
                      <p className="text-lg font-bold text-yellow-600">{employee.performance}/5</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <Clock className="w-6 h-6 text-green-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Attendance</p>
                      <p className="text-lg font-bold text-green-600">{employee.attendance}%</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Calendar className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Leaves</p>
                      <p className="text-lg font-bold text-blue-600">{employee.leaves}</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <Award className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Training</p>
                      <p className="text-lg font-bold text-purple-600">{employee.training}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
