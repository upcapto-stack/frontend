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
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your benefits and enrollment information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Benefits Summary Card */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-center py-10 text-gray-500">
                <p>Benefits content will be loaded here</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
