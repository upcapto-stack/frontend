'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  BarChart3, 
  FileText, 
  Calculator,
  CreditCard,
  Banknote,
  Receipt,
  AlertCircle,
  CheckCircle,
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Users,
  Building2,
  Calendar,
  Clock,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Plus,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Receipt as ReceiptIcon
} from 'lucide-react'

export default function FinanceStaffDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for finance staff metrics
  const financeStats = {
    processedInvoices: 45,
    pendingApprovals: 8,
    completedTasks: 32,
    avgProcessingTime: 2.5,
    monthlyExpenses: 25000,
    costSavings: 3500,
    accuracyRate: 98.5,
    overduePayments: 3
  }

  const pendingTasks = [
    { id: 1, task: 'Process Invoice', vendor: 'ABC Supplies', amount: 2500, priority: 'high', dueDate: '2024-01-20' },
    { id: 2, task: 'Reconcile Account', vendor: 'XYZ Corp', amount: 0, priority: 'medium', dueDate: '2024-01-18' },
    { id: 3, task: 'Update Budget', vendor: 'Internal', amount: 0, priority: 'low', dueDate: '2024-01-25' },
    { id: 4, task: 'Process Expense Claim', vendor: 'Employee', amount: 800, priority: 'high', dueDate: '2024-01-17' }
  ]

  const recentTransactions = [
    { id: 1, description: 'Invoice Processed', vendor: 'ABC Supplies', amount: 2500, type: 'expense', date: '2024-01-15' },
    { id: 2, description: 'Payment Received', vendor: 'Client XYZ', amount: 15000, type: 'income', date: '2024-01-14' },
    { id: 3, description: 'Expense Claim Processed', vendor: 'Employee', amount: 800, type: 'expense', date: '2024-01-13' },
    { id: 4, description: 'Account Reconciled', vendor: 'Bank ABC', amount: 0, type: 'reconciliation', date: '2024-01-12' }
  ]

  const expenseCategories = [
    { category: 'Office Supplies', amount: 2500, percentage: 25, trend: 'up' },
    { category: 'Travel', amount: 1800, percentage: 18, trend: 'down' },
    { category: 'Software', amount: 3200, percentage: 32, trend: 'up' },
    { category: 'Utilities', amount: 1500, percentage: 15, trend: 'stable' }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEye = () => {
    console.log('View details clicked')
  }

  const handleCheckCircle = () => {
    console.log('Approve clicked')
  }

  const handleSettings = () => {
    console.log('Settings clicked')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="mr-2 lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Finance Staff Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {financeStats.pendingApprovals}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
                <DollarSign className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
        </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:w-64 bg-white shadow-sm`}>
          <nav className="p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('overview')}>
              <Home className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('invoices')}>
              <ReceiptIcon className="h-4 w-4 mr-2" />
              Invoices
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('expenses')}>
              <Receipt className="h-4 w-4 mr-2" />
              Expenses
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('payments')}>
              <CreditCard className="h-4 w-4 mr-2" />
              Payments
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('reports')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('settings')}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="expenses">Expenses</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Processed Invoices</CardTitle>
                    <ReceiptIcon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{financeStats.processedInvoices}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+5</span> this week
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Expenses</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${financeStats.monthlyExpenses.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">-2.1%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{financeStats.accuracyRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.2%</span> improvement
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{financeStats.avgProcessingTime}h</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">-0.3h</span> improvement
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common finance staff tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Plus className="h-6 w-6 mb-2" />
                      <span className="text-sm">New Invoice</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Receipt className="h-6 w-6 mb-2" />
                      <span className="text-sm">Process Expense</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <CreditCard className="h-6 w-6 mb-2" />
                      <span className="text-sm">Record Payment</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span className="text-sm">Generate Report</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Tasks</CardTitle>
                  <CardDescription>Tasks requiring your attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${task.priority === 'high' ? 'bg-red-100' : task.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                            <AlertCircle className={`h-4 w-4 ${task.priority === 'high' ? 'text-red-600' : task.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'}`} />
                          </div>
                          <div>
                            <p className="font-medium">{task.task}</p>
                            <p className="text-sm text-gray-600">{task.vendor}</p>
                            <p className="text-xs text-gray-500">Due: {task.dueDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {task.amount > 0 && (
                            <span className="text-sm font-medium">${task.amount.toLocaleString()}</span>
                          )}
                          <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'secondary' : 'default'}>
                            {task.priority}
                          </Badge>
                          <Button size="sm" onClick={handleEye}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Latest financial activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${transaction.type === 'income' ? 'bg-green-100' : transaction.type === 'expense' ? 'bg-red-100' : 'bg-blue-100'}`}>
                            {transaction.type === 'income' ? (
                              <ArrowUpRight className="h-4 w-4 text-green-600" />
                            ) : transaction.type === 'expense' ? (
                              <ArrowDownRight className="h-4 w-4 text-red-600" />
                            ) : (
                              <RefreshCw className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-gray-600">{transaction.vendor}</p>
                            <p className="text-xs text-gray-500">{transaction.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {transaction.amount > 0 && (
                            <p className={`font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                              {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                            </p>
                          )}
                          <Badge variant={transaction.type === 'income' ? 'default' : transaction.type === 'expense' ? 'secondary' : 'outline'}>
                            {transaction.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Expense Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Expense Categories</CardTitle>
                  <CardDescription>Monthly expense breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {expenseCategories.map((category) => (
                      <div key={category.category} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <PieChart className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{category.category}</p>
                            <p className="text-sm text-gray-600">{category.percentage}% of total</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${category.amount.toLocaleString()}</p>
                          <Badge variant={category.trend === 'up' ? 'destructive' : category.trend === 'down' ? 'default' : 'secondary'}>
                            {category.trend}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="invoices" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Invoice Management</CardTitle>
                  <CardDescription>Process and manage invoices</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Invoice management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="expenses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Expense Management</CardTitle>
                  <CardDescription>Track and process expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Expense management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payments" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Processing</CardTitle>
                  <CardDescription>Process payments and transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Payment processing interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Financial Reports</CardTitle>
                  <CardDescription>Generate and view financial reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Financial reports interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Finance Settings</CardTitle>
                  <CardDescription>Configure finance module settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Finance settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
