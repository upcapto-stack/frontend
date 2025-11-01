'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Building2,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  FileText,
  FileBarChart,
  Clock,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Download,
  RefreshCw,
  Receipt,
  PieChart,
  Banknote,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  Search,
  Home,
  Calculator,
  Shield,
  Target,
  Calendar,
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Filter,
  Upload,
  Landmark,
  Coins,
  PiggyBank,
  ShoppingCart,
  Wrench,
  Truck,
  IndianRupee,
  Laptop,
  Briefcase,
  Car,
  Receipt as ReceiptIcon,
  FileSpreadsheet,
  Mail,
  Tag,
  Hash,
  Percent,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  Building,
  Database,
  Layers,
  AlertTriangle,
  BarChart,
  Smartphone,
  Save,
  Calendar as CalendarIcon
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface PLEntry {
  id: string
  period: string
  revenue: {
    sales: number
    serviceIncome: number
    otherIncome: number
  }
  expenses: {
    cogs: number
    operating: number
    admin: number
    marketing: number
    depreciation: number
    interest: number
    tax: number
  }
  notes: string
  createdAt: string
  updatedAt: string
}

interface ExpenseEntry {
  id: string
  description: string
  amount: number
  category: string
  date: string
  status: 'pending' | 'approved' | 'rejected'
  employeeId: string
  employeeName: string
  receiptUrl?: string
}

