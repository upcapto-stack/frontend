'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
  }

  
  const handleFileTextclassNamew4h4mr2ViewAll = () => {
    console.log('<FileText className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <FileText className="w-4 h-4 mr-2" />
                  View All functionality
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFileTextclassNamew4h4mr2ViewAll}>
                  <FileText className="w-4 h-4 mr-2" />
                  View All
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
  }

  
  const handleFileTextclassNamew4h4mr2ViewAll = () => {
    console.log('<FileText className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <FileText className="w-4 h-4 mr-2" />
                  View All functionality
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFileTextclassNamew4h4mr2ViewAll}>
                  <FileText className="w-4 h-4 mr-2" />
                  View All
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
  }

  
  const handleFileTextclassNamew4h4mr2ViewAll = () => {
    console.log('<FileText className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <FileText className="w-4 h-4 mr-2" />
                  View All functionality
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View All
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Gift, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer, Plus, Eye, Edit } from 'lucide-react'

export default function EmployeeBenefitsSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    currentMonth: 'January 2024',
    totalBenefits: 8,
    monthlyCost: 6894,
    annualValue: 82728,
    utilizationRate: 85
  })
  const [currentBenefits, setCurrentBenefits] = useState([
    {
      id: '1',
      name: 'Health Insurance',
      status: 'Active',
      cost: 500,
      utilization: 95,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '2',
      name: 'Life Insurance',
      status: 'Active',
      cost: 200,
      utilization: 0,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '3',
      name: 'Provident Fund',
      status: 'Active',
      cost: 1800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '4',
      name: 'ESIC',
      status: 'Active',
      cost: 394,
      utilization: 20,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '5',
      name: 'Gym Membership',
      status: 'Active',
      cost: 1000,
      utilization: 80,
      startDate: '2023-07-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '6',
      name: 'Meal Vouchers',
      status: 'Active',
      cost: 800,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '7',
      name: 'Transport Allowance',
      status: 'Active',
      cost: 2000,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    },
    {
      id: '8',
      name: 'Mobile Reimbursement',
      status: 'Active',
      cost: 500,
      utilization: 100,
      startDate: '2020-01-01',
      endDate: '2024-12-31',
      actions: ['view', 'edit', 'contact']
    }
  ])
  const [availableBenefits, setAvailableBenefits] = useState([
    {
      id: '9',
      name: 'Dental Insurance',
      category: 'Medical',
      cost: 300,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '10',
      name: 'Vision Insurance',
      category: 'Medical',
      cost: 200,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '11',
      name: 'Child Care Support',
      category: 'Family',
      cost: 1500,
      eligibility: 'Eligible',
      action: 'enroll'
    },
    {
      id: '12',
      name: 'Education Allowance',
      category: 'Education',
      cost: 2000,
      eligibility: 'Eligible',
      action: 'enroll'
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEnrollBenefit = (benefitId: string) => {
    alert(`Enrolling in benefit ${benefitId}...`)
  }

  const handleViewBenefit = (benefitId: string) => {
    alert(`Viewing benefit ${benefitId}...`)
  }

  const handleEditBenefit = (benefitId: string) => {
    alert(`Editing benefit ${benefitId}...`)
  }

  const handleContactHR = () => {
    alert('Contacting HR team...')
  }

  const handleDownloadSummary = () => {
    alert('Downloading benefits summary...')
  }

  const handleViewHistory = () => {
    alert('Viewing benefits history...')
  }

  
  const handleFileTextclassNamew4h4mr2ViewAll = () => {
    console.log('<FileText className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <FileText className="w-4 h-4 mr-2" />
                  View All functionality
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFileTextclassNamew4h4mr2ViewAll}>
                  <FileText className="w-4 h-4 mr-2" />
                  View All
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
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Benefits - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadSummary}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download Summary</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your current benefits overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{employeeData.totalBenefits}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(employeeData.monthlyCost)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Monthly Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{employeeData.utilizationRate}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Current Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎁 My Current Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your active benefits and utilization
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Benefit Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Cost/Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Utilization</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentBenefits.map((benefit) => (
                      <tr key={benefit.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <Gift className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{benefit.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(benefit.cost)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  benefit.utilization >= 80 ? 'bg-green-500' : 
                                  benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${benefit.utilization}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization}%</span>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEditBenefit(benefit.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={handleContactHR}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {currentBenefits.map((benefit) => (
                  <Card key={benefit.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(benefit.cost)}/month</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{benefit.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Utilization:</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{benefit.utilization}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              benefit.utilization >= 80 ? 'bg-green-500' : 
                              benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${benefit.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEditBenefit(benefit.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={handleContactHR}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Benefits */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Available Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Benefits you can enroll in
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {availableBenefits.map((benefit) => (
                  <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.name}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}/month</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{benefit.eligibility}</p>
                      </div>
                      <Button 
                        onClick={() => handleEnrollBenefit(benefit.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadSummary}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Summary
                </Button>
                <Button 
                  onClick={handleViewHistory}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button 
                  onClick={handleContactHR}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact HR
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFileTextclassNamew4h4mr2ViewAll}>
                  <FileText className="w-4 h-4 mr-2" />
                  View All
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
