'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  ArrowLeft, 
  Printer, 
  Download,
  FileText
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

interface PayslipData {
  id: string
  employee: {
    name: string
    code: string
    designation: string
    department: string
    location: string
    bankAccount: string
  }
  period: string
  earnings: {
    basicSalary: number
    hra: number
    specialAllowance: number
    variablePay: number
  }
  deductions: {
    epfEmployee: number
    esicEmployee: number
    professionalTax: number
    tds: number
  }
  netTakeHome: number
}

export default function PrintAllPayslipsPage() {
  const [payslips, setPayslips] = useState<PayslipData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Fetch all payslips data
    // In real implementation, this would be an API call
    const fetchPayslips = async () => {
      setIsLoading(true)
      // Mock data - replace with actual API call
      const mockPayslips: PayslipData[] = [
        {
          id: '1',
          employee: {
            name: 'Rajesh Kumar',
            code: 'SALES-001',
            designation: 'Sales Executive',
            department: 'Sales',
            location: 'Mumbai Central',
            bankAccount: '****1234'
          },
          period: 'January 2024',
          earnings: {
            basicSalary: 22500,
            hra: 11250,
            specialAllowance: 11250,
            variablePay: 0
          },
          deductions: {
            epfEmployee: 2700,
            esicEmployee: 375,
            professionalTax: 200,
            tds: 0
          },
          netTakeHome: 41725
        },
        {
          id: '2',
          employee: {
            name: 'Priya Sharma',
            code: 'OPT-001',
            designation: 'Optometrist',
            department: 'Optometry',
            location: 'Delhi NCR',
            bankAccount: '****5678'
          },
          period: 'January 2024',
          earnings: {
            basicSalary: 27500,
            hra: 13750,
            specialAllowance: 13750,
            variablePay: 5000
          },
          deductions: {
            epfEmployee: 3300,
            esicEmployee: 412,
            professionalTax: 200,
            tds: 0
          },
          netTakeHome: 51038
        },
        {
          id: '3',
          employee: {
            name: 'Vikram Singh',
            code: 'MGT-002',
            designation: 'Store Manager',
            department: 'Operations',
            location: 'Bangalore',
            bankAccount: '****9012'
          },
          period: 'January 2024',
          earnings: {
            basicSalary: 35000,
            hra: 17500,
            specialAllowance: 17500,
            variablePay: 0
          },
          deductions: {
            epfEmployee: 4200,
            esicEmployee: 525,
            professionalTax: 200,
            tds: 0
          },
          netTakeHome: 65075
        }
      ]
      
      // Simulate API delay
      setTimeout(() => {
        setPayslips(mockPayslips)
        setIsLoading(false)
      }, 500)
    }

    fetchPayslips()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const [isDownloading, setIsDownloading] = useState(false)

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = async () => {
    setIsDownloading(true)
    try {
      // Generate HTML content for all payslips
      const htmlContent = generatePayslipsHTML(payslips)
      
      // Create a blob and download
      const blob = new Blob([htmlContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `all-payslips-${payslips[0]?.period.replace(' ', '-') || 'payslips'}.html`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      // Also trigger print dialog for PDF option
      setTimeout(() => {
        window.print()
      }, 100)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Failed to download PDF. Please try printing and saving as PDF instead.')
    } finally {
      setIsDownloading(false)
    }
  }

  const generatePayslipsHTML = (payslipsData: PayslipData[]) => {
    const calculateTotals = (payslip: PayslipData) => {
      const totalEarnings = 
        payslip.earnings.basicSalary +
        payslip.earnings.hra +
        payslip.earnings.specialAllowance +
        payslip.earnings.variablePay

      const totalDeductions = 
        payslip.deductions.epfEmployee +
        payslip.deductions.esicEmployee +
        payslip.deductions.professionalTax +
        payslip.deductions.tds

      return { totalEarnings, totalDeductions }
    }

    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(amount)
    }

    let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All Payslips - ${payslipsData[0]?.period || 'Payslips'}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      background: white;
    }
    .payslip {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 32px;
      page-break-after: always;
      page-break-inside: avoid;
    }
    .payslip:last-child {
      page-break-after: auto;
    }
    .header {
      border-bottom: 2px solid #d1d5db;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    .header h2 {
      font-size: 24px;
      font-weight: bold;
      color: #111827;
      margin-bottom: 8px;
    }
    .header p {
      color: #6b7280;
      font-size: 14px;
    }
    .header .employee-code {
      text-align: right;
      margin-top: 8px;
    }
    .info-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }
    .info-block h3 {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      margin-bottom: 12px;
    }
    .info-block p {
      font-size: 14px;
      color: #6b7280;
      margin-bottom: 4px;
    }
    .info-block p span {
      font-weight: 500;
      color: #111827;
    }
    .summary-block {
      background: #f9fafb;
      padding: 16px;
      border-radius: 8px;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 14px;
    }
    .summary-row.total {
      border-top: 2px solid #d1d5db;
      margin-top: 8px;
      padding-top: 12px;
      font-weight: bold;
      font-size: 18px;
    }
    .breakdown {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }
    .breakdown-section h3 {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      padding-bottom: 8px;
      border-bottom: 1px solid #d1d5db;
      margin-bottom: 12px;
    }
    .breakdown-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 14px;
      color: #6b7280;
    }
    .breakdown-row .amount {
      font-weight: 500;
      color: #111827;
    }
    .breakdown-total {
      border-top: 1px solid #d1d5db;
      margin-top: 8px;
      padding-top: 12px;
      font-weight: 600;
    }
    .footer {
      border-top: 1px solid #d1d5db;
      padding-top: 16px;
      margin-top: 24px;
      text-align: center;
      font-size: 12px;
      color: #9ca3af;
    }
    @media print {
      body {
        padding: 0;
      }
      .payslip {
        margin-bottom: 0;
        page-break-after: always;
      }
    }
  </style>
