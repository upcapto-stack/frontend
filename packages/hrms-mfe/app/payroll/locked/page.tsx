'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Search, 
  Download, 
  Lock, 
  Eye,
  Calendar,
  Users,
  DollarSign,
  FileText,
  Loader2,
  AlertTriangle
} from 'lucide-react'
import { getAuthHeaders } from '@/lib/api-auth'

interface LockedPayroll {
  id: string
  month: number
  year: number
  period: string
  lockedBy: string
  lockedAt: string
  totalEmployees: number
  totalGross: number
  totalNetPay: number
  totalDeductions: number
  status: string
  canUnlock: boolean
}

export default function LockedPayrollsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [lockedPayrolls, setLockedPayrolls] = useState<LockedPayroll[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchLockedPayrolls = async () => {
      try {
        setLoading(true)
        setError('')
        
        const response = await fetch('/api/payroll/locked', {
          headers: getAuthHeaders(),
          credentials: 'include',
        })
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const contentType = response.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
          const text = await response.text()
          console.error('Expected JSON but got:', text.substring(0, 100))
          throw new Error('Response is not JSON')
        }
        
        const data = await response.json()

        if (data.success) {
          setLockedPayrolls(data.data || [])
        } else {
          setError(data.error || 'Failed to fetch locked payrolls')
        }
      } catch (error) {
        console.error('Error fetching locked payrolls:', error)
        setError('An error occurred while fetching locked payrolls')
      } finally {
        setLoading(false)
      }
    }

    fetchLockedPayrolls()
  }, [])

  const filteredPayrolls = lockedPayrolls.filter(payroll =>
    payroll.period.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payroll.lockedBy.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll">
                <Button variant="ghost" size="sm" className="p-2">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Lock className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Locked Payrolls
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            View all locked payroll periods that cannot be modified
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <Card className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                <AlertTriangle className="h-5 w-5" />
                <p>{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by period or locked by..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
              />
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading locked payrolls...</p>
              </div>
            </CardContent>
          </Card>
        ) : filteredPayrolls.length === 0 ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <Lock className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-lg font-medium mb-2">
                  No locked payrolls found
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {searchTerm ? 'Try adjusting your search criteria' : 'No payroll periods have been locked yet'}
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPayrolls.map((payroll) => (
              <Card
                key={payroll.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Lock className="h-5 w-5 text-orange-600" />
                      <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                        {payroll.period}
                      </CardTitle>
                    </div>
                    <Badge variant="outline" className="bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800">
                      {payroll.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Locked Info */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Locked By:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{payroll.lockedBy}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Locked At:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{formatDate(payroll.lockedAt)}</span>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3 space-y-2">
                    {/* Employees */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-500 dark:text-gray-400">Employees:</span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{payroll.totalEmployees}</span>
                    </div>

                    {/* Total Gross */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-500 dark:text-gray-400">Total Gross:</span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(payroll.totalGross)}</span>
                    </div>

                    {/* Total Net Pay */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-green-500" />
                        <span className="text-gray-500 dark:text-gray-400">Total Net Pay:</span>
                      </div>
                      <span className="font-medium text-green-600 dark:text-green-400">{formatCurrency(payroll.totalNetPay)}</span>
                    </div>

                    {/* Deductions */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-500 dark:text-gray-400">Deductions:</span>
                      </div>
                      <span className="font-medium text-red-600 dark:text-red-400">{formatCurrency(payroll.totalDeductions)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <Link href={`/payroll/reports?month=${payroll.month}&year=${payroll.year}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full border-gray-300 dark:border-gray-700">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </Link>
                    <Link href={`/payroll/payslips?month=${payroll.month}&year=${payroll.year}`}>
                      <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {!loading && filteredPayrolls.length > 0 && (
          <Card className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {filteredPayrolls.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Locked Periods</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {formatCurrency(filteredPayrolls.reduce((sum, p) => sum + p.totalGross, 0))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Gross Pay</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                    {formatCurrency(filteredPayrolls.reduce((sum, p) => sum + p.totalNetPay, 0))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Net Pay</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

