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
  Activity
} from 'lucide-react'

export default function FinanceHeadDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for finance metrics
  const financeStats = {
    totalRevenue: 1250000,
    monthlyRevenue: 85000,
    expenses: 45000,
    profit: 40000,
    cashFlow: 35000,
    accountsReceivable: 125000,
    accountsPayable: 75000,
    budgetUtilization: 78
  }

  const pendingApprovals = [
    { id: 1, type: 'Expense Claim', amount: 2500, employee: 'John Smith', date: '2024-01-15', status: 'pending' },
    { id: 2, type: 'Purchase Order', amount: 15000, employee: 'Sarah Johnson', date: '2024-01-14', status: 'pending' },
    { id: 3, type: 'Budget Request', amount: 5000, employee: 'Mike Wilson', date: '2024-01-13', status: 'pending' },
    { id: 4, type: 'Invoice Approval', amount: 8500, employee: 'Lisa Brown', date: '2024-01-12', status: 'pending' }
  ]

  const recentTransactions = [
    { id: 1, description: 'Office Supplies Purchase', amount: 1200, type: 'expense', date: '2024-01-15' },
    { id: 2, description: 'Client Payment Received', amount: 25000, type: 'income', date: '2024-01-14' },
    { id: 3, description: 'Software License Renewal', amount: 3500, type: 'expense', date: '2024-01-13' },
    { id: 4, description: 'Consulting Revenue', amount: 15000, type: 'income', date: '2024-01-12' }
  ]

  const budgetOverview = [
    { category: 'Operations', budget: 50000, spent: 42000, percentage: 84 },
    { category: 'Marketing', budget: 25000, spent: 18000, percentage: 72 },
    { category: 'Technology', budget: 30000, spent: 22000, percentage: 73 },
    { category: 'HR', budget: 20000, spent: 15000, percentage: 75 }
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
              <h1 className="text-xl font-semibold text-gray-900">Finance Head Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {financeStats.pendingApprovals || 4}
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
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('budgets')}>
              <PieChart className="h-4 w-4 mr-2" />
              Budgets
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('transactions')}>
              <Receipt className="h-4 w-4 mr-2" />
              Transactions
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('reports')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('approvals')}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Approvals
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
              <TabsTrigger value="budgets">Budgets</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${financeStats.totalRevenue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+12.5%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Profit</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${financeStats.profit.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+8.2%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Cash Flow</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${financeStats.cashFlow.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+5.1%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
                    <PieChart className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{financeStats.budgetUtilization}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-orange-600">+2.3%</span> from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common finance management tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Calculator className="h-6 w-6 mb-2" />
                      <span className="text-sm">Budget Planning</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Receipt className="h-6 w-6 mb-2" />
                      <span className="text-sm">Expense Review</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span className="text-sm">Financial Reports</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <CreditCard className="h-6 w-6 mb-2" />
                      <span className="text-sm">Payment Processing</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Approvals */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>Items requiring your approval</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingApprovals.map((approval) => (
                      <div key={approval.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Receipt className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{approval.type}</p>
                            <p className="text-sm text-gray-600">${approval.amount.toLocaleString()} • {approval.employee}</p>
                            <p className="text-xs text-gray-500">{approval.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" onClick={handleEye}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" onClick={handleCheckCircle}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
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
                          <div className={`p-2 rounded-lg ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'}`}>
                            {transaction.type === 'income' ? (
                              <ArrowUpRight className="h-4 w-4 text-green-600" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-gray-600">{transaction.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                            {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                          </p>
                          <Badge variant={transaction.type === 'income' ? 'default' : 'secondary'}>
                            {transaction.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Budgets Tab */}
            <TabsContent value="budgets" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Budget Overview</CardTitle>
                  <CardDescription>Current budget status across departments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {budgetOverview.map((budget) => (
                      <div key={budget.category} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{budget.category}</span>
                          <span className="text-sm text-gray-600">
                            ${budget.spent.toLocaleString()} / ${budget.budget.toLocaleString()}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${budget.percentage > 80 ? 'bg-red-500' : budget.percentage > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                            style={{ width: `${budget.percentage}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500">{budget.percentage}% utilized</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="transactions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Management</CardTitle>
                  <CardDescription>Manage all financial transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Transaction management interface would go here...</p>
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

            <TabsContent value="approvals" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Management</CardTitle>
                  <CardDescription>Manage all pending approvals</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Approval management interface would go here...</p>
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
