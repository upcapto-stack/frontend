'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { fetchTrainingReports } from '@/core/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, BarChart3, Download, Mail, Printer, Calendar, Users, Award, TrendingUp, Target, Clock, AlertTriangle, BookOpen } from 'lucide-react'

export default function TrainingReportsPage() {
  const [reportType, setReportType] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [program, setProgram] = useState('')
  const [department, setDepartment] = useState('')
  const [employee, setEmployee] = useState('')
  const [loading, setLoading] = useState(false)
  const [reportData, setReportData] = useState(null)

  const reportTypes = [
    'Program Performance',
    'Employee Progress',
    'Completion Rate',
    'Department Analysis',
    'Instructor Performance',
    'Training ROI',
    'Compliance Report',
    'Custom Report'
  ]

  const programs = ['All Programs', 'Sales Excellence', 'Customer Service', 'Leadership Skills', 'Safety Training', 'Technical Skills']
  const departments = ['All Departments', 'Sales', 'HR', 'IT', 'Finance', 'Marketing', 'Operations']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']

  const handleGenerateReport = async () => {
    setLoading(true)
    
    try {
      const params = new URLSearchParams({
        type: reportType,
        dateFrom,
        dateTo,
        program,
        department,
        employee
      })

      const result = (await fetchTrainingReports(
        Object.fromEntries(params) as Record<string, string>
      )) as { success?: boolean; data?: unknown; error?: string; message?: string }
      
      if (result.success) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setReportData((result.data ?? null) as any)
      } else {
        alert(result.error || result.message || 'Error generating report')
      }
    } catch (error) {
      console.error('Error generating report:', error)
      alert('Error generating report')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    alert('Downloading report...')
  }

  const handleEmail = () => {
    alert('Emailing report...')
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Training
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Training Reports</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Generate and view training reports</p>
          </div>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Training Reports</CardTitle>
            <CardDescription>Generate and view training reports</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Training reports functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}