'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, User, Building, Award, Clock, DollarSign, Heart, Shield, FileText, Download, Share2 } from 'lucide-react'
import { apiUtils } from '@etelios/shared'

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [employee, setEmployee] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Fetch employee data from API
    const fetchEmployee = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await apiUtils.get(`/api/hr/employees/${resolvedParams.id}`)
        const result = response.data
        
        if (result) {
          // Transform API data to match component expectations
          const apiEmployee = result
          const transformedEmployee = {
            id: apiEmployee.id || resolvedParams.id,
            name: apiEmployee.fullName || `${apiEmployee.firstName || ''} ${apiEmployee.lastName || ''}`.trim() || 'N/A',
            employeeId: apiEmployee.employeeId || 'N/A',
            email: apiEmployee.email || 'N/A',
            phone: apiEmployee.phone || 'N/A',
            department: apiEmployee.department || 'N/A',
            position: apiEmployee.designation || apiEmployee.position || 'N/A',
            store: apiEmployee.workLocation?.storeName || apiEmployee.store || 'N/A',
            status: apiEmployee.status === 'active' ? 'Active' : 
                    apiEmployee.status === 'inactive' ? 'Inactive' :
                    apiEmployee.status === 'on-leave' ? 'On Leave' :
                    apiEmployee.status === 'terminated' ? 'Terminated' :
                    // Fallback for old uppercase format
                    apiEmployee.status === 'ACTIVE' ? 'Active' : 
                    apiEmployee.status === 'INACTIVE' ? 'Inactive' :
                    apiEmployee.status === 'ON_LEAVE' ? 'On Leave' :
                    apiEmployee.status === 'TERMINATED' ? 'Terminated' : apiEmployee.status || 'Active',
            joinDate: apiEmployee.doj || apiEmployee.joinDate || 'N/A',
            avatar: '👤',
            address: apiEmployee.currentAddress?.lines || 
                    (apiEmployee.currentAddress ? 
                      `${apiEmployee.currentAddress.city || ''}, ${apiEmployee.currentAddress.state || ''} ${apiEmployee.currentAddress.pincode || ''}`.trim() 
                      : 'N/A') || 'N/A',
            manager: apiEmployee.reportingManager || 'N/A',
            salary: apiEmployee.salary || '₹0',
            performance: apiEmployee.performance || 4.3,
            attendance: apiEmployee.attendance || 94.2,
            leaves: apiEmployee.leaves || 12,
            training: apiEmployee.training || 8,
            benefits: apiEmployee.benefits || ['Health Insurance', 'Life Insurance', 'PF'],
            documents: apiEmployee.documents || ['Offer Letter', 'ID Card', 'Contract'],
            emergencyContact: apiEmployee.emergencyContact || {
              name: 'N/A',
              relationship: 'N/A',
              phone: 'N/A'
            }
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
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl sm:text-2xl text-white font-bold mx-auto sm:mx-0">
                {employee.avatar}
              </div>
              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white break-words">{employee.name}</h2>
                  {getStatusBadge(employee.status)}
                </div>
                <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-4 break-words">{employee.position}</p>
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
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.store}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
            <TabsTrigger value="performance" className="text-xs sm:text-sm">Performance</TabsTrigger>
            <TabsTrigger value="documents" className="text-xs sm:text-sm">Documents</TabsTrigger>
            <TabsTrigger value="benefits" className="text-xs sm:text-sm">Benefits</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Employment Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Employee ID:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.employeeId}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Join Date:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.joinDate}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manager:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.manager}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Salary:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.salary}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Contact Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div>
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400 block mb-1">Address:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.address}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Phone:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.phone}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Email:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.email}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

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
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact.name}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Relationship:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact.relationship}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Phone:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact.phone}</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500 mx-auto mb-2" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Performance</h3>
                  <p className="text-xl sm:text-2xl font-bold text-yellow-600">{employee.performance}/5</p>
                </CardContent>
              </Card>
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-green-500 mx-auto mb-2" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Attendance</h3>
                  <p className="text-xl sm:text-2xl font-bold text-green-600">{employee.attendance}%</p>
                </CardContent>
              </Card>
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg sm:col-span-2 lg:col-span-1">
                <CardContent className="p-4 sm:p-6 text-center">
                  <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500 mx-auto mb-2" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Salary</h3>
                  <p className="text-xl sm:text-2xl font-bold text-blue-600">{employee.salary}</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Employee Documents</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="space-y-3">
                  {employee.documents.map((doc: string, index: number) => (
                    <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-sm sm:text-base font-medium break-words flex-1">{doc}</span>
                      <div className="flex space-x-2 w-full sm:w-auto">
                        <Button size="sm" variant="outline" className="flex-1 sm:flex-initial text-xs sm:text-sm">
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
              </CardContent>
            </Card>
          </TabsContent>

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
                  {employee.benefits.map((benefit: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base font-medium break-words">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
