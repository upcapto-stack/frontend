'use client';

export const dynamic = 'force-dynamic'
export const dynamicParams = true

import React, { useState, useEffect, Suspense } from 'react';
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BackButton from '@/components/ui/back-button';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  DollarSign,
  Building2,
  Zap,
  Users,
  Wrench,
  Car,
  Phone,
  Heart,
  BookOpen,
  Utensils,
  Target,
  Home,
  Package,
  BarChart3,
  FileText,
  Settings,
  CreditCard,
  Banknote,
  Receipt,
  X,
  ArrowLeft,
  Eye
} from 'lucide-react';

// Helper function to get user role
function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.role || null
    }
  } catch (e) {
    console.warn('Error getting user role:', e)
  }
  return null
}

// Helper function to get current employee ID
function getCurrentEmployeeId(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.employeeId || user.id || user.userId || null
    }
  } catch (e) {
    console.warn('Error getting employee ID:', e)
  }
  return null
}

// Helper function to navigate back to shell
function handleBackToShell(referrerKey: string = 'shell_referrer'): void {
  if (typeof window === 'undefined') return

  const storedReferrer = sessionStorage.getItem(referrerKey)
  if (storedReferrer) {
    sessionStorage.removeItem(referrerKey)
    window.location.href = storedReferrer
    return
  }

  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      if (referrerUrl.hostname.includes('shell') || 
          referrerUrl.pathname.includes('tenant-admin') ||
          (!window.location.hostname.includes(referrerUrl.hostname) && 
           (referrerUrl.hostname.includes('localhost') || referrerUrl.hostname.includes('shell')))) {
        window.location.href = document.referrer
        return
      }
    } catch {
      // Invalid referrer URL, continue to fallback
    }
  }

  try {
    // Production: require environment variable
    let SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL
    if (!SHELL_URL) {
      if (process.env.NODE_ENV === 'production') {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
        SHELL_URL = ''
      } else {
        // Development fallback
        SHELL_URL = 'http://localhost:3000'
      }
    }
    
    if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
      const shellUrlObj = new URL(SHELL_URL)
      let userRole = 'employee'
      try {
        const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
        if (userStr) {
          try {
            const user = JSON.parse(userStr)
            userRole = user.role || 'employee'
          } catch {
            userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
          }
        } else {
          userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
        }
      } catch (error) {
        console.error('Error getting user role:', error)
      }
      
      const role = userRole.toLowerCase()
      let dashboardUrl: string
      
      if (role === 'super-admin' || role === 'superadmin') {
        const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
        dashboardUrl = adminMfeUrl ? `${adminMfeUrl}/super-admin` : `${shellUrlObj.origin}/tenant-admin`
      } else if (role === 'admin' || role === 'tenant-admin') {
        dashboardUrl = `${shellUrlObj.origin}/tenant-admin`
      } else {
        dashboardUrl = `${shellUrlObj.origin}/dashboard`
      }
      
      window.location.href = dashboardUrl
      return
    }
  } catch (error) {
    console.error('Error constructing shell URL:', error)
  }

  try {
    window.location.href = '/tenant-admin'
  } catch (error) {
    console.error('Error navigating back to dashboard:', error)
  }
}

interface ExpenseStats {
  totalExpenses: number;
  pendingApprovals: number;
  approvedThisMonth: number;
  totalAmount: string;
}

interface RecentActivity {
  id: string;
  description: string;
  amount: string;
  status: 'approved' | 'pending' | 'rejected';
  timestamp: string;
}

interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  icon: React.ReactNode;
}

