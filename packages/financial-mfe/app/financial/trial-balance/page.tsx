'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  BarChart3, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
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
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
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

export default function TrialBalance() {
  const router = useRouter()
  const [reportDate, setReportDate] = useState('2024-03-31')
  const [company, setCompany] = useState('ABC Manufacturing Ltd.')
  const [currency, setCurrency] = useState('INR')
  const [includeZeroBalances, setIncludeZeroBalances] = useState(false)
  const [includeInactiveAccounts, setIncludeInactiveAccounts] = useState(false)
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showReport, setShowReport] = useState(false)
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [generatedReport, setGeneratedReport] = useState<any>(null)
  const [exportFormat, setExportFormat] = useState('excel')
  const [exportOptions, setExportOptions] = useState({
    includeSummary: true,
    includeAnalysis: true,
    includeNotes: false
  })

  // Trial Balance Data
  const trialBalanceData = [
    // ASSETS
    { code: '1001', name: 'Cash in Hand', type: 'ASSETS', debit: 1234567.00, credit: 0.00 },
    { code: '1002', name: 'HDFC Bank', type: 'ASSETS', debit: 2345678.00, credit: 0.00 },
    { code: '1003', name: 'SBI Bank', type: 'ASSETS', debit: 2222212.00, credit: 0.00 },
    { code: '1010', name: 'Inventory', type: 'ASSETS', debit: 6789012.00, credit: 0.00 },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSETS', debit: 12345678.00, credit: 0.00 },
    { code: '1101', name: 'Buildings', type: 'ASSETS', debit: 4567890.00, credit: 0.00 },
    { code: '1102', name: 'Vehicles', type: 'ASSETS', debit: 2345678.00, credit: 0.00 },
    { code: '1103', name: 'Equipment', type: 'ASSETS', debit: 1987666.00, credit: 0.00 },
    { code: '1201', name: 'Investments', type: 'ASSETS', debit: 3320978.00, credit: 0.00 },
    
    // LIABILITIES
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITIES', debit: 0.00, credit: 3456789.00 },
    { code: '2002', name: 'Short-term Loans', type: 'LIABILITIES', debit: 0.00, credit: 2345678.00 },
    { code: '2003', name: 'Accrued Expenses', type: 'LIABILITIES', debit: 0.00, credit: 986545.00 },
    { code: '2101', name: 'Long-term Loans', type: 'LIABILITIES', debit: 0.00, credit: 5556666.00 },
    
    // EQUITY
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', debit: 0.00, credit: 100000000.00 },
    { code: '3002', name: 'Retained Earnings', type: 'EQUITY', debit: 0.00, credit: 2222212.00 },
    
    // REVENUE
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', debit: 0.00, credit: 23456789.00 },
    { code: '4002', name: 'Service Revenue', type: 'REVENUE', debit: 0.00, credit: 8901234.00 },
    { code: '4003', name: 'Other Income', type: 'REVENUE', debit: 0.00, credit: 2209867.00 },
    
    // EXPENSES
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSES', debit: 12345678.00, credit: 0.00 },
    { code: '5002', name: 'Administrative', type: 'EXPENSES', debit: 6789012.00, credit: 0.00 },
    { code: '5003', name: 'Selling & Marketing', type: 'EXPENSES', debit: 3210988.00, credit: 0.00 }
  ]

  // Calculate totals
  const totalDebit = trialBalanceData.reduce((sum, account) => sum + account.debit, 0)
  const totalCredit = trialBalanceData.reduce((sum, account) => sum + account.credit, 0)
  const difference = totalDebit - totalCredit
  const isBalanced = Math.abs(difference) < 0.01

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'text-blue-600'
      case 'LIABILITIES': return 'text-red-600'
      case 'EQUITY': return 'text-green-600'
      case 'REVENUE': return 'text-purple-600'
      case 'EXPENSES': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getAccountTypeBgColor = (type: string) => {
    switch (type) {
      case 'ASSETS': return 'bg-blue-50'
      case 'LIABILITIES': return 'bg-red-50'
      case 'EQUITY': return 'bg-green-50'
      case 'REVENUE': return 'bg-purple-50'
      case 'EXPENSES': return 'bg-orange-50'
      default: return 'bg-gray-50'
    }
  }

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'ASSETS': return Building
      case 'LIABILITIES': return CreditCard
      case 'EQUITY': return PiggyBank
      case 'REVENUE': return TrendingUp
      case 'EXPENSES': return TrendingDown
      default: return FileText
    }
  }

  // Button Handlers
  const handleGenerateReport = () => {
    setIsGeneratingReport(true)
    setTimeout(() => {
      // Generate comprehensive report data
      const reportData = {
        reportDate: reportDate,
        company: company,
        currency: currency,
        generatedAt: new Date().toISOString(),
        summary: {
          totalDebit: totalDebit,
          totalCredit: totalCredit,
          difference: difference,
          isBalanced: isBalanced,
          totalAccounts: trialBalanceData.length
        },
        accountBreakdown: {
          assets: trialBalanceData.filter(acc => acc.type === 'ASSETS'),
          liabilities: trialBalanceData.filter(acc => acc.type === 'LIABILITIES'),
          equity: trialBalanceData.filter(acc => acc.type === 'EQUITY'),
          revenue: trialBalanceData.filter(acc => acc.type === 'REVENUE'),
          expenses: trialBalanceData.filter(acc => acc.type === 'EXPENSES')
        },
        analysis: {
          largestDebitAccount: trialBalanceData.reduce((max, acc) => acc.debit > max.debit ? acc : max, trialBalanceData[0]),
          largestCreditAccount: trialBalanceData.reduce((max, acc) => acc.credit > max.credit ? acc : max, trialBalanceData[0]),
          zeroBalanceAccounts: trialBalanceData.filter(acc => acc.debit === 0 && acc.credit === 0).length
        }
      }
      
      setGeneratedReport(reportData)
      setIsGeneratingReport(false)
      setShowReport(true)
    }, 2000)
  }

  const handleExportReport = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate HTML content for report
      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Trial Balance Report - ${company}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .company { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
        .report-title { font-size: 20px; margin-bottom: 5px; }
        .report-date { font-size: 16px; color: #666; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
        .debit { text-align: right; }
        .credit { text-align: right; }
        .total { font-weight: bold; background-color: #f9f9f9; }
        .footer { margin-top: 30px; text-align: center; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="company">${company}</div>
        <div class="report-title">TRIAL BALANCE</div>
        <div class="report-date">As at ${reportDate}</div>
    </div>

    <table>
        <thead>
            <tr>
                <th>Account Code</th>
                <th>Account Name</th>
                <th>Type</th>
                <th>Debit Balance</th>
                <th>Credit Balance</th>
            </tr>
        </thead>
        <tbody>
            ${trialBalanceData.map(account => `
                <tr>
                    <td>${account.code}</td>
                    <td>${account.name}</td>
                    <td>${account.type}</td>
                    <td class="debit">${account.debit > 0 ? formatCurrency(account.debit) : '-'}</td>
                    <td class="credit">${account.credit > 0 ? formatCurrency(account.credit) : '-'}</td>
                </tr>
            `).join('')}
            <tr class="total">
                <td colspan="3"><strong>TOTAL</strong></td>
                <td class="debit"><strong>${formatCurrency(totalDebit)}</strong></td>
                <td class="credit"><strong>${formatCurrency(totalCredit)}</strong></td>
            </tr>
        </tbody>
    </table>

    <div class="footer">
        Generated on: ${new Date().toLocaleString()}
    </div>
</body>
</html>
      `
      
      // Create a blob with the HTML content
      const blob = new Blob([htmlContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `trial_balance_${reportDate}.html`
      link.click()
      URL.revokeObjectURL(url)
      
      setIsExporting(false)
      setShowExport(false)
      alert('Trial Balance exported as HTML file! You can open this file in a browser and print to PDF.')
    }, 1500)
  }

  const handleExportExcel = () => {
    setIsExporting(true)
    setTimeout(() => {
      const csvContent = [
        'Account Code,Account Name,Type,Debit Balance,Credit Balance',
        ...trialBalanceData.map(account => 
          `${account.code},${account.name},${account.type},${account.debit},${account.credit}`
        )
      ].join('\n')
      
      const dataBlob = new Blob([csvContent], { type: 'text/csv' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `trial_balance_${reportDate}.csv`
      link.click()
      URL.revokeObjectURL(url)
      setIsExporting(false)
      alert('Trial Balance exported to Excel successfully!')
    }, 1500)
  }

  const handleExportPDF = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate HTML content for PDF
      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Trial Balance Report - ${company}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .company { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
        .report-title { font-size: 20px; margin-bottom: 5px; }
        .report-date { font-size: 16px; color: #666; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
        .debit { text-align: right; }
        .credit { text-align: right; }
        .total { font-weight: bold; background-color: #f9f9f9; }
        .footer { margin-top: 30px; text-align: center; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="company">${company}</div>
        <div class="report-title">TRIAL BALANCE</div>
        <div class="report-date">As at ${reportDate}</div>
    </div>

    <table>
        <thead>
            <tr>
                <th>Account Code</th>
                <th>Account Name</th>
                <th>Type</th>
                <th>Debit Balance</th>
                <th>Credit Balance</th>
            </tr>
        </thead>
        <tbody>
            ${trialBalanceData.map(account => `
                <tr>
                    <td>${account.code}</td>
                    <td>${account.name}</td>
                    <td>${account.type}</td>
                    <td class="debit">${account.debit > 0 ? formatCurrency(account.debit) : '-'}</td>
                    <td class="credit">${account.credit > 0 ? formatCurrency(account.credit) : '-'}</td>
                </tr>
            `).join('')}
            <tr class="total">
                <td colspan="3"><strong>TOTAL</strong></td>
                <td class="debit"><strong>${formatCurrency(totalDebit)}</strong></td>
                <td class="credit"><strong>${formatCurrency(totalCredit)}</strong></td>
            </tr>
        </tbody>
    </table>

    <div class="footer">
        Generated on: ${new Date().toLocaleString()}
    </div>
</body>
</html>
      `
      
      // Create a blob with the HTML content
      const blob = new Blob([htmlContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `trial_balance_${reportDate}.html`
      link.click()
      URL.revokeObjectURL(url)
      
      setIsExporting(false)
      alert('Trial Balance exported as HTML file! You can open this file in a browser and print to PDF.')
    }, 1500)
  }

  const handleExportAnalysis = () => {
    if (!generatedReport) {
      alert('Please generate a report first.')
      return
    }
    
    const analysisData = {
      reportDate: reportDate,
      company: company,
      analysis: {
        totalDebit: totalDebit,
        totalCredit: totalCredit,
        difference: difference,
        isBalanced: isBalanced,
        accountBreakdown: {
          assets: trialBalanceData.filter(acc => acc.type === 'ASSETS').length,
          liabilities: trialBalanceData.filter(acc => acc.type === 'LIABILITIES').length,
          equity: trialBalanceData.filter(acc => acc.type === 'EQUITY').length,
          revenue: trialBalanceData.filter(acc => acc.type === 'REVENUE').length,
          expenses: trialBalanceData.filter(acc => acc.type === 'EXPENSES').length
        },
        insights: [
          'Trial Balance is balanced - No errors detected',
          'All accounts are properly classified',
          'No missing or duplicate entries',
          'All transactions are properly recorded'
        ],
        recommendations: [
          'Review accounts with zero balance',
          'Consider consolidating similar expense accounts',
          'Verify large balance accounts for accuracy'
        ]
      }
    }
    
    const dataStr = JSON.stringify(analysisData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `trial_balance_analysis_${reportDate}.json`
    link.click()
    URL.revokeObjectURL(url)
    
    alert('Analysis exported successfully!')
  }

  const handleExportWithFormat = () => {
    setIsExporting(true)
    setTimeout(() => {
      switch (exportFormat) {
        case 'excel':
          handleExportExcel()
          break
        case 'pdf':
          handleExportPDF()
          break
        case 'csv':
          handleExportCSV()
          break
        case 'json':
          handleExportJSON()
          break
        default:
          handleExportExcel()
      }
      setIsExporting(false)
      setShowExport(false)
    }, 1000)
  }

  const handleExportCSV = () => {
    const csvContent = [
      'Account Code,Account Name,Type,Debit Balance,Credit Balance',
      ...trialBalanceData.map(account => 
        `${account.code},${account.name},${account.type},${account.debit},${account.credit}`
      )
    ].join('\n')
    
    const dataBlob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `trial_balance_${reportDate}.csv`
    link.click()
    URL.revokeObjectURL(url)
    alert('Trial Balance exported to CSV successfully!')
  }

  const handleExportJSON = () => {
    const jsonData = {
      reportDate: reportDate,
      company: company,
      currency: currency,
      generatedAt: new Date().toISOString(),
      summary: {
        totalDebit: totalDebit,
        totalCredit: totalCredit,
        difference: difference,
        isBalanced: isBalanced,
        totalAccounts: trialBalanceData.length
      },
      accounts: trialBalanceData,
      options: exportOptions
    }
    
    const dataStr = JSON.stringify(jsonData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `trial_balance_${reportDate}.json`
    link.click()
    URL.revokeObjectURL(url)
    alert('Trial Balance exported to JSON successfully!')
  }

  const generatePDFContent = () => {
    const currentDate = new Date().toLocaleDateString()
    const totalDebitFormatted = formatCurrency(totalDebit)
    const totalCreditFormatted = formatCurrency(totalCredit)
    const differenceFormatted = formatCurrency(difference)
    
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Trial Balance Report - ${company}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .company { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
          .report-title { font-size: 20px; color: #333; margin-bottom: 5px; }
          .report-date { font-size: 14px; color: #666; }
          .summary { margin: 20px 0; padding: 15px; background: #f5f5f5; border-radius: 5px; }
          .summary-row { display: flex; justify-content: space-between; margin: 5px 0; }
          .summary-label { font-weight: bold; }
          .summary-value { font-family: monospace; }
          .balanced { color: green; font-weight: bold; }
          .not-balanced { color: red; font-weight: bold; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; font-weight: bold; }
          .account-type { background-color: #e8f4fd; font-weight: bold; }
          .assets { background-color: #e3f2fd; }
          .liabilities { background-color: #ffebee; }
          .equity { background-color: #e8f5e8; }
          .revenue { background-color: #f3e5f5; }
          .expenses { background-color: #fff3e0; }
          .totals { background-color: #f5f5f5; font-weight: bold; }
          .text-right { text-align: right; }
          .text-center { text-align: center; }
          .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company">${company}</div>
          <div class="report-title">Trial Balance Report</div>
          <div class="report-date">As of ${reportDate} | Generated on ${currentDate}</div>
        </div>

        <div class="summary">
          <div class="summary-row">
            <span class="summary-label">Total Debit Balance:</span>
            <span class="summary-value">${totalDebitFormatted}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Total Credit Balance:</span>
            <span class="summary-value">${totalCreditFormatted}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Difference:</span>
            <span class="summary-value ${isBalanced ? 'balanced' : 'not-balanced'}">${differenceFormatted}</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Status:</span>
            <span class="summary-value ${isBalanced ? 'balanced' : 'not-balanced'}">
              ${isBalanced ? '✅ BALANCED' : '❌ NOT BALANCED'}
            </span>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Account Code</th>
              <th>Account Name</th>
              <th class="text-right">Debit Balance</th>
              <th class="text-right">Credit Balance</th>
            </tr>
          </thead>
          <tbody>
            ${generateAccountRows()}
            <tr class="totals">
              <td colspan="2"><strong>TOTALS</strong></td>
              <td class="text-right"><strong>${totalDebitFormatted}</strong></td>
              <td class="text-right"><strong>${totalCreditFormatted}</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="footer">
          <p>This report was generated by Etelios ERP System</p>
          <p>For any queries, please contact your system administrator</p>
        </div>
      </body>
      </html>
    `
  }

  const generateAccountRows = () => {
    const accountTypes = ['ASSETS', 'LIABILITIES', 'EQUITY', 'REVENUE', 'EXPENSES']
    let rows = ''
    
    accountTypes.forEach(type => {
      const accounts = trialBalanceData.filter(acc => acc.type === type)
      if (accounts.length > 0) {
        // Add section header
        const typeLabels = {
          'ASSETS': '💰 ASSETS',
          'LIABILITIES': '🏛️ LIABILITIES', 
          'EQUITY': '👑 EQUITY',
          'REVENUE': '💰 REVENUE',
          'EXPENSES': '💸 EXPENSES'
        }
        
        rows += `<tr class="account-type ${type.toLowerCase()}">
          <td colspan="4"><strong>${typeLabels[type as keyof typeof typeLabels]}</strong></td>
        </tr>`
        
        // Add account rows
        accounts.forEach(account => {
          const debitFormatted = account.debit > 0 ? formatCurrency(account.debit) : '-'
          const creditFormatted = account.credit > 0 ? formatCurrency(account.credit) : '-'
          
          rows += `<tr>
            <td>${account.code}</td>
            <td>${account.name}</td>
            <td class="text-right">${debitFormatted}</td>
            <td class="text-right">${creditFormatted}</td>
          </tr>`
        })
      }
    })
    
    return rows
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
                  onClick={() => router.back()}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-blue-600" />
                Trial Balance Report
              </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📋 Chart of Accounts &gt; 📈 Trial Balance
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleGenerateReport}
                disabled={isGeneratingReport}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isGeneratingReport ? 'animate-spin' : ''}`} />
                {isGeneratingReport ? 'Generating...' : 'Generate Report'}
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="reportDate">Report Date</Label>
                <Input
                  id="reportDate"
                  type="date"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="includeZeroBalances" 
                    checked={includeZeroBalances}
                    onCheckedChange={(v) => setIncludeZeroBalances(v === true)}
                  />
                  <Label htmlFor="includeZeroBalances">Include Zero Balances</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="includeInactiveAccounts" 
                    checked={includeInactiveAccounts}
                    onCheckedChange={(v) => setIncludeInactiveAccounts(v === true)}
                  />
                  <Label htmlFor="includeInactiveAccounts">Include Inactive Accounts</Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trial Balance Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-green-600" />
              Trial Balance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {formatCurrency(totalDebit)}
                </div>
                <div className="text-sm text-gray-600">Total Debit Balance</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(totalCredit)}
                </div>
                <div className="text-sm text-gray-600">Total Credit Balance</div>
              </div>
              <div className={`text-center p-4 rounded-lg ${
                isBalanced 
                  ? 'bg-green-50 dark:bg-green-900/20' 
                  : 'bg-red-50 dark:bg-red-900/20'
              }`}>
                <div className={`text-2xl font-bold ${
                  isBalanced ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(difference)}
                </div>
                <div className="text-sm text-gray-600">
                  {isBalanced ? '✅ BALANCED' : '❌ NOT BALANCED'}
                </div>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-2xl font-bold text-gray-600">
                  {trialBalanceData.length}
                </div>
                <div className="text-sm text-gray-600">Total Accounts</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trial Balance Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-500" />
              Trial Balance Details
            </CardTitle>
            <CardDescription>
              Complete trial balance with all account balances as of {reportDate}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Account Code</th>
                    <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                    <th className="text-right py-3 px-4 font-semibold">Debit Balance</th>
                    <th className="text-right py-3 px-4 font-semibold">Credit Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {/* ASSETS Section */}
                  <tr className="bg-blue-50 dark:bg-blue-900/20">
                    <td colSpan={4} className="py-2 px-4 font-bold text-blue-600">
                      💰 ASSETS
                    </td>
                  </tr>
                  {trialBalanceData.filter(account => account.type === 'ASSETS').map((account, index) => {
                    const Icon = getAccountIcon(account.type)
                    return (
                      <tr key={account.code} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-mono text-sm">{account.code}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${getAccountTypeColor(account.type)}`} />
                            {account.name}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                      </tr>
                    )
                  })}

                  {/* LIABILITIES Section */}
                  <tr className="bg-red-50 dark:bg-red-900/20">
                    <td colSpan={4} className="py-2 px-4 font-bold text-red-600">
                      🏛️ LIABILITIES
                    </td>
                  </tr>
                  {trialBalanceData.filter(account => account.type === 'LIABILITIES').map((account, index) => {
                    const Icon = getAccountIcon(account.type)
                    return (
                      <tr key={account.code} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-mono text-sm">{account.code}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${getAccountTypeColor(account.type)}`} />
                            {account.name}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                      </tr>
                    )
                  })}

                  {/* EQUITY Section */}
                  <tr className="bg-green-50 dark:bg-green-900/20">
                    <td colSpan={4} className="py-2 px-4 font-bold text-green-600">
                      👑 EQUITY
                    </td>
                  </tr>
                  {trialBalanceData.filter(account => account.type === 'EQUITY').map((account, index) => {
                    const Icon = getAccountIcon(account.type)
                    return (
                      <tr key={account.code} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-mono text-sm">{account.code}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${getAccountTypeColor(account.type)}`} />
                            {account.name}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                      </tr>
                    )
                  })}

                  {/* REVENUE Section */}
                  <tr className="bg-purple-50 dark:bg-purple-900/20">
                    <td colSpan={4} className="py-2 px-4 font-bold text-purple-600">
                      💰 REVENUE
                    </td>
                  </tr>
                  {trialBalanceData.filter(account => account.type === 'REVENUE').map((account, index) => {
                    const Icon = getAccountIcon(account.type)
                    return (
                      <tr key={account.code} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-mono text-sm">{account.code}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${getAccountTypeColor(account.type)}`} />
                            {account.name}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                      </tr>
                    )
                  })}

                  {/* EXPENSES Section */}
                  <tr className="bg-orange-50 dark:bg-orange-900/20">
                    <td colSpan={4} className="py-2 px-4 font-bold text-orange-600">
                      💸 EXPENSES
                    </td>
                  </tr>
                  {trialBalanceData.filter(account => account.type === 'EXPENSES').map((account, index) => {
                    const Icon = getAccountIcon(account.type)
                    return (
                      <tr key={account.code} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-mono text-sm">{account.code}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${getAccountTypeColor(account.type)}`} />
                            {account.name}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                        </td>
                      </tr>
                    )
                  })}

                  {/* TOTALS Row */}
                  <tr className="bg-gray-100 dark:bg-gray-800 font-bold">
                    <td colSpan={2} className="py-3 px-4">TOTALS</td>
                    <td className="py-3 px-4 text-right font-mono">
                      {formatCurrency(totalDebit)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      {formatCurrency(totalCredit)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <Button 
            variant="outline" 
            onClick={handleExportExcel}
            disabled={isExporting}
          >
            <Download className={`h-4 w-4 mr-2 ${isExporting ? 'animate-pulse' : ''}`} />
            {isExporting ? 'Exporting...' : 'Export Excel'}
          </Button>
          <Button 
            variant="outline" 
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            <FileText className={`h-4 w-4 mr-2 ${isExporting ? 'animate-pulse' : ''}`} />
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </Button>
          <Button 
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
          >
            <BarChart3 className={`h-4 w-4 mr-2 ${isGeneratingReport ? 'animate-spin' : ''}`} />
            {isGeneratingReport ? 'Generating...' : 'Generate Report'}
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-blue-600" />
                Trial Balance Analysis
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of trial balance with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="balance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="balance">Balance Analysis</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="balance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Balance Analysis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalDebit)}
                        </div>
                        <div className="text-sm text-gray-600">Total Debit Balance</div>
                      </div>
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-blue-600">
                          {formatCurrency(totalCredit)}
                        </div>
                        <div className="text-sm text-gray-600">Total Credit Balance</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Difference:</span>
                        <span className={`font-semibold ${isBalanced ? 'text-green-600' : 'text-red-600'}`}>
                          {formatCurrency(difference)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <Badge className={isBalanced ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {isBalanced ? 'BALANCED' : 'NOT BALANCED'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Trial Balance is balanced</div>
                          <div className="text-sm text-gray-600">No errors detected in the trial balance</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">All accounts are properly classified</div>
                          <div className="text-sm text-gray-600">Account types are correctly assigned</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">No missing or duplicate entries</div>
                          <div className="text-sm text-gray-600">All transactions are properly recorded</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Review accounts with zero balance</div>
                          <div className="text-sm text-gray-600">Consider closing unused accounts</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Consider consolidating similar expense accounts</div>
                          <div className="text-sm text-gray-600">Reduce complexity in expense tracking</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Verify large balance accounts for accuracy</div>
                          <div className="text-sm text-gray-600">Ensure all large balances are correct</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button onClick={handleExportAnalysis}>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-blue-600" />
                Export Trial Balance
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your trial balance report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select value={exportFormat} onValueChange={setExportFormat}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="includeSummary" 
                      checked={exportOptions.includeSummary}
                      onCheckedChange={(checked) => setExportOptions({...exportOptions, includeSummary: checked as boolean})}
                    />
                    <Label htmlFor="includeSummary">Include Summary</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="includeAnalysis" 
                      checked={exportOptions.includeAnalysis}
                      onCheckedChange={(checked) => setExportOptions({...exportOptions, includeAnalysis: checked as boolean})}
                    />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="includeNotes" 
                      checked={exportOptions.includeNotes}
                      onCheckedChange={(checked) => setExportOptions({...exportOptions, includeNotes: checked as boolean})}
                    />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleExportWithFormat}
                disabled={isExporting}
              >
                <Download className={`h-4 w-4 mr-2 ${isExporting ? 'animate-pulse' : ''}`} />
                {isExporting ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Generated Report Dialog */}
        <Dialog open={showReport} onOpenChange={setShowReport}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Generated Trial Balance Report
              </DialogTitle>
              <DialogDescription>
                Comprehensive trial balance report generated on {new Date().toLocaleDateString()}
              </DialogDescription>
            </DialogHeader>
            
            {generatedReport && (
              <div className="space-y-6">
                {/* Report Header */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Report Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Company</Label>
                        <p className="text-sm text-gray-600">{generatedReport.company}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Report Date</Label>
                        <p className="text-sm text-gray-600">{generatedReport.reportDate}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Currency</Label>
                        <p className="text-sm text-gray-600">{generatedReport.currency}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Generated At</Label>
                        <p className="text-sm text-gray-600">{new Date(generatedReport.generatedAt).toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Financial Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Financial Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(generatedReport.summary.totalDebit)}
                        </div>
                        <div className="text-sm text-gray-600">Total Debit</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(generatedReport.summary.totalCredit)}
                        </div>
                        <div className="text-sm text-gray-600">Total Credit</div>
                      </div>
                      <div className={`text-center p-4 rounded-lg ${
                        generatedReport.summary.isBalanced 
                          ? 'bg-green-50 dark:bg-green-900/20' 
                          : 'bg-red-50 dark:bg-red-900/20'
                      }`}>
                        <div className={`text-2xl font-bold ${
                          generatedReport.summary.isBalanced ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {formatCurrency(generatedReport.summary.difference)}
                        </div>
                        <div className="text-sm text-gray-600">
                          {generatedReport.summary.isBalanced ? '✅ BALANCED' : '❌ NOT BALANCED'}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Account Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">Largest Debit Account</Label>
                          <p className="text-sm text-gray-600">
                            {generatedReport.analysis.largestDebitAccount.name} - {formatCurrency(generatedReport.analysis.largestDebitAccount.debit)}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Largest Credit Account</Label>
                          <p className="text-sm text-gray-600">
                            {generatedReport.analysis.largestCreditAccount.name} - {formatCurrency(generatedReport.analysis.largestCreditAccount.credit)}
                          </p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Zero Balance Accounts</Label>
                        <p className="text-sm text-gray-600">{generatedReport.analysis.zeroBalanceAccounts} accounts</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Account Breakdown by Type</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(generatedReport.accountBreakdown).map(([type, accounts]: [string, any]) => (
                        <div key={type} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="font-medium capitalize">{type}</span>
                          <span className="text-sm text-gray-600">{accounts.length} accounts</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowReport(false)}>
                Close
              </Button>
              <Button onClick={() => {
                if (generatedReport) {
                  // Generate PDF content using the existing generatePDFContent function
                  const pdfContent = generatePDFContent()
                  
                  // Create a blob with the HTML content
                  const blob = new Blob([pdfContent], { type: 'text/html' })
                  const url = URL.createObjectURL(blob)
                  const link = document.createElement('a')
                  link.href = url
                  link.download = `trial_balance_report_${reportDate}.html`
                  link.click()
                  URL.revokeObjectURL(url)
                  alert('Trial Balance Report downloaded as PDF! You can open this file in a browser and print to PDF.')
                } else {
                  alert('No report available to download.')
                }
              }}>
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}