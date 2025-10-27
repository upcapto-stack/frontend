'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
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
  Smartphone
} from 'lucide-react'

export default function FinancialDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleBack = () => {
    router.back()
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

  return (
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
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>All Financial Modules</p>
            </div>
          </div>

          {/* All Financial Modules - Complete 74 Modules */}
          <div className="space-y-1 max-h-96 overflow-y-auto">
            
            {/* 📊 CORE ACCOUNTING */}
            <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Core Accounting</h3>
            
            <button onClick={() => handleModuleClick('/financial/chart-of-accounts')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BookOpen className="h-4 w-4" />
              <span className="text-sm">Chart of Accounts</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/ledger')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileText className="h-4 w-4" />
              <span className="text-sm">General Ledger</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/journal-entries')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Receipt className="h-4 w-4" />
              <span className="text-sm">Journal Entries</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/trial-balance')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Trial Balance</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/accounts')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Users className="h-4 w-4" />
              <span className="text-sm">Accounts</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/account-hierarchy')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Layers className="h-4 w-4" />
              <span className="text-sm">Account Hierarchy</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/account-validation')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <CheckCircle className="h-4 w-4" />
              <span className="text-sm">Account Validation</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/audit')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Shield className="h-4 w-4" />
              <span className="text-sm">Audit Trail</span>
            </button>

            {/* 📈 FINANCIAL REPORTS */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📈 Financial Reports</h3>

            <button onClick={() => handleModuleClick('/financial/profit-loss')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Profit & Loss</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/balance-sheet')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart className="h-4 w-4" />
              <span className="text-sm">Balance Sheet</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/cash-flow')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <TrendingDown className="h-4 w-4" />
              <span className="text-sm">Cash Flow Statement</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/aged-receivables')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Clock className="h-4 w-4" />
              <span className="text-sm">Aged Receivables</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/aged-payables')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Clock className="h-4 w-4" />
              <span className="text-sm">Aged Payables</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/pl')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <PieChart className="h-4 w-4" />
              <span className="text-sm">P&L Statements</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/pl-statements')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileBarChart className="h-4 w-4" />
              <span className="text-sm">P&L Management</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/income')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">Income Statement</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/reports')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileText className="h-4 w-4" />
              <span className="text-sm">Financial Reports</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/consolidation')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Layers className="h-4 w-4" />
              <span className="text-sm">Consolidation</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/risk')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">Risk Analysis</span>
            </button>

            {/* 💰 ACCOUNT MANAGEMENT */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>💰 Account Management</h3>

            <button onClick={() => handleModuleClick('/financial/accounts-receivable')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <ArrowUpRight className="h-4 w-4" />
              <span className="text-sm">Accounts Receivable</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/accounts-payable')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <ArrowDownRight className="h-4 w-4" />
              <span className="text-sm">Accounts Payable</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/banking')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Landmark className="h-4 w-4" />
              <span className="text-sm">Banking</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/petty-cash')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <PiggyBank className="h-4 w-4" />
              <span className="text-sm">Petty Cash</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/payments')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <CreditCard className="h-4 w-4" />
              <span className="text-sm">Payments</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/bank-reconciliation')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <RefreshCw className="h-4 w-4" />
              <span className="text-sm">Bank Reconciliation</span>
            </button>

            {/* 🏛️ TAX & COMPLIANCE */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🏛️ Tax & Compliance</h3>

            <button onClick={() => handleModuleClick('/financial/tax-management')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Shield className="h-4 w-4" />
              <span className="text-sm">Tax Management</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/tax-management/gst')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Shield className="h-4 w-4" />
              <span className="text-sm">GST Management</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/tax-management/tds')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Percent className="h-4 w-4" />
              <span className="text-sm">TDS Management</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/tax-management/income-tax')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Calculator className="h-4 w-4" />
              <span className="text-sm">Income Tax</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/tds')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileText className="h-4 w-4" />
              <span className="text-sm">TDS System</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/taxes')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Receipt className="h-4 w-4" />
              <span className="text-sm">Tax Returns</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/compliance')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <CheckCircle className="h-4 w-4" />
              <span className="text-sm">Compliance</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/treasury')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Building className="h-4 w-4" />
              <span className="text-sm">Treasury</span>
            </button>

      {/* 📊 PLANNING & ANALYSIS */}
      <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Planning & Analysis</h3>

      <button onClick={() => handleModuleClick('/financial/budget-dashboard')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <BarChart3 className="h-4 w-4" />
        <span className="text-sm">Budget Dashboard</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/budget-creation')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <Target className="h-4 w-4" />
        <span className="text-sm">Budget Creation</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/budget-vs-actual')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <TrendingUp className="h-4 w-4" />
        <span className="text-sm">Budget vs Actual</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/variance-analysis')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <BarChart3 className="h-4 w-4" />
        <span className="text-sm">Variance Analysis</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/capital-budgeting')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <Building className="h-4 w-4" />
        <span className="text-sm">Capital Budgeting</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/budget-settings')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <Settings className="h-4 w-4" />
        <span className="text-sm">Budget Settings</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/forecasting')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <TrendingUp className="h-4 w-4" />
        <span className="text-sm">Financial Forecasting</span>
      </button>

      <button onClick={() => handleModuleClick('/financial/cost-center')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
        darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}>
        <Building className="h-4 w-4" />
        <span className="text-sm">Cost Center</span>
      </button>

            {/* 🏢 BUSINESS OPERATIONS */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🏢 Business Operations</h3>

            <button onClick={() => handleModuleClick('/financial/invoicing')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Receipt className="h-4 w-4" />
              <span className="text-sm">Invoicing</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/expenses')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <CreditCard className="h-4 w-4" />
              <span className="text-sm">Expense Management</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/payroll')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Users className="h-4 w-4" />
              <span className="text-sm">Payroll</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/asset-management')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Building className="h-4 w-4" />
              <span className="text-sm">Asset Management</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/journal')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BookOpen className="h-4 w-4" />
              <span className="text-sm">Journal</span>
            </button>

            {/* 📋 ADVANCED FEATURES */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📋 Advanced Features</h3>

            <button onClick={() => handleModuleClick('/financial/consolidation')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Layers className="h-4 w-4" />
              <span className="text-sm">Consolidation</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/audit')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Shield className="h-4 w-4" />
              <span className="text-sm">Audit Trail</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/settings')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Settings className="h-4 w-4" />
              <span className="text-sm">Settings</span>
            </button>

            <button onClick={() => handleModuleClick('/financial/dashboard')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Dashboard</span>
            </button>

            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>💰 Budget & Planning</h3>

            <button onClick={() => handleModuleClick('/budget-vs-actual')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Budget vs Actual</span>
            </button>

            <button onClick={() => handleModuleClick('/variance-analysis')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <ArrowUpDown className="h-4 w-4" />
              <span className="text-sm">Variance Analysis</span>
            </button>

            <button onClick={() => handleModuleClick('/capital-budgeting')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Target className="h-4 w-4" />
              <span className="text-sm">Capital Budgeting</span>
            </button>

            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Additional Reports</h3>

            <button onClick={() => handleModuleClick('/management-reports')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileText className="h-4 w-4" />
              <span className="text-sm">Management Reports</span>
            </button>

            <button onClick={() => handleModuleClick('/custom-reports')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileSpreadsheet className="h-4 w-4" />
              <span className="text-sm">Custom Reports</span>
            </button>

            <button onClick={() => handleModuleClick('/dashboard')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Financial Dashboard</span>
            </button>

            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🏛️ Tax Management</h3>

            <button onClick={() => handleModuleClick('/tax-calculations')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Calculator className="h-4 w-4" />
              <span className="text-sm">Tax Calculations</span>
            </button>

            <button onClick={() => handleModuleClick('/compliance-tracking')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Shield className="h-4 w-4" />
              <span className="text-sm">Compliance Tracking</span>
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
                    Complete Financial Management System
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Quick Stats */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Revenue</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>₹2,45,000</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Expenses</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>₹1,85,000</p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-500" />
              </div>
            </div>

            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Net Profit</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>₹60,000</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Cash Flow</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>₹1,25,000</p>
                </div>
                <Wallet className="h-8 w-8 text-purple-500" />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'} mb-8`}>
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                onClick={() => handleModuleClick('/chart-of-accounts')}
                className="flex items-center gap-2 h-12"
              >
                <BookOpen className="h-4 w-4" />
                Chart of Accounts
              </Button>
              
              <Button
                onClick={() => handleModuleClick('/general-ledger')}
                className="flex items-center gap-2 h-12"
              >
                <FileText className="h-4 w-4" />
                General Ledger
              </Button>
              
              <Button
                onClick={() => handleModuleClick('/profit-loss')}
                className="flex items-center gap-2 h-12"
              >
                <TrendingUp className="h-4 w-4" />
                Profit & Loss
              </Button>
              
              <Button
                onClick={() => handleModuleClick('/balance-sheet')}
                className="flex items-center gap-2 h-12"
              >
                <BarChart className="h-4 w-4" />
                Balance Sheet
              </Button>
            </div>
          </div>

          {/* Recent Activities */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Activities</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  New journal entry created - ₹5,000
                </span>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} ml-auto`}>
                  2 hours ago
                </span>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Invoice generated for Client ABC
                </span>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} ml-auto`}>
                  4 hours ago
                </span>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Expense report submitted
                </span>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} ml-auto`}>
                  6 hours ago
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}