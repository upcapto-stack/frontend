'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleEyeclassNamew4h4mr2Preview = () => {
    console.log('<Eye className="w-4 h-4 mr-2" />
                  Preview clicked');
    // TODO: Implement <Eye className="w-4 h-4 mr-2" />
                  Preview functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleEyeclassNamew4h4mr2Preview}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download } from 'lucide-react'

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 150,
    enrolled: 120,
    pending: 25,
    notEligible: 5
  })
  const [availableBenefits, setAvailableBenefits] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch enrollment data from backend
  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/enrollment')
        const data = await response.json()
        
        if (data.success) {
          setEnrollmentData(data.data)
          setAvailableBenefits(data.benefits)
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollmentData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const handleEnrollEmployee = () => {
    if (!selectedEmployee) {
      alert('Please select an employee')
      return
    }
    if (selectedBenefits.length === 0) {
      alert('Please select at least one benefit')
      return
    }
    alert(`Enrolling employee in ${selectedBenefits.length} benefits...`)
  }

  const handleBulkEnroll = () => {
    alert('Bulk enrollment feature coming soon...')
  }

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                  Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                  Export functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Benefits Enrollment</span>
                <span className="sm:hidden">👥 Enrollment</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleBulkEnroll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Bulk Enroll</span>
                <span className="sm:hidden">Bulk</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Enroll employees in benefits and track enrollment status
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Enrollment Overview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Enrollment Overview
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current enrollment status and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{enrollmentData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{enrollmentData.enrolled}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Enrolled (80%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{enrollmentData.pending}</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending (17%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{enrollmentData.notEligible}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Not Eligible (3%)</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👤 Employee Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select employee for benefits enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Employee</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees by name or ID..."
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', employeeId: 'LENSTRACK-OPT-001' },
                        { id: '2', name: 'Rajesh Kumar', department: 'Management', employeeId: 'LENSTRACK-MGT-002' },
                        { id: '3', name: 'Anjali Patel', department: 'Lab', employeeId: 'LENSTRACK-LAB-003' },
                        { id: '4', name: 'Vikram Singh', department: 'Sales', employeeId: 'LENSTRACK-SLS-004' },
                        { id: '5', name: 'Meera Reddy', department: 'HR', employeeId: 'LENSTRACK-HR-005' }
                      ].map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} - {employee.department} ({employee.employeeId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select benefits for enrollment
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {[
                  { id: '1', name: 'Health Insurance', category: 'Medical', cost: 500, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '2', name: 'Life Insurance', category: 'Insurance', cost: 200, enrolled: 115, available: true, type: 'Mandatory' },
                  { id: '3', name: 'Provident Fund', category: 'Retirement', cost: 1800, enrolled: 150, available: true, type: 'Mandatory' },
                  { id: '4', name: 'ESIC', category: 'Medical', cost: 394, enrolled: 120, available: true, type: 'Mandatory' },
                  { id: '5', name: 'Gym Membership', category: 'Wellness', cost: 1000, enrolled: 45, available: true, type: 'Optional' },
                  { id: '6', name: 'Meal Vouchers', category: 'Food', cost: 800, enrolled: 80, available: true, type: 'Optional' },
                  { id: '7', name: 'Transport Allowance', category: 'Transport', cost: 2000, enrolled: 60, available: true, type: 'Optional' },
                  { id: '8', name: 'Mobile Reimbursement', category: 'Telecom', cost: 500, enrolled: 90, available: true, type: 'Optional' }
                ].map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id={`benefit-${benefit.id}`}
                        checked={selectedBenefits.includes(benefit.id)}
                        onCheckedChange={() => handleSelectBenefit(benefit.id)}
                        className="w-4 h-4"
                      />
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.enrolled}/150 enrolled</p>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={`${
                          benefit.type === 'Mandatory' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                        }`}>
                          {benefit.type}
                        </Badge>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Enrollment Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Complete the enrollment process
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleEnrollEmployee}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Enroll Employee
                </Button>
                <Button 
                  onClick={handleBulkEnroll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Bulk Enroll
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleDownloadclassNamew4h4mr2Export}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