export default function FinancialDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('pl')
  const [showPLDialog, setShowPLDialog] = useState(false)
  const [showExpenseDialog, setShowExpenseDialog] = useState(false)
  const [plEntries, setPLEntries] = useState<PLEntry[]>([])
  const [expenseEntries, setExpenseEntries] = useState<ExpenseEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [chunkError, setChunkError] = useState(false)

  // Form state for P&L
  const [plForm, setPLForm] = useState({
    period: '',
    revenue: {
      sales: 0,
      serviceIncome: 0,
      otherIncome: 0
    },
    expenses: {
      cogs: 0,
      operating: 0,
      admin: 0,
      marketing: 0,
      depreciation: 0,
      interest: 0,
      tax: 0
    },
    notes: ''
  })

  // Form state for Expense
  const [expenseForm, setExpenseForm] = useState({
    description: '',
    amount: 0,
    category: '',
    date: '',
    employeeId: '',
    employeeName: '',
    receiptUrl: ''
  })

  useEffect(() => {
    loadFinancialData()
    
    // Handle chunk loading errors
    const handleChunkError = (event: ErrorEvent) => {
      if (event.message.includes('Loading chunk') || event.message.includes('ChunkLoadError')) {
        setChunkError(true)
        setError('Failed to load application resources. Please refresh the page.')
      }
    }
    
    window.addEventListener('error', handleChunkError)
    
    return () => {
      window.removeEventListener('error', handleChunkError)
    }
  }, [])

  const loadFinancialData = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API calls
      const mockPLEntries: PLEntry[] = [
        {
          id: '1',
          period: '2024-01',
          revenue: {
            sales: 100000,
            serviceIncome: 25000,
            otherIncome: 5000
          },
          expenses: {
            cogs: 60000,
            operating: 30000,
            admin: 10000,
            marketing: 5000,
            depreciation: 2000,
            interest: 1000,
            tax: 8000
          },
          notes: 'Monthly P&L for January 2024',
          createdAt: '2024-01-31T18:00:00Z',
          updatedAt: '2024-01-31T18:00:00Z'
        },
        {
          id: '2',
          period: '2024-02',
          revenue: {
            sales: 120000,
            serviceIncome: 30000,
            otherIncome: 7000
          },
          expenses: {
            cogs: 70000,
            operating: 35000,
            admin: 12000,
            marketing: 6000,
            depreciation: 2000,
            interest: 1200,
            tax: 9500
          },
          notes: 'Monthly P&L for February 2024',
          createdAt: '2024-02-29T18:00:00Z',
          updatedAt: '2024-02-29T18:00:00Z'
        }
      ]

      const mockExpenseEntries: ExpenseEntry[] = [
        {
          id: '1',
          description: 'Office Supplies',
          amount: 2500,
          category: 'Office Expenses',
          date: '2024-01-15',
          status: 'approved',
          employeeId: 'EMP001',
          employeeName: 'John Doe',
          receiptUrl: 'receipt1.pdf'
        },
        {
          id: '2',
          description: 'Client Meeting Lunch',
          amount: 1500,
          category: 'Entertainment',
          date: '2024-01-20',
          status: 'pending',
          employeeId: 'EMP002',
          employeeName: 'Jane Smith',
          receiptUrl: 'receipt2.pdf'
        },
        {
          id: '3',
          description: 'Travel Expenses',
          amount: 5000,
          category: 'Travel',
          date: '2024-01-25',
          status: 'approved',
          employeeId: 'EMP003',
          employeeName: 'Bob Johnson',
          receiptUrl: 'receipt3.pdf'
        }
      ]

      setPLEntries(mockPLEntries)
      setExpenseEntries(mockExpenseEntries)
    } catch (error) {
      console.error('Error loading financial data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePL = async () => {
    try {
      const newPLEntry: PLEntry = {
        id: Date.now().toString(),
        period: plForm.period,
        revenue: plForm.revenue,
        expenses: plForm.expenses,
        notes: plForm.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      setPLEntries([...plEntries, newPLEntry])
      setShowPLDialog(false)
      setPLForm({
        period: '',
        revenue: { sales: 0, serviceIncome: 0, otherIncome: 0 },
        expenses: { cogs: 0, operating: 0, admin: 0, marketing: 0, depreciation: 0, interest: 0, tax: 0 },
        notes: ''
      })
    } catch (error) {
      console.error('Error creating P&L entry:', error)
    }
  }

  const handleCreateExpense = async () => {
    try {
      const newExpense: ExpenseEntry = {
        id: Date.now().toString(),
        description: expenseForm.description,
        amount: expenseForm.amount,
        category: expenseForm.category,
        date: expenseForm.date,
        status: 'pending',
        employeeId: expenseForm.employeeId,
        employeeName: expenseForm.employeeName,
        receiptUrl: expenseForm.receiptUrl
      }

      setExpenseEntries([...expenseEntries, newExpense])
      setShowExpenseDialog(false)
      setExpenseForm({
        description: '',
        amount: 0,
        category: '',
        date: '',
        employeeId: '',
        employeeName: '',
        receiptUrl: ''
      })
    } catch (error) {
      console.error('Error creating expense entry:', error)
    }
  }

  const calculateNetProfit = (entry: PLEntry) => {
    const totalRevenue = entry.revenue.sales + entry.revenue.serviceIncome + entry.revenue.otherIncome
    const totalExpenses = entry.expenses.cogs + entry.expenses.operating + entry.expenses.admin + 
                         entry.expenses.marketing + entry.expenses.depreciation + entry.expenses.interest + entry.expenses.tax
    return totalRevenue - totalExpenses
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Approved</span>
      case 'pending':
        return <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Pending</span>
      case 'rejected':
        return <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Rejected</span>
      default:
        return <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">{status}</span>
    }
  }

  const handleBack = () => {
    router.back()
  }

  const handleRetry = () => {
    setChunkError(false)
    setError(null)
    window.location.reload()
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  // Calculate totals
  const totalRevenue = plEntries.reduce((sum, entry) => 
    sum + entry.revenue.sales + entry.revenue.serviceIncome + entry.revenue.otherIncome, 0)
  const totalExpenses = plEntries.reduce((sum, entry) => 
    sum + entry.expenses.cogs + entry.expenses.operating + entry.expenses.admin + 
    entry.expenses.marketing + entry.expenses.depreciation + entry.expenses.interest + entry.expenses.tax, 0)
  const netProfit = totalRevenue - totalExpenses

  // Show error state if chunk loading failed
  if (chunkError) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Application Load Error
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Failed to load application resources. This might be due to a network issue or outdated cache.
          </p>
          <div className="space-x-4">
            <Button onClick={handleRetry} className="bg-blue-600 hover:bg-blue-700">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
            <Button onClick={handleRefresh} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Page
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <ProtectedComponent requiredPermissions={['view_financial', 'manage_financial']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        {/* Sidebar */}
        <div className={`fixed left-0 top-0 h-full w-80 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}>
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Finance Microservice</h2>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>P&L Management, Expense Tracking & Ledger</p>
              </div>
            </div>

            {/* Financial Modules */}
            <div className="space-y-1 max-h-96 overflow-y-auto">
              <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Core Financial</h3>
              
              <button onClick={() => setActiveTab('pl')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
                activeTab === 'pl' ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900') : 
                (darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900')
              }`}>
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">P&L Management</span>
              </button>

              <button onClick={() => setActiveTab('expenses')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
                activeTab === 'expenses' ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900') : 
                (darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900')
              }`}>
                <CreditCard className="h-4 w-4" />
                <span className="text-sm">Expense Tracking</span>
              </button>

              <button onClick={() => setActiveTab('ledger')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
                activeTab === 'ledger' ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900') : 
                (darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900')
              }`}>
                <FileText className="h-4 w-4" />
                <span className="text-sm">General Ledger</span>
              </button>

              <button onClick={() => setActiveTab('tds')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
                activeTab === 'tds' ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900') : 
                (darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900')
              }`}>
                <Percent className="h-4 w-4" />
                <span className="text-sm">TDS Management</span>
              </button>

              <button onClick={() => setActiveTab('reports')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
                activeTab === 'reports' ? (darkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900') : 
                (darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900')
              }`}>
                <FileBarChart className="h-4 w-4" />
                <span className="text-sm">Financial Reports</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:ml-80">
          {/* Header */}
          <header className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <div>
                    <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Financial Dashboard
                    </h1>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      P&L Management, Expense Tracking & Ledger
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    onClick={toggleDarkMode}
                    className="flex items-center gap-2"
                  >
                    {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    {darkMode ? 'Light' : 'Dark'}
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={toggleSidebar}
                    className="lg:hidden"
                  >
                    {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="p-6">
            {/* Error Display */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                  <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                  <Button
                    onClick={() => setError(null)}
                    variant="outline"
                    size="sm"
                    className="ml-auto"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Financial Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString()}</div>
                  <p className="text-xs text-gray-600">+12% from last month</p>
                </CardContent>
              </Card>

              <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString()}</div>
                  <p className="text-xs text-gray-600">+8% from last month</p>
                </CardContent>
              </Card>

              <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Net Profit</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                    ₹{netProfit.toLocaleString()}
                  </div>
                  <p className="text-xs text-gray-600">{netProfit >= 0 ? 'Profitable' : 'Loss'}</p>
                </CardContent>
              </Card>

              <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Cash Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">₹1,25,000</div>
                  <p className="text-xs text-gray-600">Operating cash flow</p>
                </CardContent>
              </Card>
            </div>

            {/* Financial Management Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-white/80 backdrop-blur-sm">
                <TabsTrigger value="pl">P&L Management</TabsTrigger>
                <TabsTrigger value="expenses">Expense Tracking</TabsTrigger>
                <TabsTrigger value="ledger">Ledger</TabsTrigger>
                <TabsTrigger value="tds">TDS</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="pl" className="mt-6">
                <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-green-600 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5" />
                          P&L Management
                        </CardTitle>
                        <CardDescription>Manage profit and loss statements</CardDescription>
                      </div>
                      <Dialog open={showPLDialog} onOpenChange={setShowPLDialog}>
                        <DialogTrigger asChild>
                          <Button className="bg-green-600 hover:bg-green-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Create P&L
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Create P&L Statement</DialogTitle>
                            <DialogDescription>
                              Create a new profit and loss statement
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="period">Period</Label>
                                <Select value={plForm.period} onValueChange={(value) => setPLForm({ ...plForm, period: value })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select period" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="2024-01">January 2024</SelectItem>
                                    <SelectItem value="2024-02">February 2024</SelectItem>
                                    <SelectItem value="2024-03">March 2024</SelectItem>
                                    <SelectItem value="2024-Q1">Q1 2024</SelectItem>
                                    <SelectItem value="2024-Q2">Q2 2024</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h3 className="text-lg font-semibold">Revenue</h3>
                              <div className="grid grid-cols-3 gap-4">
                                <div>
                                  <Label htmlFor="sales">Sales</Label>
                                  <Input
                                    id="sales"
                                    type="number"
                                    value={plForm.revenue.sales}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      revenue: { ...plForm.revenue, sales: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="serviceIncome">Service Income</Label>
                                  <Input
                                    id="serviceIncome"
                                    type="number"
                                    value={plForm.revenue.serviceIncome}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      revenue: { ...plForm.revenue, serviceIncome: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="otherIncome">Other Income</Label>
                                  <Input
                                    id="otherIncome"
                                    type="number"
                                    value={plForm.revenue.otherIncome}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      revenue: { ...plForm.revenue, otherIncome: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h3 className="text-lg font-semibold">Expenses</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="cogs">COGS</Label>
                                  <Input
                                    id="cogs"
                                    type="number"
                                    value={plForm.expenses.cogs}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, cogs: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="operating">Operating</Label>
                                  <Input
                                    id="operating"
                                    type="number"
                                    value={plForm.expenses.operating}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, operating: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="admin">Admin</Label>
                                  <Input
                                    id="admin"
                                    type="number"
                                    value={plForm.expenses.admin}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, admin: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="marketing">Marketing</Label>
                                  <Input
                                    id="marketing"
                                    type="number"
                                    value={plForm.expenses.marketing}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, marketing: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="depreciation">Depreciation</Label>
                                  <Input
                                    id="depreciation"
                                    type="number"
                                    value={plForm.expenses.depreciation}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, depreciation: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="interest">Interest</Label>
                                  <Input
                                    id="interest"
                                    type="number"
                                    value={plForm.expenses.interest}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, interest: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="tax">Tax</Label>
                                  <Input
                                    id="tax"
                                    type="number"
                                    value={plForm.expenses.tax}
                                    onChange={(e) => setPLForm({
                                      ...plForm,
                                      expenses: { ...plForm.expenses, tax: Number(e.target.value) }
                                    })}
                                    placeholder="0"
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <Label htmlFor="notes">Notes</Label>
                              <Textarea
                                id="notes"
                                value={plForm.notes}
                                onChange={(e) => setPLForm({ ...plForm, notes: e.target.value })}
                                placeholder="Additional notes about the P&L statement..."
                                rows={3}
                              />
                            </div>

                            <div className="flex justify-end space-x-2">
                              <Button variant="outline" onClick={() => setShowPLDialog(false)}>
                                Cancel
                              </Button>
                              <Button onClick={handleCreatePL}>
                                <Save className="w-4 h-4 mr-2" />
                                Save P&L
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {plEntries.map((entry) => (
                        <div key={entry.id} className="border border-gray-200 bg-gray-50 p-4 rounded-lg">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="font-medium text-gray-900">Period: {entry.period}</h3>
                              <p className="text-sm text-gray-600">{entry.notes}</p>
                            </div>
                            <div className="text-right">
                              <div className={`text-lg font-bold ${calculateNetProfit(entry) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                Net Profit: ₹{calculateNetProfit(entry).toLocaleString()}
                              </div>
                              <div className="text-sm text-gray-600">
                                Revenue: ₹{(entry.revenue.sales + entry.revenue.serviceIncome + entry.revenue.otherIncome).toLocaleString()}
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2">Revenue</h4>
                              <div className="space-y-1">
                                <div className="flex justify-between">
                                  <span>Sales:</span>
                                  <span>₹{entry.revenue.sales.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Service Income:</span>
                                  <span>₹{entry.revenue.serviceIncome.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Other Income:</span>
                                  <span>₹{entry.revenue.otherIncome.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2">Expenses</h4>
                              <div className="space-y-1">
                                <div className="flex justify-between">
                                  <span>COGS:</span>
                                  <span>₹{entry.expenses.cogs.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Operating:</span>
                                  <span>₹{entry.expenses.operating.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Admin:</span>
                                  <span>₹{entry.expenses.admin.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Marketing:</span>
                                  <span>₹{entry.expenses.marketing.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Depreciation:</span>
                                  <span>₹{entry.expenses.depreciation.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Interest:</span>
                                  <span>₹{entry.expenses.interest.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Tax:</span>
                                  <span>₹{entry.expenses.tax.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-4">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4 mr-2" />
                              Export
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="expenses" className="mt-6">
                <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-blue-600 flex items-center gap-2">
                          <CreditCard className="w-5 h-5" />
                          Expense Tracking
                        </CardTitle>
                        <CardDescription>Track and manage business expenses</CardDescription>
                      </div>
                      <Dialog open={showExpenseDialog} onOpenChange={setShowExpenseDialog}>
                        <DialogTrigger asChild>
                          <Button className="bg-blue-600 hover:bg-blue-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Expense
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Add New Expense</DialogTitle>
                            <DialogDescription>
                              Add a new business expense entry
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="description">Description</Label>
                                <Input
                                  id="description"
                                  value={expenseForm.description}
                                  onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                                  placeholder="Expense description"
                                />
                              </div>
                              <div>
                                <Label htmlFor="amount">Amount</Label>
                                <Input
                                  id="amount"
                                  type="number"
                                  value={expenseForm.amount}
                                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: Number(e.target.value) })}
                                  placeholder="0"
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="category">Category</Label>
                                <Select value={expenseForm.category} onValueChange={(value) => setExpenseForm({ ...expenseForm, category: value })}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Office Expenses">Office Expenses</SelectItem>
                                    <SelectItem value="Travel">Travel</SelectItem>
                                    <SelectItem value="Entertainment">Entertainment</SelectItem>
                                    <SelectItem value="Marketing">Marketing</SelectItem>
                                    <SelectItem value="Utilities">Utilities</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="date">Date</Label>
                                <Input
                                  id="date"
                                  type="date"
                                  value={expenseForm.date}
                                  onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="employeeId">Employee ID</Label>
                                <Input
                                  id="employeeId"
                                  value={expenseForm.employeeId}
                                  onChange={(e) => setExpenseForm({ ...expenseForm, employeeId: e.target.value })}
                                  placeholder="EMP001"
                                />
                              </div>
                              <div>
                                <Label htmlFor="employeeName">Employee Name</Label>
                                <Input
                                  id="employeeName"
                                  value={expenseForm.employeeName}
                                  onChange={(e) => setExpenseForm({ ...expenseForm, employeeName: e.target.value })}
                                  placeholder="John Doe"
                                />
                              </div>
                            </div>
                            <div>
                              <Label htmlFor="receiptUrl">Receipt URL</Label>
                              <Input
                                id="receiptUrl"
                                value={expenseForm.receiptUrl}
                                onChange={(e) => setExpenseForm({ ...expenseForm, receiptUrl: e.target.value })}
                                placeholder="receipt.pdf"
                              />
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline" onClick={() => setShowExpenseDialog(false)}>
                                Cancel
                              </Button>
                              <Button onClick={handleCreateExpense}>
                                <Save className="w-4 h-4 mr-2" />
                                Save Expense
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {expenseEntries.map((expense) => (
                        <div key={expense.id} className="border border-gray-200 bg-gray-50 p-4 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-4">
                                <div>
                                  <div className="font-medium text-gray-900">{expense.description}</div>
                                  <div className="text-sm text-gray-600">
                                    {expense.category} • {expense.employeeName} ({expense.employeeId})
                                  </div>
                                  <div className="text-sm text-gray-600">
                                    Date: {expense.date} • Amount: ₹{expense.amount.toLocaleString()}
                                  </div>
                                </div>
                                <div className="text-right">
                                  {getStatusBadge(expense.status)}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              {expense.status === 'pending' && (
                                <Button variant="outline" size="sm" className="text-green-600">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Approve
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ledger" className="mt-6">
                <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <CardHeader>
                    <CardTitle className="text-purple-600 flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      General Ledger
                    </CardTitle>
                    <CardDescription>View and manage general ledger entries</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">General Ledger interface will be implemented here</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tds" className="mt-6">
                <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <CardHeader>
                    <CardTitle className="text-orange-600 flex items-center gap-2">
                      <Percent className="w-5 h-5" />
                      TDS Management
                    </CardTitle>
                    <CardDescription>Manage Tax Deducted at Source</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Percent className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">TDS Management interface will be implemented here</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="mt-6">
                <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <CardHeader>
                    <CardTitle className="text-indigo-600 flex items-center gap-2">
                      <FileBarChart className="w-5 h-5" />
                      Financial Reports
                    </CardTitle>
                    <CardDescription>Generate and view financial reports</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <FileBarChart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">Financial Reports interface will be implemented here</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </ProtectedComponent>
  )
}