</head>
<body>`

    payslipsData.forEach((payslip, index) => {
      const { totalEarnings, totalDeductions } = calculateTotals(payslip)
      
      html += `
  <div class="payslip">
    <div class="header">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div>
          <h2>Payslip</h2>
          <p>Period: ${payslip.period}</p>
        </div>
        <div class="employee-code">
          <div style="font-size: 12px; color: #6b7280;">Employee Code</div>
          <div style="font-size: 18px; font-weight: 600; color: #111827;">${payslip.employee.code}</div>
        </div>
      </div>
    </div>
    
    <div class="info-section">
      <div class="info-block">
        <h3>Employee Information</h3>
        <p><span>Name:</span> ${payslip.employee.name}</p>
        <p><span>Designation:</span> ${payslip.employee.designation}</p>
        <p><span>Department:</span> ${toDeptValue(payslip.employee.department)}</p>
        <p><span>Location:</span> ${payslip.employee.location}</p>
        <p><span>Bank Account:</span> ${payslip.employee.bankAccount}</p>
      </div>
      <div class="info-block">
        <div class="summary-block">
          <h3>Salary Summary</h3>
          <div class="summary-row">
            <span>Gross Earnings:</span>
            <span>${formatCurrency(totalEarnings)}</span>
          </div>
          <div class="summary-row">
            <span>Total Deductions:</span>
            <span>${formatCurrency(totalDeductions)}</span>
          </div>
          <div class="summary-row total">
            <span>Net Take Home:</span>
            <span>${formatCurrency(payslip.netTakeHome)}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="breakdown">
      <div class="breakdown-section">
        <h3>Earnings</h3>
        <div class="breakdown-row">
          <span>Basic Salary</span>
          <span class="amount">${formatCurrency(payslip.earnings.basicSalary)}</span>
        </div>
        <div class="breakdown-row">
          <span>House Rent Allowance (HRA)</span>
          <span class="amount">${formatCurrency(payslip.earnings.hra)}</span>
        </div>
        <div class="breakdown-row">
          <span>Special Allowance</span>
          <span class="amount">${formatCurrency(payslip.earnings.specialAllowance)}</span>
        </div>`
      
      if (payslip.earnings.variablePay > 0) {
        html += `
        <div class="breakdown-row">
          <span>Variable Pay</span>
          <span class="amount">${formatCurrency(payslip.earnings.variablePay)}</span>
        </div>`
      }
      
      html += `
        <div class="breakdown-row breakdown-total">
          <span>Total Earnings</span>
          <span class="amount">${formatCurrency(totalEarnings)}</span>
        </div>
      </div>
      
      <div class="breakdown-section">
        <h3>Deductions</h3>
        <div class="breakdown-row">
          <span>EPF (Employee)</span>
          <span class="amount">${formatCurrency(payslip.deductions.epfEmployee)}</span>
        </div>
        <div class="breakdown-row">
          <span>ESIC (Employee)</span>
          <span class="amount">${formatCurrency(payslip.deductions.esicEmployee)}</span>
        </div>
        <div class="breakdown-row">
          <span>Professional Tax</span>
          <span class="amount">${formatCurrency(payslip.deductions.professionalTax)}</span>
        </div>`
      
      if (payslip.deductions.tds > 0) {
        html += `
        <div class="breakdown-row">
          <span>TDS</span>
          <span class="amount">${formatCurrency(payslip.deductions.tds)}</span>
        </div>`
      }
      
      html += `
        <div class="breakdown-row breakdown-total">
          <span>Total Deductions</span>
          <span class="amount">${formatCurrency(totalDeductions)}</span>
        </div>
      </div>
    </div>
    
    <div class="footer">
      <p>This is a system-generated payslip. For any discrepancies, please contact HR.</p>
      <p style="margin-top: 8px;">Generated on ${new Date().toLocaleDateString('en-IN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}</p>
    </div>
  </div>`
    })

    html += `
</body>
</html>`

    return html
  }

  const calculateTotals = (payslip: PayslipData) => {
    const totalEarnings = 
      payslip.earnings.basicSalary +
      payslip.earnings.hra +
      payslip.earnings.specialAllowance +
      payslip.earnings.variablePay

    const totalDeductions = 
      payslip.deductions.epfEmployee +
      payslip.deductions.esicEmployee +
      payslip.deductions.professionalTax +
      payslip.deductions.tds

    return { totalEarnings, totalDeductions }
  }

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading payslips...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Print Controls - Hidden when printing */}
        <div className="mb-6 print:hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll/payslips">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Print All Payslips
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {payslips.length} payslips ready to print
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownloadPDF}
                disabled={isDownloading || payslips.length === 0}
                variant="outline"
                className="border-gray-300 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDownloading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </>
                )}
              </Button>
              <Button
                onClick={handlePrint}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print All
              </Button>
            </div>
          </div>
        </div>

        {/* Payslips - Print friendly */}
        <div className="space-y-8 print:space-y-4">
          {payslips.map((payslip, index) => {
            const { totalEarnings, totalDeductions } = calculateTotals(payslip)
            
            return (
              <div
                key={payslip.id}
                className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 print:shadow-none print:border print:break-inside-avoid"
              >
                {/* Payslip Header */}
                <div className="border-b border-gray-300 pb-4 mb-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Payslip</h2>
                      <p className="text-sm text-gray-600">Period: {payslip.period}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Employee Code</div>
                      <div className="text-lg font-semibold text-gray-900">{payslip.employee.code}</div>
                    </div>
                  </div>
                </div>

                {/* Employee Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Employee Information</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><span className="font-medium">Name:</span> {payslip.employee.name}</p>
                      <p><span className="font-medium">Designation:</span> {payslip.employee.designation}</p>
                      <p><span className="font-medium">Department:</span> {toDeptValue(payslip.employee.department)}</p>
                      <p><span className="font-medium">Location:</span> {payslip.employee.location}</p>
                      <p><span className="font-medium">Bank Account:</span> {payslip.employee.bankAccount}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Salary Summary</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Gross Earnings:</span>
                        <span className="font-medium text-gray-900">{formatCurrency(totalEarnings)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Deductions:</span>
                        <span className="font-medium text-gray-900">{formatCurrency(totalDeductions)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-gray-300 mt-2">
                        <span className="font-semibold text-gray-900">Net Take Home:</span>
                        <span className="font-bold text-lg text-gray-900">{formatCurrency(payslip.netTakeHome)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Earnings and Deductions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Earnings */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 pb-2 border-b border-gray-300">
                      Earnings
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Basic Salary</span>
                        <span className="font-medium text-gray-900">{formatCurrency(payslip.earnings.basicSalary)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">House Rent Allowance (HRA)</span>
                        <span className="font-medium text-gray-900">{formatCurrency(payslip.earnings.hra)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Special Allowance</span>
                        <span className="font-medium text-gray-900">{formatCurrency(payslip.earnings.specialAllowance)}</span>
                      </div>
                      {payslip.earnings.variablePay > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Variable Pay</span>
                          <span className="font-medium text-gray-900">{formatCurrency(payslip.earnings.variablePay)}</span>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t border-gray-300 mt-2">
                        <span className="font-semibold text-gray-900">Total Earnings</span>
                        <span className="font-semibold text-gray-900">{formatCurrency(totalEarnings)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Deductions */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3 pb-2 border-b border-gray-300">
                      Deductions
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">EPF (Employee)</span>
                        <span className="font-medium text-gray-900">{formatCurrency(payslip.deductions.epfEmployee)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">ESIC (Employee)</span>
                        <span className="font-medium text-gray-900">{formatCurrency(payslip.deductions.esicEmployee)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Professional Tax</span>
                        <span className="font-medium text-gray-900">{formatCurrency(payslip.deductions.professionalTax)}</span>
                      </div>
                      {payslip.deductions.tds > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">TDS</span>
                          <span className="font-medium text-gray-900">{formatCurrency(payslip.deductions.tds)}</span>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t border-gray-300 mt-2">
                        <span className="font-semibold text-gray-900">Total Deductions</span>
                        <span className="font-semibold text-gray-900">{formatCurrency(totalDeductions)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-300 pt-4 mt-6">
                  <div className="text-xs text-gray-500 text-center">
                    <p>This is a system-generated payslip. For any discrepancies, please contact HR.</p>
                    <p className="mt-1">Generated on {new Date().toLocaleDateString('en-IN', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                  </div>
                </div>

                {/* Page Break for Print */}
                {index < payslips.length - 1 && (
                  <div className="hidden print:block print:page-break-after-always"></div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:border {
            border: 1px solid #e5e7eb !important;
          }
          .print\\:break-inside-avoid {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          .print\\:page-break-after-always {
            page-break-after: always;
          }
          .print\\:space-y-4 > * + * {
            margin-top: 1rem;
          }
        }
      `}</style>
    </AppLayout>
  )
}
