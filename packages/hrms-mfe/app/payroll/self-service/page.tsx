'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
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

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Payroll
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Employee Self Service</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">View and manage your payslips</p>
          </div>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>My Payslips</CardTitle>
            <CardDescription>View and download your payslips</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Self-service functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}