'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  BookOpen, 
  Plus, 
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Download,
  Upload,
  DollarSign,
  TrendingUp,
  BarChart3,
  FileText,
  ChevronDown,
  ChevronRight,
  Building,
  Banknote,
  Wallet,
  Receipt,
  Calculator,
  PieChart,
  Target,
  Settings,
  FileSpreadsheet,
  Mail,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  XCircle,
  X,
  Calendar,
  Tag,
  Hash,
  Percent,
  IndianRupee,
  Building2,
  Car,
  Laptop,
  Briefcase,
  TrendingDown,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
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
  Package,
  ArrowLeft
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

// Account Types and Icons
const ACCOUNT_TYPES = {
  ASSETS: { name: 'Assets', icon: Building, color: 'text-blue-600', bgColor: 'bg-blue-50' },
  LIABILITIES: { name: 'Liabilities', icon: CreditCard, color: 'text-red-600', bgColor: 'bg-red-50' },
  EQUITY: { name: 'Equity', icon: PiggyBank, color: 'text-green-600', bgColor: 'bg-green-50' },
  REVENUE: { name: 'Revenue', icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-50' },
  EXPENSES: { name: 'Expenses', icon: TrendingDown, color: 'text-orange-600', bgColor: 'bg-orange-50' }
}

// Account Icons for different account types
const ACCOUNT_ICONS = {
  'Cash in Hand': Banknote,
  'Bank': Landmark,
  'Inventory': Package,
  'Accounts Receivable': Receipt,
  'Buildings': Building2,
  'Vehicles': Car,
  'Equipment': Laptop,
  'Investments': Coins,
  'Accounts Payable': CreditCard,
  'Loans': PiggyBank,
  'Owner\'s Equity': Users,
  'Sales Revenue': ShoppingCart,
  'Service Revenue': Wrench,
  'Operating Expenses': Calculator,
  'Administrative': Briefcase,
  'Marketing': Target
}

export default function ChartOfAccounts() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showAccountDetails, setShowAccountDetails] = useState(false)
  const [showGSTConfig, setShowGSTConfig] = useState(false)
  const [showBulkOperations, setShowBulkOperations] = useState(false)
  const [showHierarchyEditor, setShowHierarchyEditor] = useState(false)
  const [showBulkEditDialog, setShowBulkEditDialog] = useState(false)
  const [showMoveAccountsDialog, setShowMoveAccountsDialog] = useState(false)
  const [showConfigureHierarchyDialog, setShowConfigureHierarchyDialog] = useState(false)
  const [showEditAccountDialog, setShowEditAccountDialog] = useState(false)
  const [showReportDialog, setShowReportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [selectedAccountsForMove, setSelectedAccountsForMove] = useState<any[]>([])
  const [moveFormData, setMoveFormData] = useState({
    newParent: '',
    position: 'end',
    notes: ''
  })
  const [selectedAccount, setSelectedAccount] = useState<any>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editFormData, setEditFormData] = useState({
    accountCode: '',
    accountName: '',
    accountType: '',
    accountSubtype: '',
    parentAccount: '',
    description: '',
    isActive: true,
    isCashAccount: false,
    isBankAccount: false,
    isSystemAccount: false,
    allowNegativeBalance: false,
    gstApplicable: false,
    gstRate: 0,
    openingBalance: 0,
    notes: ''
  })
  const [reportData, setReportData] = useState<any>(null)
  const [exportFormat, setExportFormat] = useState('excel')
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [gstRates, setGSTRates] = useState([
    { id: 1, rate: 0, cgst: 0, sgst: 0, igst: 0, utgst: 0, description: 'Exempt Items', status: 'Active' },
    { id: 2, rate: 5, cgst: 2.5, sgst: 2.5, igst: 5, utgst: 2.5, description: 'Essential Items', status: 'Active' },
    { id: 3, rate: 12, cgst: 6, sgst: 6, igst: 12, utgst: 6, description: 'Standard Items', status: 'Active' },
    { id: 4, rate: 18, cgst: 9, sgst: 9, igst: 18, utgst: 9, description: 'Standard Items', status: 'Active' },
    { id: 5, rate: 28, cgst: 14, sgst: 14, igst: 28, utgst: 14, description: 'Luxury Items', status: 'Active' }
  ])
  const [hsnCodes, setHSNCodes] = useState([
    { id: 1, code: '9987', description: 'Business Support Services', gstRate: 18, status: 'Active' },
    { id: 2, code: '9986', description: 'Other Professional Services', gstRate: 18, status: 'Active' },
    { id: 3, code: '9985', description: 'Legal Services', gstRate: 18, status: 'Active' },
    { id: 4, code: '9984', description: 'Accounting Services', gstRate: 18, status: 'Active' },
    { id: 5, code: '9983', description: 'Management Consulting', gstRate: 18, status: 'Active' }
  ])
  const [newGSTRate, setNewGSTRate] = useState({
    rate: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    utgst: 0,
    description: '',
    status: 'Active'
  })
  const [newHSNCode, setNewHSNCode] = useState({
    code: '',
    description: '',
    gstRate: 18,
    status: 'Active'
  })
  const [showAddGSTRate, setShowAddGSTRate] = useState(false)
  const [showAddHSNCode, setShowAddHSNCode] = useState(false)
  const [expandedNodes, setExpandedNodes] = useState(new Set(['1000', '2000', '3000', '4000', '5000']))
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterLevel, setFilterLevel] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const handleBack = () => {
    router.back()
  }

  // Edit Account Handlers
  const handleEditAccount = () => {
    if (selectedAccount) {
      setEditFormData({
        accountCode: selectedAccount.code,
        accountName: selectedAccount.name,
        accountType: selectedAccount.type,
        accountSubtype: selectedAccount.subtype || '',
        parentAccount: selectedAccount.parent || '',
        description: selectedAccount.description || '',
        isActive: selectedAccount.isActive,
        isCashAccount: selectedAccount.isCashAccount || false,
        isBankAccount: selectedAccount.isBankAccount || false,
        isSystemAccount: selectedAccount.isSystemAccount || false,
        allowNegativeBalance: selectedAccount.allowNegativeBalance || false,
        gstApplicable: selectedAccount.gstApplicable || false,
        gstRate: selectedAccount.gstRate || 0,
        openingBalance: selectedAccount.openingBalance || 0,
        notes: selectedAccount.notes || ''
      })
      setShowEditAccountDialog(true)
    }
  }

  const handleSaveEdit = () => {
    // Here you would typically make an API call to update the account
    console.log('Saving account edit:', editFormData)
    // Simulate API call
    setTimeout(() => {
      setShowEditAccountDialog(false)
      setShowAccountDetails(false)
      // Show success message
      alert('Account updated successfully!')
    }, 1000)
  }

  // Generate Report Handlers
  const handleGenerateReport = () => {
    setIsGeneratingReport(true)
    // Simulate report generation
    setTimeout(() => {
      const mockReportData = {
        accountName: selectedAccount?.name || 'Account',
        reportDate: new Date().toLocaleDateString(),
        data: [
          { period: 'Current Month', balance: 125000, transactions: 45 },
          { period: 'Last Month', balance: 118000, transactions: 38 },
          { period: '3 Months Ago', balance: 105000, transactions: 42 }
        ],
        summary: {
          totalBalance: 125000,
          totalTransactions: 45,
          averageTransaction: 2777.78
        }
      }
      setReportData(mockReportData)
      setIsGeneratingReport(false)
      setShowReportDialog(true)
    }, 2000)
  }

  // Export Data Handlers
  const handleExportData = () => {
    setShowExportDialog(true)
  }

  const handleExportToFormat = (format: string) => {
    setIsExporting(true)
    setExportFormat(format)
    
    // Simulate export process
    setTimeout(() => {
      if (format === 'csv') {
        handleExportToCSV()
      } else if (format === 'excel') {
        handleExportToExcel()
      }
      
      setIsExporting(false)
      setShowExportDialog(false)
      alert(`Account data exported successfully as ${format.toUpperCase()}!`)
    }, 1500)
  }

  const handleExportToCSV = () => {
    if (!selectedAccount) return
    
    // Create CSV data for the account
    const csvData = [
      ['Account Code', 'Account Name', 'Account Type', 'Current Balance', 'Opening Balance', 'Status', 'GST Applicable', 'Created Date'],
      [
        selectedAccount.code,
        selectedAccount.name,
        selectedAccount.type,
        selectedAccount.balance?.toString() || '0',
        (selectedAccount.balance * 0.8)?.toString() || '0',
        'Active',
        selectedAccount.gstApplicable ? 'Yes' : 'No',
        new Date().toLocaleDateString()
      ]
    ]
    
    // Add transaction history if available
    csvData.push(['', '', '', '', '', '', '', ''])
    csvData.push(['Transaction History', '', '', '', '', '', '', ''])
    csvData.push(['Date', 'Description', 'Reference', 'Debit', 'Credit', 'Balance', 'Type', ''])
    
    // Mock transaction data
    const transactions = [
      { date: '2024-03-20', desc: 'Petty cash expense', ref: 'JE-001234', debit: '5000', credit: '0', balance: '120000', type: 'Expense' },
      { date: '2024-03-18', desc: 'Cash received', ref: 'JE-001233', debit: '0', credit: '2000', balance: '125000', type: 'Income' },
      { date: '2024-03-15', desc: 'Office supplies', ref: 'JE-001232', debit: '1500', credit: '0', balance: '123000', type: 'Expense' }
    ]
    
    transactions.forEach(txn => {
      csvData.push([txn.date, txn.desc, txn.ref, txn.debit, txn.credit, txn.balance, txn.type, ''])
    })
    
    // Convert to CSV string
    const csvString = csvData.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
    
    // Create and download file
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `account_${selectedAccount.code}_details.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleExportToExcel = () => {
    if (!selectedAccount) return
    
    // Create Excel-like data structure
    const excelData = {
      'Account Summary': [
        ['Account Code', selectedAccount.code],
        ['Account Name', selectedAccount.name],
        ['Account Type', selectedAccount.type],
        ['Current Balance', selectedAccount.balance?.toString() || '0'],
        ['Opening Balance', (selectedAccount.balance * 0.8)?.toString() || '0'],
        ['Status', 'Active'],
        ['GST Applicable', selectedAccount.gstApplicable ? 'Yes' : 'No'],
        ['Created Date', new Date().toLocaleDateString()]
      ],
      'Transaction History': [
        ['Date', 'Description', 'Reference', 'Debit', 'Credit', 'Balance', 'Type'],
        ['2024-03-20', 'Petty cash expense', 'JE-001234', '5000', '0', '120000', 'Expense'],
        ['2024-03-18', 'Cash received', 'JE-001233', '0', '2000', '125000', 'Income'],
        ['2024-03-15', 'Office supplies', 'JE-001232', '1500', '0', '123000', 'Expense']
      ]
    }
    
    // Convert to JSON for Excel-like export (simplified)
    const jsonData = JSON.stringify(excelData, null, 2)
    const blob = new Blob([jsonData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `account_${selectedAccount.code}_details.xlsx`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleExportReport = () => {
    console.log('Export Report clicked!')
    console.log('reportData:', reportData)
    console.log('selectedAccount:', selectedAccount)
    
    if (!selectedAccount) {
      alert('No account selected. Please select an account first.')
      return
    }
    
    try {
      // Create comprehensive report data
      const reportCSV = [
        ['Account Report', '', '', '', '', ''],
        ['Account Code', selectedAccount.code, '', '', '', ''],
        ['Account Name', selectedAccount.name, '', '', '', ''],
        ['Report Date', new Date().toLocaleDateString(), '', '', '', ''],
        ['', '', '', '', '', ''],
        ['Summary', '', '', '', '', ''],
        ['Total Balance', reportData?.summary?.totalBalance || selectedAccount.balance || 'N/A', '', '', '', ''],
        ['Total Transactions', reportData?.summary?.totalTransactions || 'N/A', '', '', '', ''],
        ['Average Transaction', reportData?.summary?.averageTransaction || 'N/A', '', '', '', ''],
        ['', '', '', '', '', ''],
        ['Historical Data', '', '', '', '', ''],
        ['Period', 'Balance', 'Transactions', 'Growth', 'Trend', ''],
      ]
      
      // Add historical data if available
      if (reportData?.data && Array.isArray(reportData.data)) {
        reportData.data.forEach((item: any) => {
          reportCSV.push([
            item.period || 'N/A',
            (item.balance || 0).toString(),
            (item.transactions || 0).toString(),
            'N/A',
            'N/A',
            ''
          ])
        })
      } else {
        // Add default historical data if no report data
        reportCSV.push(['Current Month', selectedAccount.balance || '0', 'N/A', 'N/A', 'N/A', ''])
        reportCSV.push(['Last Month', (selectedAccount.balance * 0.8) || '0', 'N/A', 'N/A', 'N/A', ''])
        reportCSV.push(['3 Months Ago', (selectedAccount.balance * 0.6) || '0', 'N/A', 'N/A', 'N/A', ''])
      }
      
      // Convert to CSV string
      const csvString = reportCSV.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
      
      // Create and download file
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `account_${selectedAccount.code}_report_${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      alert('Report exported successfully!')
    } catch (error) {
      console.error('Export error:', error)
      alert('Error exporting report. Please try again.')
    }
  }

  // GST Configuration Handlers
  const handleAddGSTRate = () => {
    const newRate = {
      id: gstRates.length + 1,
      ...newGSTRate
    }
    setGSTRates([...gstRates, newRate])
    setNewGSTRate({
      rate: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
      utgst: 0,
      description: '',
      status: 'Active'
    })
    setShowAddGSTRate(false)
    alert('GST Rate added successfully!')
  }

  const handleAddHSNCode = () => {
    const newCode = {
      id: hsnCodes.length + 1,
      ...newHSNCode
    }
    setHSNCodes([...hsnCodes, newCode])
    setNewHSNCode({
      code: '',
      description: '',
      gstRate: 18,
      status: 'Active'
    })
    setShowAddHSNCode(false)
    alert('HSN Code added successfully!')
  }

  const handleDeleteGSTRate = (id: number) => {
    if (confirm('Are you sure you want to delete this GST rate?')) {
      setGSTRates(gstRates.filter(rate => rate.id !== id))
      alert('GST Rate deleted successfully!')
    }
  }

  const handleDeleteHSNCode = (id: number) => {
    if (confirm('Are you sure you want to delete this HSN code?')) {
      setHSNCodes(hsnCodes.filter(code => code.id !== id))
      alert('HSN Code deleted successfully!')
    }
  }

  const handleToggleGSTRateStatus = (id: number) => {
    setGSTRates(gstRates.map(rate => 
      rate.id === id 
        ? { ...rate, status: rate.status === 'Active' ? 'Inactive' : 'Active' }
        : rate
    ))
  }

  const handleToggleHSNCodeStatus = (id: number) => {
    setHSNCodes(hsnCodes.map(code => 
      code.id === id 
        ? { ...code, status: code.status === 'Active' ? 'Inactive' : 'Active' }
        : code
    ))
  }
  
  const [formData, setFormData] = useState({
    accountCode: '',
    accountName: '',
    accountType: '',
    accountSubtype: '',
    parentAccount: '',
    description: '',
    isActive: true,
    isCashAccount: false,
    isBankAccount: false,
    isSystemAccount: false,
    allowNegativeBalance: false,
    requireApproval: false,
    approvalLimit: 0,
    gstApplicable: false,
    gstRate: 0,
    hsnCode: '',
    hsnDescription: '',
    openingBalance: 0,
    balanceType: 'debit',
    openingDate: '',
    notes: '',
    tags: []
  })

  // Comprehensive account hierarchy data
  const accountHierarchy = [
    {
      id: '1000',
      code: '1000',
      name: 'ASSETS',
      type: 'ASSETS',
      level: 1,
      balance: 24567890,
      isExpanded: expandedNodes.has('1000'),
      children: [
        {
          id: '1000-1099',
          code: '1000-1099',
      name: 'Current Assets',
          type: 'ASSETS',
          level: 2,
          balance: 12345678,
          isExpanded: expandedNodes.has('1000-1099'),
          children: [
            {
              id: '1001',
              code: '1001',
              name: 'Cash in Hand',
              type: 'ASSETS',
              level: 3,
              balance: 1234567,
              isLeaf: true,
              gstApplicable: false,
              isCashAccount: true
            },
            {
              id: '1002-1099',
              code: '1002-1099',
              name: 'Bank Accounts',
              type: 'ASSETS',
              level: 3,
              balance: 4567890,
              isExpanded: expandedNodes.has('1002-1099'),
              children: [
                {
                  id: '1002',
                  code: '1002',
                  name: 'HDFC Bank',
                  type: 'ASSETS',
                  level: 4,
                  balance: 2345678,
                  isLeaf: true,
                  isBankAccount: true
                },
                {
                  id: '1003',
                  code: '1003',
                  name: 'SBI Bank',
                  type: 'ASSETS',
                  level: 4,
                  balance: 2222212,
                  isLeaf: true,
                  isBankAccount: true
                },
                {
                  id: '1004',
                  code: '1004',
                  name: 'ICICI Bank',
                  type: 'ASSETS',
                  level: 4,
                  balance: 0,
                  isLeaf: true,
                  isBankAccount: true
                }
              ]
            },
            {
              id: '1010-1019',
              code: '1010-1019',
      name: 'Inventory',
              type: 'ASSETS',
              level: 3,
              balance: 6789012,
              isLeaf: true
            },
            {
              id: '1020-1029',
              code: '1020-1029',
              name: 'Accounts Receivable',
              type: 'ASSETS',
              level: 3,
              balance: 12345678,
              isLeaf: true
            }
          ]
        },
        {
          id: '1100-1199',
          code: '1100-1199',
          name: 'Fixed Assets',
          type: 'ASSETS',
          level: 2,
          balance: 8901234,
          isExpanded: expandedNodes.has('1100-1199'),
          children: [
            {
              id: '1101',
              code: '1101',
              name: 'Buildings',
              type: 'ASSETS',
              level: 3,
              balance: 4567890,
              isLeaf: true
            },
            {
              id: '1102',
              code: '1102',
              name: 'Vehicles',
              type: 'ASSETS',
              level: 3,
              balance: 2345678,
              isLeaf: true
            },
            {
              id: '1103',
              code: '1103',
              name: 'Equipment',
              type: 'ASSETS',
              level: 3,
              balance: 1987666,
              isLeaf: true
            }
          ]
        },
        {
          id: '1200-1299',
          code: '1200-1299',
          name: 'Investments',
          type: 'ASSETS',
          level: 2,
          balance: 3320978,
          isLeaf: true
        }
      ]
    },
    {
      id: '2000',
      code: '2000',
      name: 'LIABILITIES',
      type: 'LIABILITIES',
      level: 1,
      balance: 12345678,
      isExpanded: expandedNodes.has('2000'),
      children: [
        {
          id: '2000-2099',
          code: '2000-2099',
      name: 'Current Liabilities',
          type: 'LIABILITIES',
          level: 2,
          balance: 6789012,
          isExpanded: expandedNodes.has('2000-2099'),
          children: [
            {
              id: '2001',
              code: '2001',
      name: 'Accounts Payable',
              type: 'LIABILITIES',
              level: 3,
              balance: 3456789,
              isLeaf: true
            },
            {
              id: '2002',
              code: '2002',
              name: 'Short-term Loans',
              type: 'LIABILITIES',
              level: 3,
              balance: 2345678,
              isLeaf: true
            },
            {
              id: '2003',
              code: '2003',
              name: 'Accrued Expenses',
              type: 'LIABILITIES',
              level: 3,
              balance: 986545,
              isLeaf: true
            }
          ]
        },
        {
          id: '2100-2199',
          code: '2100-2199',
          name: 'Long-term Liabilities',
          type: 'LIABILITIES',
          level: 2,
          balance: 5556666,
          isLeaf: true
        }
      ]
    },
    {
      id: '3000',
      code: '3000',
      name: 'EQUITY',
      type: 'EQUITY',
      level: 1,
      balance: 12222212,
      isExpanded: expandedNodes.has('3000'),
      children: [
        {
          id: '3001',
          code: '3001',
          name: 'Owner\'s Equity',
          type: 'EQUITY',
          level: 2,
          balance: 100000000,
          isLeaf: true
        },
        {
          id: '3002',
          code: '3002',
      name: 'Retained Earnings',
          type: 'EQUITY',
          level: 2,
          balance: 2222212,
          isLeaf: true
        }
      ]
    },
    {
      id: '4000',
      code: '4000',
      name: 'REVENUE',
      type: 'REVENUE',
      level: 1,
      balance: 34567890,
      isExpanded: expandedNodes.has('4000'),
      children: [
        {
          id: '4001',
          code: '4001',
          name: 'Sales Revenue',
          type: 'REVENUE',
          level: 2,
          balance: 23456789,
          isLeaf: true
        },
        {
          id: '4002',
          code: '4002',
          name: 'Service Revenue',
          type: 'REVENUE',
          level: 2,
          balance: 8901234,
          isLeaf: true
        },
        {
          id: '4003',
          code: '4003',
          name: 'Other Income',
          type: 'REVENUE',
          level: 2,
          balance: 2209867,
          isLeaf: true
        }
      ]
    },
    {
      id: '5000',
      code: '5000',
      name: 'EXPENSES',
      type: 'EXPENSES',
      level: 1,
      balance: 22345678,
      isExpanded: expandedNodes.has('5000'),
      children: [
        {
          id: '5001',
          code: '5001',
          name: 'Operating Expenses',
          type: 'EXPENSES',
          level: 2,
          balance: 12345678,
          isLeaf: true
        },
        {
          id: '5002',
          code: '5002',
          name: 'Administrative',
          type: 'EXPENSES',
          level: 2,
          balance: 6789012,
          isLeaf: true
        },
        {
          id: '5003',
          code: '5003',
          name: 'Selling & Marketing',
          type: 'EXPENSES',
          level: 2,
          balance: 3210988,
          isLeaf: true
        }
      ]
    }
  ]

  // Dashboard statistics
  const dashboardStats = [
    { title: 'Total Accounts', value: '1,247', icon: FileText, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { title: 'Active Accounts', value: '1,198', icon: CheckCircle, color: 'text-green-600', bgColor: 'bg-green-50' },
    { title: 'Bank Accounts', value: '45', icon: Landmark, color: 'text-purple-600', bgColor: 'bg-purple-50' },
    { title: 'GST Enabled', value: '89', icon: Percent, color: 'text-orange-600', bgColor: 'bg-orange-50' }
  ]

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatCurrencyDetailed = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes)
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId)
    } else {
      newExpanded.add(nodeId)
    }
    setExpandedNodes(newExpanded)
  }

  const getAccountIcon = (accountName: string, accountType: string) => {
    const iconMap = {
      'Cash in Hand': Banknote,
      'Bank': Landmark,
      'HDFC Bank': Landmark,
      'SBI Bank': Landmark,
      'ICICI Bank': Landmark,
      'Inventory': Package,
      'Accounts Receivable': Receipt,
      'Buildings': Building2,
      'Vehicles': Car,
      'Equipment': Laptop,
      'Investments': Coins,
      'Accounts Payable': CreditCard,
      'Short-term Loans': PiggyBank,
      'Long-term Loans': PiggyBank,
      'Owner\'s Equity': Users,
      'Sales Revenue': ShoppingCart,
      'Service Revenue': Wrench,
      'Operating Expenses': Calculator,
      'Administrative': Briefcase,
      'Selling & Marketing': Target
    }
    
    return iconMap[accountName as keyof typeof iconMap] || ACCOUNT_TYPES[accountType as keyof typeof ACCOUNT_TYPES]?.icon || FileText
  }

  const getAccountTypeColor = (type: string) => {
    return ACCOUNT_TYPES[type as keyof typeof ACCOUNT_TYPES]?.color || 'text-gray-600'
  }

  const getAccountTypeBgColor = (type: string) => {
    return ACCOUNT_TYPES[type as keyof typeof ACCOUNT_TYPES]?.bgColor || 'bg-gray-50'
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isEditing) {
      console.log('Account updated:', formData)
      alert(`Account "${formData.accountName}" has been updated successfully.`)
    } else {
      console.log('Account created:', formData)
      alert(`Account "${formData.accountName}" has been created successfully.`)
    }
    setShowCreateForm(false)
    setIsEditing(false)
    setFormData({
      accountCode: '',
      accountName: '',
      accountType: '',
      accountSubtype: '',
      parentAccount: '',
      description: '',
      isActive: true,
      isCashAccount: false,
      isBankAccount: false,
      isSystemAccount: false,
      allowNegativeBalance: false,
      requireApproval: false,
      approvalLimit: 0,
      gstApplicable: false,
      gstRate: 0,
      hsnCode: '',
      hsnDescription: '',
      openingBalance: 0,
      balanceType: 'debit',
      openingDate: '',
      notes: '',
      tags: []
    })
  }

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData)
    
    // Validate required fields for draft
    if (!formData.accountCode || !formData.accountName) {
      alert('Please fill in at least Account Code and Account Name to save as draft.')
      return
    }
    
    // Save draft logic
    const draftData = {
      ...formData,
      status: 'DRAFT',
      savedAt: new Date().toISOString(),
      isDraft: true
    }
    
    console.log('Draft saved:', draftData)
    alert(`Account "${formData.accountName}" has been saved as draft successfully.`)
    
    // Keep the dialog open for further editing
    // setShowCreateForm(false) // Don't close the dialog for drafts
  }

  const handleAccountClick = (account: any) => {
    setSelectedAccount(account)
    setShowAccountDetails(true)
  }

  const handleEditAccountFromList = (account: any) => {
    setSelectedAccount(account)
    setIsEditing(true)
    setShowCreateForm(true)
    // Pre-fill form with account data
    setFormData({
      accountCode: account.code,
      accountName: account.name,
      accountType: account.type,
      accountSubtype: '',
      parentAccount: '',
      description: '',
      isActive: true,
      isCashAccount: account.isCashAccount || false,
      isBankAccount: account.isBankAccount || false,
      isSystemAccount: false,
      allowNegativeBalance: false,
      requireApproval: false,
      approvalLimit: 0,
      gstApplicable: account.gstApplicable || false,
      gstRate: 0,
      hsnCode: '',
      hsnDescription: '',
      openingBalance: account.balance,
      balanceType: 'debit',
      openingDate: '',
      notes: '',
      tags: []
    })
  }

  const handleDuplicateAccount = (account: any) => {
    setSelectedAccount(account)
    setIsEditing(false)
    setShowCreateForm(true)
    // Pre-fill form with account data for duplication
    setFormData({
      accountCode: account.code + '_copy',
      accountName: account.name + ' (Copy)',
      accountType: account.type,
      accountSubtype: '',
      parentAccount: '',
      description: '',
      isActive: true,
      isCashAccount: account.isCashAccount || false,
      isBankAccount: account.isBankAccount || false,
      isSystemAccount: false,
      allowNegativeBalance: false,
      requireApproval: false,
      approvalLimit: 0,
      gstApplicable: account.gstApplicable || false,
      gstRate: 0,
      hsnCode: '',
      hsnDescription: '',
      openingBalance: 0,
      balanceType: 'debit',
      openingDate: '',
      notes: '',
      tags: []
    })
  }

  const handleDeleteAccount = (account: any) => {
    if (confirm(`Are you sure you want to delete account "${account.name}" (${account.code})? This action cannot be undone.`)) {
      console.log('Deleting account:', account)
      // Here you would implement the actual delete logic
      alert(`Account "${account.name}" has been deleted successfully.`)
    }
  }

  const validateFile = (file: File) => {
    const allowedTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ]
    const allowedExtensions = ['.csv', '.xls', '.xlsx']
    const maxSize = 10 * 1024 * 1024 // 10MB
    
    if (file.size > maxSize) {
      alert('File size too large! Maximum size is 10MB.')
      return false
    }
    
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!allowedExtensions.includes(fileExtension) && !allowedTypes.includes(file.type)) {
      alert('Invalid file type! Please upload CSV or Excel files only.')
      return false
    }
    
    return true
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (validateFile(file)) {
        setSelectedFile(file)
        console.log('File selected:', file.name, file.type, file.size)
        alert(`File "${file.name}" selected successfully! (${(file.size / 1024).toFixed(2)} KB)`)
      } else {
        // Reset the input
        event.target.value = ''
      }
    }
  }

  const handleFileDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file) {
      if (validateFile(file)) {
        setSelectedFile(file)
        console.log('File dropped:', file.name, file.type, file.size)
        alert(`File "${file.name}" dropped successfully! (${(file.size / 1024).toFixed(2)} KB)`)
      }
    }
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }

  const downloadTemplate = () => {
    // Create a CSV template content
    const csvContent = `Account Code,Account Name,Account Type,Parent Account,Description,Is Active,Is Cash Account,Is Bank Account,GST Applicable,GST Rate,Opening Balance,Balance Type
1001,Cash in Hand,ASSETS,1000,Main cash account,true,true,false,false,0,0,debit
1002,HDFC Bank,ASSETS,1000-1099,Bank account,true,false,true,false,0,0,debit
2001,Accounts Payable,LIABILITIES,2000-2099,Vendor payables,true,false,false,false,0,0,credit
3001,Owner's Equity,EQUITY,3000,Owner investment,true,false,false,false,0,0,credit
4001,Sales Revenue,REVENUE,4000,Product sales,true,false,false,true,18,0,credit
5001,Operating Expenses,EXPENSES,5000,General expenses,true,false,false,true,18,0,debit`
    
    // Create and download the file
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'accounts_template.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    alert('Template downloaded successfully!')
  }

  const exportToExcel = () => {
    // Create Excel content (simplified)
    const excelContent = `Account Code\tAccount Name\tAccount Type\tBalance
1001\tCash in Hand\tASSETS\t1234567
1002\tHDFC Bank\tASSETS\t2345678
2001\tAccounts Payable\tLIABILITIES\t3456789
3001\tOwner's Equity\tEQUITY\t10000000
4001\tSales Revenue\tREVENUE\t23456789
5001\tOperating Expenses\tEXPENSES\t12345678`
    
    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'chart_of_accounts.xls'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    alert('Chart of accounts exported to Excel successfully!')
  }

  const exportToCSV = () => {
    // Create CSV content
    const csvContent = `Account Code,Account Name,Account Type,Balance
1001,Cash in Hand,ASSETS,1234567
1002,HDFC Bank,ASSETS,2345678
2001,Accounts Payable,LIABILITIES,3456789
3001,Owner's Equity,EQUITY,10000000
4001,Sales Revenue,REVENUE,23456789
5001,Operating Expenses,EXPENSES,12345678`
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'chart_of_accounts.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    alert('Chart of accounts exported to CSV successfully!')
  }

  const handleBulkUpdate = () => {
    setShowBulkEditDialog(true)
  }

  const handleBulkDelete = () => {
    if (confirm('⚠️ BULK DELETE WARNING ⚠️\n\nThis will permanently delete multiple accounts.\n\nAre you sure you want to proceed?\n\nThis action CANNOT be undone!')) {
      if (confirm('Final confirmation: This will delete all selected accounts permanently.\n\nClick OK to proceed with bulk deletion.')) {
        alert('Bulk delete operation initiated...\n\nThis would delete all selected accounts from the system.')
      }
    }
  }

  const handleBulkActivate = () => {
    if (confirm('Activate multiple accounts?\n\nThis will set all selected accounts to active status.')) {
      alert('Bulk activation completed!\n\nAll selected accounts have been activated.')
    }
  }

  const handleBulkDeactivate = () => {
    if (confirm('Deactivate multiple accounts?\n\nThis will set all selected accounts to inactive status.')) {
      alert('Bulk deactivation completed!\n\nAll selected accounts have been deactivated.')
    }
  }

  const handleBulkGSTEnable = () => {
    if (confirm('Enable GST for multiple accounts?\n\nThis will enable GST calculation for all selected accounts.')) {
      alert('Bulk GST enable completed!\n\nGST has been enabled for all selected accounts.')
    }
  }

  const handleBulkGSTDisable = () => {
    if (confirm('Disable GST for multiple accounts?\n\nThis will disable GST calculation for all selected accounts.')) {
      alert('Bulk GST disable completed!\n\nGST has been disabled for all selected accounts.')
    }
  }

  const handlePreviewChanges = () => {
    // Get form values
    const accountType = (document.getElementById('bulk-account-type') as HTMLSelectElement)?.value
    const parentAccount = (document.getElementById('bulk-parent-account') as HTMLSelectElement)?.value
    const namePrefix = (document.getElementById('bulk-name-prefix') as HTMLInputElement)?.value
    const nameSuffix = (document.getElementById('bulk-name-suffix') as HTMLInputElement)?.value
    const description = (document.getElementById('bulk-description') as HTMLTextAreaElement)?.value
    
    let changes = []
    if (accountType) changes.push(`Account Type: ${accountType}`)
    if (parentAccount) changes.push(`Parent Account: ${parentAccount}`)
    if (namePrefix) changes.push(`Name Prefix: "${namePrefix}"`)
    if (nameSuffix) changes.push(`Name Suffix: "${nameSuffix}"`)
    if (description) changes.push(`Description: "${description}"`)
    
    if (changes.length === 0) {
      alert('No changes configured. Please select what you want to change.')
      return
    }
    
    alert(`Preview of Changes:\n\n${changes.join('\n')}\n\nThese changes will be applied to all selected accounts.`)
  }

  const handleApplyBulkChanges = () => {
    // Get form values
    const accountType = (document.getElementById('bulk-account-type') as HTMLSelectElement)?.value
    const parentAccount = (document.getElementById('bulk-parent-account') as HTMLSelectElement)?.value
    const namePrefix = (document.getElementById('bulk-name-prefix') as HTMLInputElement)?.value
    const nameSuffix = (document.getElementById('bulk-name-suffix') as HTMLInputElement)?.value
    const description = (document.getElementById('bulk-description') as HTMLTextAreaElement)?.value
    
    let changes = []
    if (accountType) changes.push(`Account Type: ${accountType}`)
    if (parentAccount) changes.push(`Parent Account: ${parentAccount}`)
    if (namePrefix) changes.push(`Name Prefix: "${namePrefix}"`)
    if (nameSuffix) changes.push(`Name Suffix: "${nameSuffix}"`)
    if (description) changes.push(`Description: "${description}"`)
    
    if (changes.length === 0) {
      alert('No changes configured. Please select what you want to change.')
      return
    }
    
    if (confirm(`Apply these bulk changes?\n\n${changes.join('\n')}\n\nThis will modify multiple accounts at once.`)) {
      alert('Bulk changes applied successfully!\n\nAll selected accounts have been updated with the configured changes.')
      setShowBulkEditDialog(false)
    }
  }

  const handleMoveSelectedAccounts = () => {
    setShowMoveAccountsDialog(true)
  }

  const handleConfigureHierarchy = () => {
    setShowConfigureHierarchyDialog(true)
  }

  const handleAddAccountFromHierarchy = () => {
    setShowHierarchyEditor(false)
    setIsEditing(false)
    setSelectedAccount(null)
    setShowCreateForm(true)
  }

  const handleSelectAccountsForMove = () => {
    // Simulate selecting some accounts
    const mockAccounts = [
      { id: '1001', name: 'Cash in Hand', code: '1001', type: 'ASSETS' },
      { id: '1002', name: 'HDFC Bank', code: '1002', type: 'ASSETS' },
      { id: '2001', name: 'Accounts Payable', code: '2001', type: 'LIABILITIES' }
    ]
    setSelectedAccountsForMove(mockAccounts)
    alert('Sample accounts selected for move operation')
  }

  const handleMoveFormChange = (field: string, value: string) => {
    setMoveFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleMoveAccounts = () => {
    if (!moveFormData.newParent) {
      alert('Please select a new parent account.')
      return
    }
    
    if (selectedAccountsForMove.length === 0) {
      alert('Please select accounts to move.')
      return
    }
    
    if (confirm(`Move ${selectedAccountsForMove.length} accounts to ${moveFormData.newParent}?\n\nPosition: ${moveFormData.position}\n\nThis will reorganize the account hierarchy.`)) {
      alert(`Accounts moved successfully!\n\n${selectedAccountsForMove.length} accounts have been moved to ${moveFormData.newParent}.`)
      setShowMoveAccountsDialog(false)
      setSelectedAccountsForMove([])
      setMoveFormData({ newParent: '', position: 'end', notes: '' })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  // Tree View Component
  const TreeNode = ({ node, level = 0 }: { node: any, level?: number }) => {
    const Icon = getAccountIcon(node.name, node.type)
    const hasChildren = node.children && node.children.length > 0
    const isExpanded = expandedNodes.has(node.id)
    
    return (
      <div className="select-none">
        <div 
          className={`flex items-center py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer rounded-lg transition-colors ${
            level > 0 ? 'ml-4' : ''
          }`}
          style={{ paddingLeft: `${level * 20 + 12}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleNode(node.id)
            } else {
              handleAccountClick(node)
            }
          }}
        >
          <div className="flex items-center flex-1 min-w-0">
            {hasChildren ? (
              <button
                className="mr-2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleNode(node.id)
                }}
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-500" />
                )}
              </button>
            ) : (
              <div className="w-6 mr-2" />
            )}
            
            <div className={`p-1 rounded mr-3 ${getAccountTypeBgColor(node.type)}`}>
              <Icon className={`h-4 w-4 ${getAccountTypeColor(node.type)}`} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                  {node.code}
                </span>
                <span className="font-medium text-gray-900 dark:text-white truncate">
                  {node.name}
                </span>
                {node.isCashAccount && (
                  <Badge variant="outline" className="text-xs">Cash</Badge>
                )}
                {node.isBankAccount && (
                  <Badge variant="outline" className="text-xs">Bank</Badge>
                )}
                {node.gstApplicable && (
                  <Badge variant="outline" className="text-xs">GST</Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(node.balance)}
                </div>
                <div className="text-xs text-gray-500">
                  {node.balance >= 0 ? '+' : ''}{formatCurrency(node.balance)}
                </div>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleAccountClick(node)}>
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleEditAccountFromList(node)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Account
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDuplicateAccount(node)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-red-600"
                    onClick={() => handleDeleteAccount(node)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
        
        {hasChildren && isExpanded && (
          <div>
            {node.children.map((child: any) => (
              <TreeNode key={child.id} node={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Button 
                  variant="outline" 
                  onClick={handleBack}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                  Chart of Accounts
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                🏠 Dashboard &gt; 📊 Financial Management &gt; 📋 Chart of Accounts
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowBulkOperations(true)}>
                <Upload className="h-4 w-4 mr-2" />
                Bulk Import
              </Button>
              <Button variant="outline" onClick={() => setShowHierarchyEditor(true)}>
                <Settings className="h-4 w-4 mr-2" />
                Hierarchy
              </Button>
              <Button 
                onClick={() => {
                  setIsEditing(false)
                  setSelectedAccount(null)
                  setShowCreateForm(true)
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Account
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
            <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                      type="text"
                      placeholder="Search accounts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Account Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="ASSETS">Assets</SelectItem>
                    <SelectItem value="LIABILITIES">Liabilities</SelectItem>
                    <SelectItem value="EQUITY">Equity</SelectItem>
                    <SelectItem value="REVENUE">Revenue</SelectItem>
                    <SelectItem value="EXPENSES">Expenses</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={filterLevel} onValueChange={setFilterLevel}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Account Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="1">Level 1</SelectItem>
                    <SelectItem value="2">Level 2</SelectItem>
                    <SelectItem value="3">Level 3</SelectItem>
                    <SelectItem value="4">Level 4</SelectItem>
                    <SelectItem value="5">Level 5</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="hierarchy">Account Tree</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => {
                      setIsEditing(false)
                      setSelectedAccount(null)
                      setShowCreateForm(true)
                    }}
                  >
                    <PlusCircle className="h-6 w-6 text-blue-600" />
                    <span className="text-sm">Add New Account</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => router.push('/financial/trial-balance')}
                  >
                    <BarChart3 className="h-6 w-6 text-green-600" />
                    <span className="text-sm">Trial Balance</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => router.push('/financial/balance-sheet')}
                  >
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                    <span className="text-sm">Balance Sheet</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => router.push('/financial/profit-loss')}
                  >
                    <DollarSign className="h-6 w-6 text-orange-600" />
                    <span className="text-sm">P&L Report</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col items-center justify-center gap-2"
                    onClick={() => setShowBulkOperations(true)}
                  >
                    <Upload className="h-6 w-6 text-indigo-600" />
                    <span className="text-sm">Bulk Import</span>
                  </Button>
              </div>
            </CardContent>
          </Card>

            {/* Account Hierarchy Tree */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-gray-500" />
                  Account Hierarchy Tree View
                </CardTitle>
                <CardDescription>
                  Complete chart of accounts with 5-level hierarchy, GST integration, and real-time balances
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg bg-white dark:bg-gray-800">
                  {accountHierarchy.map((rootNode) => (
                    <TreeNode key={rootNode.id} node={rootNode} />
                  ))}
        </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Hierarchy Tab */}
          <TabsContent value="hierarchy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  Account Hierarchy Management
                </CardTitle>
                <CardDescription>
                  Manage your chart of accounts hierarchy with drag & drop, bulk operations, and validation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg bg-white dark:bg-gray-800">
                  {accountHierarchy.map((rootNode) => (
                    <TreeNode key={rootNode.id} node={rootNode} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => router.push('/financial/trial-balance')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-50 rounded-full">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Trial Balance</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Generate trial balance report</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => router.push('/financial/balance-sheet')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-50 rounded-full">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Balance Sheet</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Generate balance sheet report</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => router.push('/financial/profit-loss')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-50 rounded-full">
                      <DollarSign className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Profit & Loss</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Generate P&L statement</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setShowGSTConfig(true)}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-50 rounded-full">
                      <Percent className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">GST Configuration</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Configure GST rates and HSN codes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setShowBulkOperations(true)}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 rounded-full">
                      <Upload className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Bulk Operations</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Import/Export and bulk operations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Bulk Edit Dialog */}
        <Dialog open={showBulkEditDialog} onOpenChange={setShowBulkEditDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Bulk Edit Accounts
              </DialogTitle>
              <DialogDescription>
                Select accounts and apply bulk changes to multiple accounts at once
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Account Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Select Accounts to Edit</CardTitle>
                  <CardDescription>Choose which accounts you want to modify</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => alert('Selecting all accounts...')}
                      >
                        <CheckSquare className="h-4 w-4 mr-2" />
                        Select All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => alert('Clearing all selections...')}
                      >
                        <Square className="h-4 w-4 mr-2" />
                        Clear All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => alert('Selecting by type...')}
                      >
                        <Filter className="h-4 w-4 mr-2" />
                        Select by Type
                      </Button>
                    </div>
                    
                    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        Selected Accounts: <span className="font-semibold text-blue-600">0 accounts</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Use the checkboxes below to select accounts for bulk editing
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bulk Edit Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Bulk Edit Options</CardTitle>
                  <CardDescription>Choose what you want to change for selected accounts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Account Type Changes */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Account Type</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bulk-account-type">Change Account Type</Label>
                        <Select>
                          <option value="">Keep Current</option>
                          <option value="ASSETS">Assets</option>
                          <option value="LIABILITIES">Liabilities</option>
                          <option value="EQUITY">Equity</option>
                          <option value="REVENUE">Revenue</option>
                          <option value="EXPENSES">Expenses</option>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="bulk-parent-account">Change Parent Account</Label>
                        <Select>
                          <option value="">Keep Current</option>
                          <option value="1000">Assets (1000)</option>
                          <option value="2000">Liabilities (2000)</option>
                          <option value="3000">Equity (3000)</option>
                          <option value="4000">Revenue (4000)</option>
                          <option value="5000">Expenses (5000)</option>
                        </Select>
                      </div>
                    </div>
                  </div>


                  {/* Text Changes */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Text Updates</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bulk-name-prefix">Add Name Prefix</Label>
                        <Input id="bulk-name-prefix" placeholder="e.g., 'NEW - '" />
                      </div>
                      <div>
                        <Label htmlFor="bulk-name-suffix">Add Name Suffix</Label>
                        <Input id="bulk-name-suffix" placeholder="e.g., ' - Updated'" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="bulk-description">Update Description</Label>
                      <Textarea id="bulk-description" placeholder="New description for all selected accounts" />
                    </div>
                  </div>

                  {/* Advanced Options */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Advanced Options</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="bulk-cash-account" />
                        <Label htmlFor="bulk-cash-account">Mark as Cash Account</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="bulk-bank-account" />
                        <Label htmlFor="bulk-bank-account">Mark as Bank Account</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="bulk-require-approval" />
                        <Label htmlFor="bulk-require-approval">Require Approval</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="bulk-allow-negative" />
                        <Label htmlFor="bulk-allow-negative">Allow Negative Balance</Label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Preview Changes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Preview Changes</CardTitle>
                  <CardDescription>Review what will be changed before applying</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <span className="font-semibold text-yellow-800 dark:text-yellow-200">Preview Mode</span>
                    </div>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Select accounts and configure changes to see a preview of what will be modified.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowBulkEditDialog(false)}>
                Cancel
              </Button>
              <Button
                variant="outline"
                onClick={handlePreviewChanges}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Changes
              </Button>
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white"
                onClick={handleApplyBulkChanges}
              >
                <Settings className="h-4 w-4 mr-2" />
                Apply Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Move Accounts Dialog */}
        <Dialog open={showMoveAccountsDialog} onOpenChange={setShowMoveAccountsDialog}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <Move className="h-6 w-6 text-blue-600" />
                Move Selected Accounts
              </DialogTitle>
              <DialogDescription className="text-base">
                Move selected accounts to a new parent account in the hierarchy
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Selected Accounts */}
              <Card className="border-2 border-blue-100 dark:border-blue-900">
                <CardHeader className="bg-blue-50 dark:bg-blue-900/20">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckSquare className="h-5 w-5 text-blue-600" />
                    Selected Accounts
                  </CardTitle>
                  <CardDescription>Accounts that will be moved</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Selected: <span className="font-semibold text-blue-600 text-lg">{selectedAccountsForMove.length} accounts</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSelectAccountsForMove}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Select Accounts
                      </Button>
                    </div>
                    
                    {selectedAccountsForMove.length > 0 ? (
                      <div className="border rounded-lg p-4 bg-green-50 dark:bg-green-900/20">
                        <div className="space-y-2">
                          {selectedAccountsForMove.map((account, index) => (
                            <div key={account.id} className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded border">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{account.code}</span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">{account.name}</span>
                                <Badge variant="outline" className="text-xs">{account.type}</Badge>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedAccountsForMove(prev => prev.filter(acc => acc.id !== account.id))
                                }}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 bg-gray-50 dark:bg-gray-900 text-center">
                        <Move className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-500 mb-2">No accounts selected</p>
                        <p className="text-xs text-gray-400">Click "Select Accounts" to choose accounts for moving</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Move Options */}
              <Card className="border-2 border-green-100 dark:border-green-900">
                <CardHeader className="bg-green-50 dark:bg-green-900/20">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="h-5 w-5 text-green-600" />
                    Move To
                  </CardTitle>
                  <CardDescription>Choose the new parent account for selected accounts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="new-parent-account" className="text-sm font-semibold">New Parent Account</Label>
                      <select 
                        id="new-parent-account" 
                        value={moveFormData.newParent}
                        onChange={(e) => handleMoveFormChange('newParent', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select Parent Account</option>
                        <option value="1000">🏦 Assets (1000)</option>
                        <option value="1000-1099">💰 Current Assets (1000-1099)</option>
                        <option value="1000-1099-1001">💵 Cash and Cash Equivalents (1000-1099-1001)</option>
                        <option value="2000">📋 Liabilities (2000)</option>
                        <option value="2000-2099">📊 Current Liabilities (2000-2099)</option>
                        <option value="3000">👑 Equity (3000)</option>
                        <option value="4000">📈 Revenue (4000)</option>
                        <option value="5000">💸 Expenses (5000)</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="move-position" className="text-sm font-semibold">Position in Hierarchy</Label>
                      <select 
                        id="move-position" 
                        value={moveFormData.position}
                        onChange={(e) => handleMoveFormChange('position', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="end">📄 Move to End</option>
                        <option value="beginning">📄 Move to Beginning</option>
                        <option value="after">➡️ Move After Specific Account</option>
                        <option value="before">⬅️ Move Before Specific Account</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="move-notes" className="text-sm font-semibold">Move Notes (Optional)</Label>
                    <Textarea 
                      id="move-notes" 
                      value={moveFormData.notes}
                      onChange={(e) => handleMoveFormChange('notes', e.target.value)}
                      placeholder="Add notes about this move operation..."
                      rows={3}
                      className="resize-none"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Preview Move */}
              <Card className="border-2 border-yellow-100 dark:border-yellow-900">
                <CardHeader className="bg-yellow-50 dark:bg-yellow-900/20">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Eye className="h-5 w-5 text-yellow-600" />
                    Preview Move
                  </CardTitle>
                  <CardDescription>Review the move operation before applying</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Move className="h-5 w-5 text-yellow-600" />
                      <span className="font-semibold text-yellow-800 dark:text-yellow-200">Move Preview</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        Select accounts and choose a new parent to see the move preview.
                      </p>
                      <div className="text-xs text-yellow-600 dark:text-yellow-400">
                        • This will reorganize the account hierarchy<br/>
                        • Account relationships will be updated<br/>
                        • Changes will be applied immediately
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                This operation will reorganize your account hierarchy
              </div>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowMoveAccountsDialog(false)}
                  className="px-6"
                >
                  Cancel
                </Button>
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                  onClick={handleMoveAccounts}
                >
                  <Move className="h-4 w-4 mr-2" />
                  Move Accounts
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Configure Hierarchy Dialog */}
        <Dialog open={showConfigureHierarchyDialog} onOpenChange={setShowConfigureHierarchyDialog}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Configure Account Hierarchy
              </DialogTitle>
              <DialogDescription>
                Configure hierarchy rules, validation settings, and account structure
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Hierarchy Rules */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Hierarchy Rules</CardTitle>
                  <CardDescription>Define rules for account hierarchy structure</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="max-depth">Maximum Hierarchy Depth</Label>
                      <Input id="max-depth" type="number" placeholder="5" defaultValue="5" />
                    </div>
                    <div>
                      <Label htmlFor="account-code-format">Account Code Format</Label>
                      <Select>
                        <option value="numeric">Numeric (1000, 1001, 1002)</option>
                        <option value="alphanumeric">Alphanumeric (A100, A101, A102)</option>
                        <option value="custom">Custom Format</option>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Validation Rules</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="require-unique-codes" defaultChecked />
                        <Label htmlFor="require-unique-codes">Require Unique Account Codes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="validate-parent-child" defaultChecked />
                        <Label htmlFor="validate-parent-child">Validate Parent-Child Relationships</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="prevent-circular-refs" defaultChecked />
                        <Label htmlFor="prevent-circular-refs">Prevent Circular References</Label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Account Type Rules */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Account Type Rules</CardTitle>
                  <CardDescription>Define which account types can be parents of others</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Assets can contain:</Label>
                        <div className="space-y-1 mt-2">
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="assets-assets" defaultChecked />
                            <Label htmlFor="assets-assets">Other Assets</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="assets-expenses" />
                            <Label htmlFor="assets-expenses">Expenses</Label>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label>Liabilities can contain:</Label>
                        <div className="space-y-1 mt-2">
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="liabilities-liabilities" defaultChecked />
                            <Label htmlFor="liabilities-liabilities">Other Liabilities</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="liabilities-expenses" />
                            <Label htmlFor="liabilities-expenses">Expenses</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Advanced Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Advanced Settings</CardTitle>
                  <CardDescription>Additional configuration options</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="auto-numbering">Auto Numbering</Label>
                      <Select>
                        <option value="enabled">Enabled</option>
                        <option value="disabled">Disabled</option>
                        <option value="manual">Manual Only</option>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="default-account-status">Default Account Status</Label>
                      <Select>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="hierarchy-notes">Configuration Notes</Label>
                    <Textarea 
                      id="hierarchy-notes" 
                      placeholder="Add notes about this hierarchy configuration..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowConfigureHierarchyDialog(false)}>
                Cancel
              </Button>
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => {
                  const maxDepth = (document.getElementById('max-depth') as HTMLInputElement)?.value
                  const codeFormat = (document.getElementById('account-code-format') as HTMLSelectElement)?.value
                  
                  if (confirm(`Apply hierarchy configuration?\n\nMax Depth: ${maxDepth}\nCode Format: ${codeFormat}\n\nThis will update the hierarchy rules.`)) {
                    alert('Hierarchy configuration saved successfully!\n\nThe new rules have been applied to the account hierarchy.')
                    setShowConfigureHierarchyDialog(false)
                  }
                }}
              >
                <Settings className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Create Account Dialog */}
        <Dialog open={showCreateForm} onOpenChange={(open) => {
          setShowCreateForm(open)
          if (!open) {
            setIsEditing(false)
            setSelectedAccount(null)
          }
        }}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {isEditing ? (
                  <>
                    <Edit className="h-5 w-5 text-blue-600" />
                    Edit Account: {selectedAccount?.name}
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5 text-blue-600" />
                    Add New Account
                  </>
                )}
              </DialogTitle>
              <DialogDescription>
                {isEditing 
                  ? `Update the account "${selectedAccount?.name}" with new configuration`
                  : 'Create a new account in the chart of accounts with complete configuration'
                }
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="classification">Classification</TabsTrigger>
                <TabsTrigger value="properties">Properties</TabsTrigger>
                <TabsTrigger value="gst">GST Config</TabsTrigger>
              </TabsList>
              
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="accountCode">Account Code</Label>
                    <div className="flex gap-2">
                      <Input
                        id="accountCode"
                        value={formData.accountCode}
                        onChange={(e) => setFormData({...formData, accountCode: e.target.value})}
                        placeholder="1001"
                      />
                      <Button variant="outline" size="sm">
                        <Hash className="h-4 w-4 mr-1" />
                        Check
                      </Button>
                    </div>
                    </div>
                    <div>
                    <Label htmlFor="accountName">Account Name</Label>
                    <Input
                      id="accountName"
                        value={formData.accountName}
                        onChange={(e) => setFormData({...formData, accountName: e.target.value})}
                      placeholder="Cash in Hand"
                      />
                    </div>
                    <div className="md:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Main cash account for daily operations"
                        rows={3}
                      />
                    </div>
                  </div>
              </TabsContent>
              
              <TabsContent value="classification" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <Select value={formData.accountType} onValueChange={(value) => setFormData({...formData, accountType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select account type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ASSETS">Assets</SelectItem>
                        <SelectItem value="LIABILITIES">Liabilities</SelectItem>
                        <SelectItem value="EQUITY">Equity</SelectItem>
                        <SelectItem value="REVENUE">Revenue</SelectItem>
                        <SelectItem value="EXPENSES">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accountSubtype">Account Subtype</Label>
                    <Select value={formData.accountSubtype} onValueChange={(value) => setFormData({...formData, accountSubtype: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subtype" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CURRENT_ASSET">Current Asset</SelectItem>
                        <SelectItem value="FIXED_ASSET">Fixed Asset</SelectItem>
                        <SelectItem value="CURRENT_LIABILITY">Current Liability</SelectItem>
                        <SelectItem value="LONG_TERM_LIABILITY">Long-term Liability</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="parentAccount">Parent Account</Label>
                    <Select value={formData.parentAccount} onValueChange={(value) => setFormData({...formData, parentAccount: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select parent account" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1000">1000 - Current Assets</SelectItem>
                        <SelectItem value="2000">2000 - Current Liabilities</SelectItem>
                        <SelectItem value="3000">3000 - Equity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Account Level</Label>
                    <Input value="3 (Auto-calculated)" disabled />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="properties" className="space-y-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="isActive" 
                        checked={formData.isActive}
                        onCheckedChange={(checked) => setFormData({...formData, isActive: checked as boolean})}
                      />
                      <Label htmlFor="isActive">Is Active</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="isCashAccount" 
                        checked={formData.isCashAccount}
                        onCheckedChange={(checked) => setFormData({...formData, isCashAccount: checked as boolean})}
                      />
                      <Label htmlFor="isCashAccount">Is Cash Account</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="isBankAccount" 
                        checked={formData.isBankAccount}
                        onCheckedChange={(checked) => setFormData({...formData, isBankAccount: checked as boolean})}
                      />
                      <Label htmlFor="isBankAccount">Is Bank Account</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="isSystemAccount" 
                        checked={formData.isSystemAccount}
                        onCheckedChange={(checked) => setFormData({...formData, isSystemAccount: checked as boolean})}
                      />
                      <Label htmlFor="isSystemAccount">Is System Account</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="allowNegativeBalance" 
                        checked={formData.allowNegativeBalance}
                        onCheckedChange={(checked) => setFormData({...formData, allowNegativeBalance: checked as boolean})}
                      />
                      <Label htmlFor="allowNegativeBalance">Allow Negative Balance</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="requireApproval" 
                        checked={formData.requireApproval}
                        onCheckedChange={(checked) => setFormData({...formData, requireApproval: checked as boolean})}
                      />
                      <Label htmlFor="requireApproval">Require Approval</Label>
                    </div>
                  </div>
                  
                  {formData.requireApproval && (
                    <div>
                      <Label htmlFor="approvalLimit">Approval Limit (₹)</Label>
                      <Input
                        id="approvalLimit"
                        type="number"
                        value={formData.approvalLimit}
                        onChange={(e) => setFormData({...formData, approvalLimit: parseFloat(e.target.value) || 0})}
                        placeholder="0.00"
                      />
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="gst" className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="gstApplicable" 
                      checked={formData.gstApplicable}
                      onCheckedChange={(checked) => setFormData({...formData, gstApplicable: checked as boolean})}
                    />
                    <Label htmlFor="gstApplicable">GST Applicable</Label>
                  </div>
                  
                  {formData.gstApplicable && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="gstRate">GST Rate</Label>
                          <Select value={formData.gstRate.toString()} onValueChange={(value) => setFormData({...formData, gstRate: parseFloat(value)})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select GST rate" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0">0%</SelectItem>
                              <SelectItem value="5">5%</SelectItem>
                              <SelectItem value="12">12%</SelectItem>
                              <SelectItem value="18">18%</SelectItem>
                              <SelectItem value="28">28%</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="hsnCode">HSN Code</Label>
                          <div className="flex gap-2">
                            <Input
                              id="hsnCode"
                              value={formData.hsnCode}
                              onChange={(e) => setFormData({...formData, hsnCode: e.target.value})}
                              placeholder="9987"
                            />
                            <Button variant="outline" size="sm">
                              <Hash className="h-4 w-4 mr-1" />
                              Search
                    </Button>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="hsnDescription">HSN Description</Label>
                        <Input
                          id="hsnDescription"
                          value={formData.hsnDescription}
                          onChange={(e) => setFormData({...formData, hsnDescription: e.target.value})}
                          placeholder="Services related to business support services"
                        />
                      </div>
                    </>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="openingBalance">Opening Balance (₹)</Label>
                      <Input
                        id="openingBalance"
                        type="number"
                        value={formData.openingBalance}
                        onChange={(e) => setFormData({...formData, openingBalance: parseFloat(e.target.value) || 0})}
                        placeholder="1234567.00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="balanceType">Balance Type</Label>
                      <Select value={formData.balanceType} onValueChange={(value) => setFormData({...formData, balanceType: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select balance type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="debit">Debit</SelectItem>
                          <SelectItem value="credit">Credit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="openingDate">As of Date</Label>
                    <Input
                      id="openingDate"
                      type="date"
                      value={formData.openingDate}
                      onChange={(e) => setFormData({...formData, openingDate: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      placeholder="Additional notes about this account..."
                      rows={3}
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                      Cancel
                    </Button>
              <Button 
                variant="outline"
                onClick={handleSaveDraft}
              >
                <FileText className="h-4 w-4 mr-2" />
                Save as Draft
              </Button>
              <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 text-white">
                {isEditing ? (
                  <>
                    <Edit className="h-4 w-4 mr-2" />
                    Update Account
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Save Account
                  </>
                )}
              </Button>
                  </div>
          </DialogContent>
        </Dialog>

        {/* Account Details Dialog */}
        <Dialog open={showAccountDetails} onOpenChange={setShowAccountDetails}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-600" />
                Account Details: {selectedAccount?.name} ({selectedAccount?.code})
              </DialogTitle>
              <DialogDescription>
                Complete account information and transaction history
              </DialogDescription>
            </DialogHeader>
            
            {selectedAccount && (
              <Tabs defaultValue="summary" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="summary">Summary</TabsTrigger>
                  <TabsTrigger value="transactions">Transactions</TabsTrigger>
                  <TabsTrigger value="reports">Reports</TabsTrigger>
                </TabsList>
                
                <TabsContent value="summary" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Account Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Account Code:</span>
                          <span className="font-mono">{selectedAccount.code}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Account Name:</span>
                          <span className="font-medium">{selectedAccount.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Account Type:</span>
                          <span className="font-medium">{selectedAccount.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>
              </CardContent>
            </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Current Balance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Current Balance:</span>
                          <span className="font-bold text-lg">{formatCurrency(selectedAccount.balance)}</span>
          </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Opening Balance:</span>
                          <span className="font-medium">{formatCurrency(selectedAccount.balance * 0.8)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Net Movement:</span>
                          <span className="font-medium text-green-600">+{formatCurrency(selectedAccount.balance * 0.2)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
                      <CardTitle>Transaction History</CardTitle>
                      <CardDescription>Recent transactions for this account</CardDescription>
            </CardHeader>
            <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div>
                            <div className="font-medium">Petty cash expense</div>
                            <div className="text-sm text-gray-600">JE-001234 • 20/03/2024</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-red-600">₹5,000.00</div>
                            <div className="text-sm text-gray-600">Debit</div>
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div>
                            <div className="font-medium">Cash received</div>
                            <div className="text-sm text-gray-600">JE-001233 • 18/03/2024</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-green-600">₹2,000.00</div>
                            <div className="text-sm text-gray-600">Credit</div>
                          </div>
                        </div>
              </div>
            </CardContent>
          </Card>
                </TabsContent>
                
                <TabsContent value="reports" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                      variant="outline" 
                      className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors"
                      onClick={handleGenerateReport}
                      disabled={isGeneratingReport}
                    >
                      {isGeneratingReport ? (
                        <RefreshCw className="h-6 w-6 text-blue-600 animate-spin" />
                      ) : (
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                      )}
                      <span>{isGeneratingReport ? 'Generating...' : 'Generate Report'}</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-green-50 dark:hover:bg-green-900 transition-colors"
                      onClick={handleExportData}
                      disabled={isExporting}
                    >
                      {isExporting ? (
                        <RefreshCw className="h-6 w-6 text-green-600 animate-spin" />
                      ) : (
                        <Download className="h-6 w-6 text-green-600" />
                      )}
                      <span>{isExporting ? 'Exporting...' : 'Export Data'}</span>
                    </Button>
        </div>
                </TabsContent>
              </Tabs>
            )}
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAccountDetails(false)}>
                Close
              </Button>
              <Button onClick={handleEditAccount}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Account
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bulk Operations Dialog */}
        <Dialog open={showBulkOperations} onOpenChange={setShowBulkOperations}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-blue-600" />
                Bulk Operations
              </DialogTitle>
              <DialogDescription>
                Import/Export accounts and perform bulk operations on your chart of accounts
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="import" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="import">Import</TabsTrigger>
                <TabsTrigger value="export">Export</TabsTrigger>
                <TabsTrigger value="bulk-edit">Bulk Edit</TabsTrigger>
              </TabsList>
              
              <TabsContent value="import" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Import Accounts</CardTitle>
                    <CardDescription>Upload a CSV or Excel file to import multiple accounts</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div 
                      className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
                      onDrop={handleFileDrop}
                      onDragOver={handleDragOver}
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        {selectedFile ? `Selected: ${selectedFile.name}` : 'Drop your file here'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">or click to browse</p>
                      <input
                        id="file-upload"
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <Button 
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          document.getElementById('file-upload')?.click()
                        }}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        {selectedFile ? 'Change File' : 'Choose File'}
                      </Button>
                      {selectedFile && (
                        <div className="mt-4 p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-green-800 dark:text-green-200">
                              ✓ File ready for import: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedFile(null)
                                const input = document.getElementById('file-upload') as HTMLInputElement
                                if (input) input.value = ''
                              }}
                              className="text-red-600 hover:text-red-800"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>Supported formats: CSV, Excel (.xlsx)</p>
                      <p>Download template: <Button 
                        variant="link" 
                        className="p-0 h-auto"
                        onClick={downloadTemplate}
                      >accounts_template.csv</Button></p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="export" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Export Accounts</CardTitle>
                    <CardDescription>Export your chart of accounts to various formats</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center gap-2"
                        onClick={exportToExcel}
                      >
                        <FileSpreadsheet className="h-6 w-6 text-green-600" />
                        <span>Export to Excel</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center gap-2"
                        onClick={exportToCSV}
                      >
                        <FileText className="h-6 w-6 text-blue-600" />
                        <span>Export to CSV</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="bulk-edit" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Bulk Edit Accounts</CardTitle>
                    <CardDescription>Perform bulk operations on selected accounts</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-purple-50 dark:hover:bg-purple-900 transition-colors"
                        onClick={handleBulkUpdate}
                      >
                        <Settings className="h-6 w-6 text-purple-600" />
                        <span>Bulk Update</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                        onClick={handleBulkDelete}
                      >
                        <Trash2 className="h-6 w-6 text-red-600" />
                        <span>Bulk Delete</span>
                      </Button>
                    </div>
                    
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => {
                setShowBulkOperations(false)
                setSelectedFile(null)
              }}>
                Cancel
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  if (selectedFile) {
                    alert(`Processing file "${selectedFile.name}"... This will import the accounts from your file.`)
                    setShowBulkOperations(false)
                    setSelectedFile(null)
                    // Here you would implement actual file processing logic
                  } else {
                    alert('Please select a file first!')
                  }
                }}
                disabled={!selectedFile}
              >
                <Upload className="h-4 w-4 mr-2" />
                {selectedFile ? 'Process File' : 'Select File First'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Hierarchy Editor Dialog */}
        <Dialog open={showHierarchyEditor} onOpenChange={setShowHierarchyEditor}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-600" />
                Account Hierarchy Editor
              </DialogTitle>
              <DialogDescription>
                Drag and drop to reorganize your chart of accounts hierarchy
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Account Hierarchy</h3>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      if (confirm('Are you sure you want to reset the hierarchy to default? This will undo all changes.')) {
                        alert('Hierarchy reset to default structure')
                        // Here you would implement reset logic
                      }
                    }}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      alert('Exporting hierarchy structure...')
                      // Here you would implement export logic
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              
              <div className="border rounded-lg bg-gray-50 dark:bg-gray-900 p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <p>• Drag and drop accounts to reorganize the hierarchy</p>
                  <p>• Use the expand/collapse buttons to navigate the tree</p>
                  <p>• Changes will be saved automatically</p>
                </div>
                
                <div className="border rounded-lg bg-white dark:bg-gray-800">
                  {accountHierarchy.map((rootNode) => (
                    <TreeNode key={rootNode.id} node={rootNode} />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Validation Rules</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-gray-600 dark:text-gray-400">
                    <p>• Account codes must be unique</p>
                    <p>• Parent-child relationships must be valid</p>
                    <p>• Account types must match hierarchy rules</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Bulk Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                     <Button
                       variant="outline"
                       size="sm"
                       className="w-full"
                       onClick={handleMoveSelectedAccounts}
                     >
                       <Move className="h-3 w-3 mr-1" />
                       Move Selected
                     </Button>
                     <Button
                       variant="outline"
                       size="sm"
                       className="w-full"
                       onClick={() => {
                         alert('Duplicate selected accounts...')
                         // Here you would implement duplicate logic
                       }}
                     >
                       <Copy className="h-3 w-3 mr-1" />
                       Duplicate
                     </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                     <Button
                       variant="outline"
                       size="sm"
                       className="w-full"
                       onClick={handleAddAccountFromHierarchy}
                     >
                       <Plus className="h-3 w-3 mr-1" />
                       Add Account
                     </Button>
                     <Button
                       variant="outline"
                       size="sm"
                       className="w-full"
                       onClick={handleConfigureHierarchy}
                     >
                       <Settings className="h-3 w-3 mr-1" />
                       Configure
                     </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowHierarchyEditor(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  alert('Saving hierarchy changes...')
                  setShowHierarchyEditor(false)
                  // Here you would implement save logic
                }}
              >
                <Settings className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Edit Account Dialog */}
        <Dialog open={showEditAccountDialog} onOpenChange={setShowEditAccountDialog}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5 text-blue-600" />
                Edit Account
              </DialogTitle>
              <DialogDescription>
                Update account details and settings
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-account-code">Account Code</Label>
                  <Input
                    id="edit-account-code"
                    value={editFormData.accountCode}
                    onChange={(e) => setEditFormData({...editFormData, accountCode: e.target.value})}
                    placeholder="Enter account code"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-account-name">Account Name</Label>
                  <Input
                    id="edit-account-name"
                    value={editFormData.accountName}
                    onChange={(e) => setEditFormData({...editFormData, accountName: e.target.value})}
                    placeholder="Enter account name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-account-type">Account Type</Label>
                  <Select value={editFormData.accountType} onValueChange={(value) => setEditFormData({...editFormData, accountType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ACCOUNT_TYPES).map(([key, type]) => {
                        const Icon = type.icon
                        return (
                          <SelectItem key={key} value={key}>
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4" />
                              {type.name}
                            </div>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-parent-account">Parent Account</Label>
                  <Input
                    id="edit-parent-account"
                    value={editFormData.parentAccount}
                    onChange={(e) => setEditFormData({...editFormData, parentAccount: e.target.value})}
                    placeholder="Enter parent account"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({...editFormData, description: e.target.value})}
                  placeholder="Enter account description"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-opening-balance">Opening Balance</Label>
                  <Input
                    id="edit-opening-balance"
                    type="number"
                    value={editFormData.openingBalance}
                    onChange={(e) => setEditFormData({...editFormData, openingBalance: parseFloat(e.target.value) || 0})}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-gst-rate">GST Rate (%)</Label>
                  <Input
                    id="edit-gst-rate"
                    type="number"
                    value={editFormData.gstRate}
                    onChange={(e) => setEditFormData({...editFormData, gstRate: parseFloat(e.target.value) || 0})}
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="edit-is-active"
                    checked={editFormData.isActive}
                    onCheckedChange={(checked) => setEditFormData({...editFormData, isActive: checked as boolean})}
                  />
                  <Label htmlFor="edit-is-active">Active Account</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="edit-is-cash"
                    checked={editFormData.isCashAccount}
                    onCheckedChange={(checked) => setEditFormData({...editFormData, isCashAccount: checked as boolean})}
                  />
                  <Label htmlFor="edit-is-cash">Cash Account</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="edit-gst-applicable"
                    checked={editFormData.gstApplicable}
                    onCheckedChange={(checked) => setEditFormData({...editFormData, gstApplicable: checked as boolean})}
                  />
                  <Label htmlFor="edit-gst-applicable">GST Applicable</Label>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowEditAccountDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit} className="bg-blue-600 hover:bg-blue-700 text-white">
                <CheckCircle className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Generate Report Dialog */}
        <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Account Report
              </DialogTitle>
              <DialogDescription>
                Generated report for {selectedAccount?.name || 'Account'}
              </DialogDescription>
            </DialogHeader>
            
            {reportData && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Total Balance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-green-600">
                        ₹{reportData.summary.totalBalance.toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Total Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-blue-600">
                        {reportData.summary.totalTransactions}
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">Average Transaction</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-purple-600">
                        ₹{reportData.summary.averageTransaction.toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Historical Data</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {reportData.data.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div>
                            <div className="font-medium">{item.period}</div>
                            <div className="text-sm text-gray-600">{item.transactions} transactions</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-lg">₹{item.balance.toLocaleString()}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowReportDialog(false)}>
                Close
              </Button>
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => {
                  console.log('Export Report button clicked!')
                  console.log('reportData exists:', !!reportData)
                  console.log('selectedAccount exists:', !!selectedAccount)
                  handleExportReport()
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Data Dialog */}
        <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
          <DialogContent className="max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Account Data
              </DialogTitle>
              <DialogDescription>
                Choose the format for exporting account data
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-green-50 dark:hover:bg-green-900 transition-colors"
                  onClick={() => handleExportToFormat('excel')}
                  disabled={isExporting}
                >
                  {isExporting && exportFormat === 'excel' ? (
                    <RefreshCw className="h-6 w-6 text-green-600 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="h-6 w-6 text-green-600" />
                  )}
                  <span>Excel</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors"
                  onClick={() => handleExportToFormat('csv')}
                  disabled={isExporting}
                >
                  {isExporting && exportFormat === 'csv' ? (
                    <RefreshCw className="h-6 w-6 text-blue-600 animate-spin" />
                  ) : (
                    <FileText className="h-6 w-6 text-blue-600" />
                  )}
                  <span>CSV</span>
                </Button>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowExportDialog(false)}>
                Cancel
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* GST Configuration Dialog */}
        <Dialog open={showGSTConfig} onOpenChange={setShowGSTConfig}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                GST Configuration
              </DialogTitle>
              <DialogDescription>
                Configure GST rates and HSN codes for your business
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="gst-rates" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="gst-rates">GST Rates</TabsTrigger>
                <TabsTrigger value="hsn-codes">HSN Codes</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              
              <TabsContent value="gst-rates" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">GST Rates Management</h3>
                  <Button onClick={() => setShowAddGSTRate(true)} className="bg-orange-600 hover:bg-orange-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add GST Rate
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {gstRates.map((rate) => (
                    <Card key={rate.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <div className="text-2xl font-bold text-orange-600">
                              {rate.rate}%
                            </div>
                            <div>
                              <div className="font-medium">{rate.description}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                CGST: {rate.cgst}% | SGST: {rate.sgst}% | IGST: {rate.igst}% | UTGST: {rate.utgst}%
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={rate.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {rate.status}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleGSTRateStatus(rate.id)}
                            >
                              {rate.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteGSTRate(rate.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="hsn-codes" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">HSN Codes Management</h3>
                  <Button onClick={() => setShowAddHSNCode(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add HSN Code
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {hsnCodes.map((code) => (
                    <Card key={code.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <div className="text-2xl font-bold text-blue-600">
                              {code.code}
                            </div>
                            <div>
                              <div className="font-medium">{code.description}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                GST Rate: {code.gstRate}%
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={code.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {code.status}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleHSNCodeStatus(code.id)}
                            >
                              {code.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteHSNCode(code.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="settings" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>GST Settings</CardTitle>
                    <CardDescription>Configure default GST settings for your business</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="gst-number">GST Number</Label>
                        <Input id="gst-number" placeholder="29ABCDE1234F1Z5" />
                      </div>
                      <div>
                        <Label htmlFor="company-name">Company Name</Label>
                        <Input id="company-name" placeholder="Your Company Name" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="registration-date">Registration Date</Label>
                        <Input id="registration-date" type="date" />
                      </div>
                      <div>
                        <Label htmlFor="filing-frequency">Filing Frequency</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                            <SelectItem value="annually">Annually</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowGSTConfig(false)}>
                Close
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                <Settings className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add GST Rate Dialog */}
        <Dialog open={showAddGSTRate} onOpenChange={setShowAddGSTRate}>
          <DialogContent className="max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-orange-600" />
                Add GST Rate
              </DialogTitle>
              <DialogDescription>
                Add a new GST rate configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="gst-rate">GST Rate (%)</Label>
                <Input
                  id="gst-rate"
                  type="number"
                  value={newGSTRate.rate}
                  onChange={(e) => {
                    const rate = parseFloat(e.target.value) || 0
                    setNewGSTRate({
                      ...newGSTRate,
                      rate,
                      cgst: rate / 2,
                      sgst: rate / 2,
                      igst: rate,
                      utgst: rate / 2
                    })
                  }}
                  placeholder="18"
                />
              </div>
              <div>
                <Label htmlFor="gst-description">Description</Label>
                <Input
                  id="gst-description"
                  value={newGSTRate.description}
                  onChange={(e) => setNewGSTRate({...newGSTRate, description: e.target.value})}
                  placeholder="Standard Items"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cgst">CGST (%)</Label>
                  <Input
                    id="cgst"
                    type="number"
                    value={newGSTRate.cgst}
                    onChange={(e) => setNewGSTRate({...newGSTRate, cgst: parseFloat(e.target.value) || 0})}
                    placeholder="9"
                  />
                </div>
                <div>
                  <Label htmlFor="sgst">SGST (%)</Label>
                  <Input
                    id="sgst"
                    type="number"
                    value={newGSTRate.sgst}
                    onChange={(e) => setNewGSTRate({...newGSTRate, sgst: parseFloat(e.target.value) || 0})}
                    placeholder="9"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="igst">IGST (%)</Label>
                  <Input
                    id="igst"
                    type="number"
                    value={newGSTRate.igst}
                    onChange={(e) => setNewGSTRate({...newGSTRate, igst: parseFloat(e.target.value) || 0})}
                    placeholder="18"
                  />
                </div>
                <div>
                  <Label htmlFor="utgst">UTGST (%)</Label>
                  <Input
                    id="utgst"
                    type="number"
                    value={newGSTRate.utgst}
                    onChange={(e) => setNewGSTRate({...newGSTRate, utgst: parseFloat(e.target.value) || 0})}
                    placeholder="9"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowAddGSTRate(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddGSTRate} className="bg-orange-600 hover:bg-orange-700 text-white">
                <CheckCircle className="h-4 w-4 mr-2" />
                Add Rate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add HSN Code Dialog */}
        <Dialog open={showAddHSNCode} onOpenChange={setShowAddHSNCode}>
          <DialogContent className="max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Add HSN Code
              </DialogTitle>
              <DialogDescription>
                Add a new HSN code configuration
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="hsn-code">HSN Code</Label>
                <Input
                  id="hsn-code"
                  value={newHSNCode.code}
                  onChange={(e) => setNewHSNCode({...newHSNCode, code: e.target.value})}
                  placeholder="9987"
                />
              </div>
              <div>
                <Label htmlFor="hsn-description">Description</Label>
                <Input
                  id="hsn-description"
                  value={newHSNCode.description}
                  onChange={(e) => setNewHSNCode({...newHSNCode, description: e.target.value})}
                  placeholder="Business Support Services"
                />
              </div>
              <div>
                <Label htmlFor="hsn-gst-rate">GST Rate (%)</Label>
                <Input
                  id="hsn-gst-rate"
                  type="number"
                  value={newHSNCode.gstRate}
                  onChange={(e) => setNewHSNCode({...newHSNCode, gstRate: parseFloat(e.target.value) || 0})}
                  placeholder="18"
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" onClick={() => setShowAddHSNCode(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddHSNCode} className="bg-blue-600 hover:bg-blue-700 text-white">
                <CheckCircle className="h-4 w-4 mr-2" />
                Add HSN Code
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
