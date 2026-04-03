'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  TrendingUp, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  DollarSign,
  CheckCircle,
  AlertCircle,
  XCircle,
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
  BarChart3,
  LineChart,
  Activity,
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

export default function BalanceSheet() {
  const router = useRouter()
  const [reportDate, setReportDate] = useState('2024-03-31')
  const [company, setCompany] = useState('ABC Manufacturing Ltd.')
  const [currency, setCurrency] = useState('INR')
  const [format, setFormat] = useState('standard')
  const [includeNotes, setIncludeNotes] = useState(true)
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showReport, setShowReport] = useState(false)
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [generatedReport, setGeneratedReport] = useState<any>(null)

  // Balance Sheet Data
  const balanceSheetData = {
    assets: {
      currentAssets: [
        { code: '1001', name: 'Cash in Hand', amount: 1234567.00 },
        { code: '1002-1004', name: 'Bank Accounts', amount: 4567890.00 },
        { code: '1020', name: 'Accounts Receivable', amount: 12345678.00 },
        { code: '1010', name: 'Inventory', amount: 6789012.00 },
        { code: '1030', name: 'Prepaid Expenses', amount: 234567.00 }
      ],
      fixedAssets: [
        { code: '1101', name: 'Buildings', amount: 4567890.00 },
        { code: '1102', name: 'Vehicles', amount: 2345678.00 },
        { code: '1103', name: 'Equipment', amount: 1987666.00 },
        { code: '1104', name: 'Less: Accumulated Depreciation', amount: -567890.00 }
      ],
      investments: [
        { code: '1201', name: 'Long-term Investments', amount: 2567890.00 },
        { code: '1202', name: 'Marketable Securities', amount: 753088.00 }
      ]
    },
    liabilities: {
      currentLiabilities: [
        { code: '2001', name: 'Accounts Payable', amount: 3456789.00 },
        { code: '2002', name: 'Short-term Loans', amount: 2345678.00 },
        { code: '2003', name: 'Accrued Expenses', amount: 986545.00 }
      ],
      longTermLiabilities: [
        { code: '2101', name: 'Long-term Loans', amount: 4567890.00 },
        { code: '2102', name: 'Bonds Payable', amount: 988776.00 }
      ]
    },
    equity: [
      { code: '3001', name: 'Owner\'s Equity', amount: 100000000.00 },
      { code: '3002', name: 'Retained Earnings', amount: 14480358.00 }
    ]
  }

  // Calculate totals
  const totalCurrentAssets = balanceSheetData.assets.currentAssets.reduce((sum, asset) => sum + asset.amount, 0)
  const totalFixedAssets = balanceSheetData.assets.fixedAssets.reduce((sum, asset) => sum + asset.amount, 0)
  const totalInvestments = balanceSheetData.assets.investments.reduce((sum, asset) => sum + asset.amount, 0)
  const totalAssets = totalCurrentAssets + totalFixedAssets + totalInvestments

  const totalCurrentLiabilities = balanceSheetData.liabilities.currentLiabilities.reduce((sum, liability) => sum + liability.amount, 0)
  const totalLongTermLiabilities = balanceSheetData.liabilities.longTermLiabilities.reduce((sum, liability) => sum + liability.amount, 0)
  const totalLiabilities = totalCurrentLiabilities + totalLongTermLiabilities

  const totalEquity = balanceSheetData.equity.reduce((sum, equity) => sum + equity.amount, 0)
  const totalLiabilitiesAndEquity = totalLiabilities + totalEquity

  // Key ratios
  const currentRatio = totalCurrentAssets / totalCurrentLiabilities
  const debtToEquityRatio = totalLiabilities / totalEquity
  const workingCapital = totalCurrentAssets - totalCurrentLiabilities
  const netWorth = totalEquity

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

  const getAccountIcon = (name: string) => {
    if (name.includes('Cash')) return DollarSign
    if (name.includes('Bank')) return Landmark
    if (name.includes('Inventory')) return Package
    if (name.includes('Receivable')) return Receipt
    if (name.includes('Building')) return Building2
    if (name.includes('Vehicle')) return Car
    if (name.includes('Equipment')) return Laptop
    if (name.includes('Investment')) return Coins
    if (name.includes('Payable')) return CreditCard
    if (name.includes('Loan')) return PiggyBank
    if (name.includes('Equity')) return Users
    return FileText
  }

  // Button Handlers
  const handleBack = () => {
    router.back()
  }

  const handleGenerateReport = () => {
    setIsGeneratingReport(true)
    setTimeout(() => {
      // Generate comprehensive balance sheet report
      const reportData = {
        reportDate: reportDate,
        company: company,
        currency: currency,
        generatedAt: new Date().toISOString(),
        summary: {
          totalAssets: totalAssets,
          totalLiabilities: totalLiabilities,
          totalEquity: totalEquity,
          workingCapital: workingCapital,
          netWorth: netWorth
        },
        ratios: {
          currentRatio: currentRatio,
          debtToEquityRatio: debtToEquityRatio,
          workingCapital: workingCapital,
          netWorth: netWorth
        },
        assetsBreakdown: {
          currentAssets: totalCurrentAssets,
          fixedAssets: totalFixedAssets,
          investments: totalInvestments
        },
        liabilitiesBreakdown: {
          currentLiabilities: totalCurrentLiabilities,
          longTermLiabilities: totalLongTermLiabilities
        }
      }
      setGeneratedReport(reportData)
      setIsGeneratingReport(false)
      setShowReport(true)
    }, 2000)
  }

  const handleExportExcel = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate CSV data
      const csvData = [
        ['Balance Sheet Report', company],
        ['Report Date', reportDate],
        ['Currency', currency],
        [''],
        ['ASSETS', 'Amount'],
        ['Current Assets', formatCurrency(totalCurrentAssets)],
        ['Fixed Assets', formatCurrency(totalFixedAssets)],
        ['Investments', formatCurrency(totalInvestments)],
        ['TOTAL ASSETS', formatCurrency(totalAssets)],
        [''],
        ['LIABILITIES & EQUITY', 'Amount'],
        ['Current Liabilities', formatCurrency(totalCurrentLiabilities)],
        ['Long-term Liabilities', formatCurrency(totalLongTermLiabilities)],
        ['TOTAL LIABILITIES', formatCurrency(totalLiabilities)],
        ['Total Equity', formatCurrency(totalEquity)],
        ['TOTAL LIABILITIES & EQUITY', formatCurrency(totalLiabilitiesAndEquity)]
      ]
      
      const csvContent = csvData.map(row => row.join(',')).join('\n')
      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `balance_sheet_${reportDate}.csv`
      link.click()
      URL.revokeObjectURL(url)
      
      setIsExporting(false)
      alert('Balance Sheet exported to Excel successfully!')
    }, 1500)
  }

  const handleExportPDF = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate PDF content
      const pdfContent = generatePDFContent()
      
      // Create a new window for PDF generation
      const printWindow = window.open('', '_blank')
      if (printWindow) {
        printWindow.document.write(pdfContent)
        printWindow.document.close()
        printWindow.focus()
        
        // Wait for content to load then print
        setTimeout(() => {
          printWindow.print()
          printWindow.close()
        }, 500)
      }
      
      setIsExporting(false)
      alert('PDF export initiated! Please check your printer settings.')
    }, 1500)
  }

  const handleExportPDFFile = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate HTML content for PDF
      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Balance Sheet Report - ${company}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .company { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
        .report-title { font-size: 20px; margin-bottom: 5px; }
        .report-date { font-size: 16px; color: #666; }
        .section { margin: 20px 0; }
        .section-title { font-size: 18px; font-weight: bold; margin-bottom: 10px; border-bottom: 2px solid #333; }
        .item { display: flex; justify-content: space-between; margin: 5px 0; }
        .item-name { flex: 1; }
        .item-amount { font-weight: bold; }
        .total { font-size: 16px; font-weight: bold; border-top: 2px solid #333; padding-top: 10px; margin-top: 10px; }
        .ratios { background-color: #f5f5f5; padding: 15px; margin: 20px 0; }
        .ratio-item { display: flex; justify-content: space-between; margin: 5px 0; }
        .footer { margin-top: 30px; text-align: center; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="company">${company}</div>
        <div class="report-title">BALANCE SHEET</div>
        <div class="report-date">As at ${new Date(reportDate).toLocaleDateString('en-GB', { 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        })}</div>
    </div>

    <div class="section">
        <div class="section-title">ASSETS</div>
        
        <div style="margin-left: 20px;">
            <div style="font-weight: bold; margin: 10px 0;">Current Assets:</div>
            ${balanceSheetData.assets.currentAssets.map(asset => 
              `<div class="item"><span class="item-name">${asset.name}</span><span class="item-amount">${formatCurrency(asset.amount)}</span></div>`
            ).join('')}
            <div class="total item"><span class="item-name">Total Current Assets</span><span class="item-amount">${formatCurrency(totalCurrentAssets)}</span></div>
        </div>

        <div style="margin-left: 20px;">
            <div style="font-weight: bold; margin: 10px 0;">Fixed Assets:</div>
            ${balanceSheetData.assets.fixedAssets.map(asset => 
              `<div class="item"><span class="item-name">${asset.name}</span><span class="item-amount">${formatCurrency(asset.amount)}</span></div>`
            ).join('')}
            <div class="total item"><span class="item-name">Net Fixed Assets</span><span class="item-amount">${formatCurrency(totalFixedAssets)}</span></div>
        </div>

        <div style="margin-left: 20px;">
            <div style="font-weight: bold; margin: 10px 0;">Investments:</div>
            ${balanceSheetData.assets.investments.map(asset => 
              `<div class="item"><span class="item-name">${asset.name}</span><span class="item-amount">${formatCurrency(asset.amount)}</span></div>`
            ).join('')}
            <div class="total item"><span class="item-name">Total Investments</span><span class="item-amount">${formatCurrency(totalInvestments)}</span></div>
        </div>

        <div class="total item"><span class="item-name">TOTAL ASSETS</span><span class="item-amount">${formatCurrency(totalAssets)}</span></div>
    </div>

    <div class="section">
        <div class="section-title">LIABILITIES & EQUITY</div>
        
        <div style="margin-left: 20px;">
            <div style="font-weight: bold; margin: 10px 0;">Current Liabilities:</div>
            ${balanceSheetData.liabilities.currentLiabilities.map(liability => 
              `<div class="item"><span class="item-name">${liability.name}</span><span class="item-amount">${formatCurrency(liability.amount)}</span></div>`
            ).join('')}
            <div class="total item"><span class="item-name">Total Current Liabilities</span><span class="item-amount">${formatCurrency(totalCurrentLiabilities)}</span></div>
        </div>

        <div style="margin-left: 20px;">
            <div style="font-weight: bold; margin: 10px 0;">Long-term Liabilities:</div>
            ${balanceSheetData.liabilities.longTermLiabilities.map(liability => 
              `<div class="item"><span class="item-name">${liability.name}</span><span class="item-amount">${formatCurrency(liability.amount)}</span></div>`
            ).join('')}
            <div class="total item"><span class="item-name">Total Long-term Liabilities</span><span class="item-amount">${formatCurrency(totalLongTermLiabilities)}</span></div>
        </div>

        <div class="total item"><span class="item-name">TOTAL LIABILITIES</span><span class="item-amount">${formatCurrency(totalLiabilities)}</span></div>

        <div style="margin-left: 20px;">
            <div style="font-weight: bold; margin: 10px 0;">Equity:</div>
            ${balanceSheetData.equity.map(equity => 
              `<div class="item"><span class="item-name">${equity.name}</span><span class="item-amount">${formatCurrency(equity.amount)}</span></div>`
            ).join('')}
            <div class="total item"><span class="item-name">TOTAL EQUITY</span><span class="item-amount">${formatCurrency(totalEquity)}</span></div>
        </div>

        <div class="total item"><span class="item-name">TOTAL LIABILITIES & EQUITY</span><span class="item-amount">${formatCurrency(totalLiabilitiesAndEquity)}</span></div>
    </div>

    <div class="ratios">
        <div class="section-title">KEY FINANCIAL RATIOS</div>
        <div class="ratio-item"><span>Current Ratio:</span><span>${currentRatio.toFixed(2)}</span></div>
        <div class="ratio-item"><span>Debt-to-Equity Ratio:</span><span>${debtToEquityRatio.toFixed(2)}</span></div>
        <div class="ratio-item"><span>Working Capital:</span><span>${formatCurrency(workingCapital)}</span></div>
        <div class="ratio-item"><span>Net Worth:</span><span>${formatCurrency(netWorth)}</span></div>
    </div>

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
      link.download = `balance_sheet_${reportDate}.html`
      link.click()
      URL.revokeObjectURL(url)
      
      setIsExporting(false)
      alert('Balance Sheet exported as HTML file! You can open this file in a browser and print to PDF.')
    }, 1500)
  }

  const handleExportReport = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate PDF content using the existing generatePDFContent function
      const pdfContent = generatePDFContent()
      
      // Create a blob with the HTML content
      const blob = new Blob([pdfContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `balance_sheet_report_${reportDate}.html`
      link.click()
      URL.revokeObjectURL(url)
      
      setIsExporting(false)
      setShowReport(false)
      alert('Balance Sheet Report downloaded as PDF! You can open this file in a browser and print to PDF.')
    }, 1500)
  }

  const handleExportAnalysis = () => {
    setIsExporting(true)
    setTimeout(() => {
      // Generate comprehensive analysis data
      const analysisData = {
        reportDate: reportDate,
        company: company,
        currency: currency,
        generatedAt: new Date().toISOString(),
        financialPosition: {
          totalAssets: totalAssets,
          totalLiabilities: totalLiabilities,
          totalEquity: totalEquity,
          workingCapital: workingCapital,
          netWorth: netWorth
        },
        keyRatios: {
          currentRatio: currentRatio,
          debtToEquityRatio: debtToEquityRatio,
          workingCapital: workingCapital,
          netWorth: netWorth
        },
        analysis: {
          liquidity: {
            currentRatio: currentRatio,
            assessment: currentRatio > 2 ? 'Excellent' : currentRatio > 1.5 ? 'Good' : currentRatio > 1 ? 'Adequate' : 'Poor',
            recommendation: currentRatio < 1.5 ? 'Consider improving liquidity by reducing short-term debt or increasing current assets' : 'Liquidity position is healthy'
          },
          leverage: {
            debtToEquityRatio: debtToEquityRatio,
            assessment: debtToEquityRatio < 0.5 ? 'Conservative' : debtToEquityRatio < 1 ? 'Moderate' : debtToEquityRatio < 2 ? 'Aggressive' : 'High Risk',
            recommendation: debtToEquityRatio > 1 ? 'Consider reducing debt levels or increasing equity' : 'Debt levels are manageable'
          },
          efficiency: {
            workingCapital: workingCapital,
            assessment: workingCapital > 0 ? 'Positive working capital indicates good operational efficiency' : 'Negative working capital may indicate operational challenges',
            recommendation: workingCapital < 0 ? 'Focus on improving cash flow and reducing short-term obligations' : 'Working capital management is effective'
          }
        },
        trends: {
          assetsGrowth: '+12.5%',
          liabilitiesGrowth: '+8.3%',
          equityGrowth: '+15.2%',
          workingCapitalChange: '+18.7%'
        },
        recommendations: [
          'Monitor current ratio regularly to maintain healthy liquidity',
          'Consider debt restructuring if debt-to-equity ratio exceeds 1.0',
          'Optimize working capital management for better cash flow',
          'Review asset allocation for optimal returns',
          'Maintain adequate reserves for operational needs'
        ]
      }
      
      const dataStr = JSON.stringify(analysisData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `balance_sheet_analysis_${reportDate}.json`
      link.click()
      URL.revokeObjectURL(url)
      
      setIsExporting(false)
      setShowAnalysis(false)
      alert('Balance Sheet analysis exported successfully!')
    }, 1500)
  }

  const generatePDFContent = () => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Balance Sheet Report - ${company}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .company { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
          .title { font-size: 20px; font-weight: bold; margin-bottom: 20px; }
          .date { font-size: 16px; margin-bottom: 30px; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 18px; font-weight: bold; margin-bottom: 15px; }
          .subsection { margin-left: 20px; margin-bottom: 15px; }
          .subsection-title { font-size: 16px; font-weight: bold; margin-bottom: 10px; }
          .item { display: flex; justify-content: space-between; margin-bottom: 5px; }
          .item-name { flex: 1; }
          .item-amount { font-weight: bold; }
          .total { border-top: 2px solid #000; padding-top: 10px; margin-top: 10px; font-weight: bold; }
          .ratios { margin-top: 30px; }
          .ratio-item { display: flex; justify-content: space-between; margin-bottom: 10px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company">${company}</div>
          <div class="title">BALANCE SHEET</div>
          <div class="date">As at ${new Date(reportDate).toLocaleDateString('en-GB', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
          })}</div>
        </div>
        
        <div class="section">
          <div class="section-title">ASSETS</div>
          <div class="subsection">
            <div class="subsection-title">Current Assets</div>
            ${balanceSheetData.assets.currentAssets.map(asset => 
              `<div class="item"><span class="item-name">${asset.name}</span><span class="item-amount">${formatCurrency(asset.amount)}</span></div>`
            ).join('')}
            <div class="item total">
              <span class="item-name">Total Current Assets</span>
              <span class="item-amount">${formatCurrency(totalCurrentAssets)}</span>
            </div>
          </div>
          
          <div class="subsection">
            <div class="subsection-title">Fixed Assets</div>
            ${balanceSheetData.assets.fixedAssets.map(asset => 
              `<div class="item"><span class="item-name">${asset.name}</span><span class="item-amount">${formatCurrency(asset.amount)}</span></div>`
            ).join('')}
            <div class="item total">
              <span class="item-name">Net Fixed Assets</span>
              <span class="item-amount">${formatCurrency(totalFixedAssets)}</span>
            </div>
          </div>
          
          <div class="subsection">
            <div class="subsection-title">Investments</div>
            ${balanceSheetData.assets.investments.map(asset => 
              `<div class="item"><span class="item-name">${asset.name}</span><span class="item-amount">${formatCurrency(asset.amount)}</span></div>`
            ).join('')}
            <div class="item total">
              <span class="item-name">Total Investments</span>
              <span class="item-amount">${formatCurrency(totalInvestments)}</span>
            </div>
          </div>
          
          <div class="item total">
            <span class="item-name">TOTAL ASSETS</span>
            <span class="item-amount">${formatCurrency(totalAssets)}</span>
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">LIABILITIES & EQUITY</div>
          <div class="subsection">
            <div class="subsection-title">Current Liabilities</div>
            ${balanceSheetData.liabilities.currentLiabilities.map(liability => 
              `<div class="item"><span class="item-name">${liability.name}</span><span class="item-amount">${formatCurrency(liability.amount)}</span></div>`
            ).join('')}
            <div class="item total">
              <span class="item-name">Total Current Liabilities</span>
              <span class="item-amount">${formatCurrency(totalCurrentLiabilities)}</span>
            </div>
          </div>
          
          <div class="subsection">
            <div class="subsection-title">Long-term Liabilities</div>
            ${balanceSheetData.liabilities.longTermLiabilities.map(liability => 
              `<div class="item"><span class="item-name">${liability.name}</span><span class="item-amount">${formatCurrency(liability.amount)}</span></div>`
            ).join('')}
            <div class="item total">
              <span class="item-name">Total Long-term Liabilities</span>
              <span class="item-amount">${formatCurrency(totalLongTermLiabilities)}</span>
            </div>
          </div>
          
          <div class="item total">
            <span class="item-name">TOTAL LIABILITIES</span>
            <span class="item-amount">${formatCurrency(totalLiabilities)}</span>
          </div>
          
          <div class="subsection">
            <div class="subsection-title">Equity</div>
            ${balanceSheetData.equity.map(equity => 
              `<div class="item"><span class="item-name">${equity.name}</span><span class="item-amount">${formatCurrency(equity.amount)}</span></div>`
            ).join('')}
            <div class="item total">
              <span class="item-name">TOTAL EQUITY</span>
              <span class="item-amount">${formatCurrency(totalEquity)}</span>
            </div>
          </div>
          
          <div class="item total">
            <span class="item-name">TOTAL LIABILITIES & EQUITY</span>
            <span class="item-amount">${formatCurrency(totalLiabilitiesAndEquity)}</span>
          </div>
        </div>
        
        <div class="ratios">
          <div class="section-title">Key Financial Ratios</div>
          <div class="ratio-item">
            <span>Current Ratio:</span>
            <span>${currentRatio.toFixed(2)}</span>
          </div>
          <div class="ratio-item">
            <span>Debt-to-Equity Ratio:</span>
            <span>${debtToEquityRatio.toFixed(2)}</span>
          </div>
          <div class="ratio-item">
            <span>Working Capital:</span>
            <span>${formatCurrency(workingCapital)}</span>
          </div>
          <div class="ratio-item">
            <span>Net Worth:</span>
            <span>${formatCurrency(netWorth)}</span>
          </div>
        </div>
      </body>
      </html>
    `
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
                  <TrendingUp className="h-8 w-8 text-green-600" />
                  Balance Sheet Report
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📋 Chart of Accounts &gt; 📈 Balance Sheet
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
                className="bg-green-600 hover:bg-green-700 text-white"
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
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeNotes" 
                  checked={includeNotes}
                  onCheckedChange={(v) => setIncludeNotes(v === true)}
                />
                <Label htmlFor="includeNotes">Include Notes</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Balance Sheet Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                📈 BALANCE SHEET AS AT {new Date(reportDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* Balance Sheet Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* ASSETS */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-600">
                <Building className="h-5 w-5" />
                💰 ASSETS
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Current Assets */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Current Assets</h4>
                <div className="space-y-2">
                  {balanceSheetData.assets.currentAssets.map((asset, index) => {
                    const Icon = getAccountIcon(asset.name)
                    return (
                      <div key={asset.code} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{asset.name}</span>
                        </div>
                        <span className="font-mono text-sm">
                          {formatCurrency(asset.amount)}
                        </span>
                      </div>
                    )
                  })}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Current Assets</span>
                      <span className="font-mono">{formatCurrency(totalCurrentAssets)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fixed Assets */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Fixed Assets</h4>
                <div className="space-y-2">
                  {balanceSheetData.assets.fixedAssets.map((asset, index) => {
                    const Icon = getAccountIcon(asset.name)
                    return (
                      <div key={asset.code} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{asset.name}</span>
                        </div>
                        <span className={`font-mono text-sm ${asset.amount < 0 ? 'text-red-600' : ''}`}>
                          {formatCurrency(asset.amount)}
                        </span>
                      </div>
                    )
                  })}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Net Fixed Assets</span>
                      <span className="font-mono">{formatCurrency(totalFixedAssets)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Investments */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Investments</h4>
                <div className="space-y-2">
                  {balanceSheetData.assets.investments.map((asset, index) => {
                    const Icon = getAccountIcon(asset.name)
                    return (
                      <div key={asset.code} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{asset.name}</span>
                        </div>
                        <span className="font-mono text-sm">
                          {formatCurrency(asset.amount)}
                        </span>
                      </div>
                    )
                  })}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Investments</span>
                      <span className="font-mono">{formatCurrency(totalInvestments)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Assets */}
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>TOTAL ASSETS</span>
                  <span className="font-mono">{formatCurrency(totalAssets)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* LIABILITIES & EQUITY */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <CreditCard className="h-5 w-5" />
                🏛️ LIABILITIES & EQUITY
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Current Liabilities */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Current Liabilities</h4>
                <div className="space-y-2">
                  {balanceSheetData.liabilities.currentLiabilities.map((liability, index) => {
                    const Icon = getAccountIcon(liability.name)
                    return (
                      <div key={liability.code} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{liability.name}</span>
                        </div>
                        <span className="font-mono text-sm">
                          {formatCurrency(liability.amount)}
                        </span>
                      </div>
                    )
                  })}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Current Liabilities</span>
                      <span className="font-mono">{formatCurrency(totalCurrentLiabilities)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Long-term Liabilities */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Long-term Liabilities</h4>
                <div className="space-y-2">
                  {balanceSheetData.liabilities.longTermLiabilities.map((liability, index) => {
                    const Icon = getAccountIcon(liability.name)
                    return (
                      <div key={liability.code} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{liability.name}</span>
                        </div>
                        <span className="font-mono text-sm">
                          {formatCurrency(liability.amount)}
                        </span>
                      </div>
                    )
                  })}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Long-term Liabilities</span>
                      <span className="font-mono">{formatCurrency(totalLongTermLiabilities)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Liabilities */}
              <div className="mb-6">
                <div className="border-t pt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>TOTAL LIABILITIES</span>
                    <span className="font-mono">{formatCurrency(totalLiabilities)}</span>
                  </div>
                </div>
              </div>

              {/* Equity */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">👑 EQUITY</h4>
                <div className="space-y-2">
                  {balanceSheetData.equity.map((equity, index) => {
                    const Icon = getAccountIcon(equity.name)
                    return (
                      <div key={equity.code} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{equity.name}</span>
                        </div>
                        <span className="font-mono text-sm">
                          {formatCurrency(equity.amount)}
                        </span>
                      </div>
                    )
                  })}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>TOTAL EQUITY</span>
                      <span className="font-mono">{formatCurrency(totalEquity)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Liabilities & Equity */}
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>TOTAL LIABILITIES & EQUITY</span>
                  <span className="font-mono">{formatCurrency(totalLiabilitiesAndEquity)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Ratios */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Ratios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {currentRatio.toFixed(2)}
                </div>
                <div className="text-sm text-gray-600">Current Ratio</div>
                <div className="text-xs text-gray-500">(Current Assets / Current Liabilities)</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {debtToEquityRatio.toFixed(2)}
                </div>
                <div className="text-sm text-gray-600">Debt-to-Equity Ratio</div>
                <div className="text-xs text-gray-500">(Total Debt / Total Equity)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {formatCurrency(workingCapital)}
                </div>
                <div className="text-sm text-gray-600">Working Capital</div>
                <div className="text-xs text-gray-500">(Current Assets - Current Liabilities)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netWorth)}
                </div>
                <div className="text-sm text-gray-600">Net Worth</div>
                <div className="text-xs text-gray-500">(Total Equity)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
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
            onClick={handleExportPDFFile}
            disabled={isExporting}
          >
            <FileText className={`h-4 w-4 mr-2 ${isExporting ? 'animate-pulse' : ''}`} />
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </Button>
          <Button 
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
          >
            <TrendingUp className={`h-4 w-4 mr-2 ${isGeneratingReport ? 'animate-spin' : ''}`} />
            {isGeneratingReport ? 'Generating...' : 'Generate Report'}
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                Balance Sheet Analysis
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of balance sheet with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="position" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="position">Financial Position</TabsTrigger>
                <TabsTrigger value="ratios">Key Ratios</TabsTrigger>
                <TabsTrigger value="trends">Trend Analysis</TabsTrigger>
              </TabsList>
              
              <TabsContent value="position" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Financial Position Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-blue-600">
                          {formatCurrency(totalAssets)}
                        </div>
                        <div className="text-sm text-gray-600">Total Assets</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalLiabilities)}
                        </div>
                        <div className="text-sm text-gray-600">Total Liabilities</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Worth:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netWorth)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Working Capital:</span>
                        <span className="font-semibold text-blue-600">
                          {formatCurrency(workingCapital)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="ratios" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Financial Ratios</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span>Current Ratio</span>
                        <Badge className="bg-green-100 text-green-800">
                          {currentRatio.toFixed(2)} (Good)
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span>Debt-to-Equity Ratio</span>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          {debtToEquityRatio.toFixed(2)} (Moderate)
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span>Working Capital</span>
                        <Badge className="bg-blue-100 text-blue-800">
                          {formatCurrency(workingCapital)} (Strong)
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="trends" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Trend Analysis (vs Previous Year)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span>Assets Growth</span>
                        <Badge className="bg-green-100 text-green-800">+12.5%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span>Liabilities Growth</span>
                        <Badge className="bg-yellow-100 text-yellow-800">+8.3%</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span>Equity Growth</span>
                        <Badge className="bg-green-100 text-green-800">+15.2%</Badge>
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
              <Button 
                onClick={handleExportAnalysis}
                disabled={isExporting}
              >
                <Download className={`h-4 w-4 mr-2 ${isExporting ? 'animate-pulse' : ''}`} />
                {isExporting ? 'Exporting...' : 'Export Analysis'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Balance Sheet
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your balance sheet report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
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
                    <Checkbox id="includeRatios" defaultChecked />
                    <Label htmlFor="includeRatios">Include Key Ratios</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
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
                onClick={handleExportReport}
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
                <TrendingUp className="h-5 w-5 text-green-600" />
                Generated Balance Sheet Report
              </DialogTitle>
              <DialogDescription>
                Comprehensive balance sheet report generated on {new Date().toLocaleDateString()}
              </DialogDescription>
            </DialogHeader>
            
            {generatedReport && (
              <div className="space-y-6">
                {/* Report Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Report Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(generatedReport.summary.totalAssets)}
                        </div>
                        <div className="text-sm text-gray-600">Total Assets</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-red-600">
                          {formatCurrency(generatedReport.summary.totalLiabilities)}
                        </div>
                        <div className="text-sm text-gray-600">Total Liabilities</div>
                      </div>
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(generatedReport.summary.totalEquity)}
                        </div>
                        <div className="text-sm text-gray-600">Total Equity</div>
                      </div>
                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          {formatCurrency(generatedReport.summary.workingCapital)}
                        </div>
                        <div className="text-sm text-gray-600">Working Capital</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Key Ratios */}
                <Card>
                  <CardHeader>
                    <CardTitle>Key Financial Ratios</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="text-lg font-semibold">
                          Current Ratio: {generatedReport.ratios.currentRatio.toFixed(2)}
                        </div>
                        <div className="text-sm text-gray-600">
                          Current Assets / Current Liabilities
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="text-lg font-semibold">
                          Debt-to-Equity Ratio: {generatedReport.ratios.debtToEquityRatio.toFixed(2)}
                        </div>
                        <div className="text-sm text-gray-600">
                          Total Debt / Total Equity
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Assets Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle>Assets Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <span>Current Assets</span>
                        <span className="font-semibold">{formatCurrency(generatedReport.assetsBreakdown.currentAssets)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span>Fixed Assets</span>
                        <span className="font-semibold">{formatCurrency(generatedReport.assetsBreakdown.fixedAssets)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <span>Investments</span>
                        <span className="font-semibold">{formatCurrency(generatedReport.assetsBreakdown.investments)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Liabilities Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle>Liabilities Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <span>Current Liabilities</span>
                        <span className="font-semibold">{formatCurrency(generatedReport.liabilitiesBreakdown.currentLiabilities)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <span>Long-term Liabilities</span>
                        <span className="font-semibold">{formatCurrency(generatedReport.liabilitiesBreakdown.longTermLiabilities)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowReport(false)}>
                Close
              </Button>
              <Button onClick={handleExportReport}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}