function ExpenseDashboardContent() {
  const searchParams = useSearchParams()
  const viewParam = searchParams ? searchParams.get('view') : null
  const [userRole, setUserRole] = useState<string | null>(null)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [expenses, setExpenses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<ExpenseStats>({
    totalExpenses: 245,
    pendingApprovals: 12,
    approvedThisMonth: 89,
    totalAmount: '₹2.5L'
  });
  const [employeeStats, setEmployeeStats] = useState<ExpenseStats>({
    totalExpenses: 0,
    pendingApprovals: 0,
    approvedThisMonth: 0,
    totalAmount: '₹0'
  });

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    const empId = getCurrentEmployeeId()
    setUserRole(role)
    setEmployeeId(empId)
    
    if (isEmployee && empId) {
      fetchEmployeeExpenses(empId)
    }
  }, [isEmployee, employeeId])

  const fetchEmployeeExpenses = async (empId: string) => {
    setLoading(true)
    try {
      const result = await fetchWithBrowserAuth(`/api/expenses?employeeId=${empId}`)
      const data = await result.json()
      
      if (data.success && data.data) {
        const employeeExpenses = Array.isArray(data.data) ? data.data : []
        setExpenses(employeeExpenses)
        
        // Calculate employee stats
        const totalExpenses = employeeExpenses.length
        const pendingApprovals = employeeExpenses.filter((e: any) => 
          e.status?.toLowerCase() === 'pending' || e.status?.toLowerCase() === 'submitted'
        ).length
        const approvedThisMonth = employeeExpenses.filter((e: any) => {
          const isApproved = e.status?.toLowerCase() === 'approved'
          const expenseDate = new Date(e.expenseDate || e.submissionDate)
          const now = new Date()
          const isThisMonth = expenseDate.getMonth() === now.getMonth() && 
                             expenseDate.getFullYear() === now.getFullYear()
          return isApproved && isThisMonth
        }).length
        
        const totalAmount = employeeExpenses.reduce((sum: number, e: any) => {
          return sum + (parseFloat(e.amount) || 0)
        }, 0)
        
        setEmployeeStats({
          totalExpenses,
          pendingApprovals,
          approvedThisMonth,
          totalAmount: totalAmount >= 100000 
            ? `₹${(totalAmount / 100000).toFixed(1)}L` 
            : `₹${totalAmount.toLocaleString('en-IN')}`
        })
      }
    } catch (error) {
      console.error('Error fetching expenses:', error)
    } finally {
      setLoading(false)
    }
  }

  const [recentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      description: 'Office supplies expense approved',
      amount: '₹15,000',
      status: 'approved',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      description: 'Travel expense submitted by John Doe',
      amount: '₹8,500',
      status: 'pending',
      timestamp: '4 hours ago'
    },
    {
      id: '3',
      description: 'Vendor payment processed',
      amount: '₹25,000',
      status: 'approved',
      timestamp: '1 day ago'
    },
    {
      id: '4',
      description: 'Monthly expense report generated',
      amount: '',
      status: 'approved',
      timestamp: '3 days ago'
    }
  ]);

  const [categoryBreakdown] = useState<CategoryBreakdown[]>([
    { category: 'Office Rent', amount: 45000, percentage: 18, icon: <Building2 className="h-4 w-4" /> },
    { category: 'Utilities', amount: 12000, percentage: 5, icon: <Zap className="h-4 w-4" /> },
    { category: 'Salaries', amount: 120000, percentage: 48, icon: <Users className="h-4 w-4" /> },
    { category: 'Equipment', amount: 15000, percentage: 6, icon: <Wrench className="h-4 w-4" /> },
    { category: 'Travel', amount: 8500, percentage: 3, icon: <Car className="h-4 w-4" /> },
    { category: 'Communication', amount: 5000, percentage: 2, icon: <Phone className="h-4 w-4" /> },
    { category: 'Medical', amount: 12000, percentage: 5, icon: <Heart className="h-4 w-4" /> },
    { category: 'Training', amount: 8000, percentage: 3, icon: <BookOpen className="h-4 w-4" /> },
    { category: 'Meals', amount: 6000, percentage: 2, icon: <Utensils className="h-4 w-4" /> },
    { category: 'Marketing', amount: 18000, percentage: 7, icon: <Target className="h-4 w-4" /> },
    { category: 'Maintenance', amount: 4500, percentage: 2, icon: <Home className="h-4 w-4" /> },
    { category: 'Supplies', amount: 3000, percentage: 1, icon: <Package className="h-4 w-4" /> }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'rejected': return <X className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };

  // Employee View
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6 md:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleBackToShell('financial_referrer')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    💰 My Expenses
                  </h1>
                </div>
              </div>
              <Link href="/expenses/submit?view=employee">
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Submit Expense
                </Button>
              </Link>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
              View and manage your expense submissions
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-600 dark:text-gray-400">Loading expenses...</div>
            </div>
          ) : (
            <>
              {/* Employee Expense Overview Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
                <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">My Expenses</p>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.totalExpenses}</p>
                      </div>
                      <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                        <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approval</p>
                        <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{employeeStats.pendingApprovals}</p>
                      </div>
                      <div className="p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                        <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Approved This Month</p>
                        <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{employeeStats.approvedThisMonth}</p>
                      </div>
                      <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                        <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.totalAmount}</p>
                      </div>
                      <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                        <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Expenses List */}
              <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    My Expense Submissions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {expenses.length === 0 ? (
                    <div className="text-center py-12">
                      <Receipt className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Expenses Found</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">You haven't submitted any expenses yet.</p>
                      <Link href="/expenses/submit?view=employee">
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Plus className="h-4 w-4 mr-2" />
                          Submit Your First Expense
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {expenses.slice(0, 10).map((expense) => (
                        <div 
                          key={expense.id} 
                          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <Badge className={getStatusColor(expense.status?.toLowerCase() || 'pending')}>
                                {getStatusIcon(expense.status?.toLowerCase() || 'pending')}
                                <span className="ml-1 capitalize">{expense.status || 'Pending'}</span>
                              </Badge>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {expense.category || 'N/A'}
                              </span>
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                              {expense.description || 'No description'}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(expense.expenseDate || expense.submissionDate).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric' 
                              })}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900 dark:text-white">
                                ₹{parseFloat(expense.amount || 0).toLocaleString('en-IN')}
                              </p>
                              {expense.currency && expense.currency !== 'INR' && (
                                <p className="text-xs text-gray-500 dark:text-gray-500">{expense.currency}</p>
                              )}
                            </div>
                            <Link href={`/expenses/${expense.id}?view=employee`}>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </Button>
                            </Link>
                          </div>
                        </div>
                      ))}
                      {expenses.length > 10 && (
                        <div className="text-center pt-4">
                          <Link href="/expenses/list?view=employee">
                            <Button variant="outline">
                              View All Expenses ({expenses.length})
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    )
  }

  // Admin/Manager View
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/financial" label="Back to Financial" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  💰 Expense Dashboard
                </h1>
              </div>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Manage and track all company expenses
          </p>
        </div>

        {/* Expense Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
          <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalExpenses}</p>
                </div>
                <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approvals</p>
                  <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pendingApprovals}</p>
                </div>
                <div className="p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Approved This Month</p>
                  <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{stats.approvedThisMonth}</p>
                </div>
                <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAmount}</p>
                </div>
                <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                  <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function ExpenseDashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    }>
      <ExpenseDashboardContent />
    </Suspense>
  )
}