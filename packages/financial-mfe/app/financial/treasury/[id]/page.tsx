'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Edit, 
  PiggyBank,
  TrendingUp,
  TrendingDown,
  Landmark,
  FileText,
  BarChart3,
  Coins,
  DollarSign,
  Calendar,
  Building,
  Loader2,
  Download,
  Printer
} from 'lucide-react'

interface TreasuryItem {
  id: string
  title: string
  type: 'investment' | 'deposit' | 'loan' | 'bond' | 'equity'
  amount: string
  maturityDate: string
  interestRate: string
  status: 'active' | 'matured' | 'pending' | 'cancelled'
  description: string
  institution: string
  lastUpdated: string
  nextReview: string
  return: string
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'investment': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    case 'deposit': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    case 'loan': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    case 'bond': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
    case 'equity': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    case 'matured': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'investment': return <TrendingUp className="h-6 w-6 text-blue-600" />
    case 'deposit': return <Landmark className="h-6 w-6 text-green-600" />
    case 'loan': return <TrendingDown className="h-6 w-6 text-red-600" />
    case 'bond': return <FileText className="h-6 w-6 text-purple-600" />
    case 'equity': return <BarChart3 className="h-6 w-6 text-orange-600" />
    default: return <Coins className="h-6 w-6 text-gray-600" />
  }
}

export default function ViewTreasuryItem() {
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string
  const [item, setItem] = useState<TreasuryItem | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTreasuryItem = async () => {
      try {
        // Mock data - in real app, fetch from API: `/api/treasury/${id}`
        const mockTreasuryItems: TreasuryItem[] = [
          {
            id: '1',
            title: 'Fixed Deposit - HDFC Bank',
            type: 'deposit',
            amount: '₹50,00,000',
            maturityDate: '2024-06-15',
            interestRate: '7.5%',
            status: 'active',
            description: '12-month fixed deposit with HDFC Bank',
            institution: 'HDFC Bank',
            lastUpdated: '2024-01-15',
            nextReview: '2024-02-15',
            return: '₹3,75,000'
          },
          {
            id: '2',
            title: 'Government Securities',
            type: 'bond',
            amount: '₹1,00,00,000',
            maturityDate: '2025-03-20',
            interestRate: '6.8%',
            status: 'active',
            description: 'Government of India bonds',
            institution: 'RBI',
            lastUpdated: '2024-01-10',
            nextReview: '2024-03-10',
            return: '₹6,80,000'
          },
          {
            id: '3',
            title: 'Mutual Fund Investment',
            type: 'investment',
            amount: '₹25,00,000',
            maturityDate: '2024-12-31',
            interestRate: '12.5%',
            status: 'active',
            description: 'Equity mutual fund investment',
            institution: 'SBI Mutual Fund',
            lastUpdated: '2024-01-12',
            nextReview: '2024-02-12',
            return: '₹3,12,500'
          },
          {
            id: '4',
            title: 'Corporate Bonds',
            type: 'bond',
            amount: '₹75,00,000',
            maturityDate: '2024-09-30',
            interestRate: '8.2%',
            status: 'active',
            description: 'AAA-rated corporate bonds',
            institution: 'Reliance Industries',
            lastUpdated: '2024-01-08',
            nextReview: '2024-02-08',
            return: '₹6,15,000'
          },
          {
            id: '5',
            title: 'Term Loan',
            type: 'loan',
            amount: '₹2,00,00,000',
            maturityDate: '2026-12-31',
            interestRate: '9.5%',
            status: 'active',
            description: 'Business expansion loan',
            institution: 'ICICI Bank',
            lastUpdated: '2024-01-05',
            nextReview: '2024-02-05',
            return: '-₹19,00,000'
          }
        ]
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        const foundItem = mockTreasuryItems.find(i => i.id === id)
        setItem(foundItem || null)
      } catch (error) {
        console.error('Error fetching treasury item:', error)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchTreasuryItem()
    }
  }, [id])

  const handleBack = () => {
    router.push('/financial/treasury')
  }

  const handleEdit = () => {
    router.push(`/financial/treasury/edit/${id}`)
  }

  const handlePrint = () => {
    // Create print window
    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      alert('Please allow popups to print this document')
      return
    }

    if (!item) return

    // Create print-friendly HTML
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Treasury Item - ${item.title}</title>
          <style>
            @media print {
              @page {
                size: A4;
                margin: 15mm;
              }
              body { 
                margin: 0; 
                padding: 0; 
                font-family: Arial, sans-serif;
                color: #000;
                background: #fff;
              }
              .no-print { 
                display: none !important; 
              }
              .page-break {
                page-break-after: always;
              }
            }
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
              color: #000;
              background: #fff;
            }
            .header {
              text-align: center;
              border-bottom: 3px solid #000;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
              font-weight: bold;
              color: #000;
            }
            .header p {
              margin: 5px 0;
              color: #666;
              font-size: 14px;
            }
            .info-section {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 30px;
              margin-bottom: 30px;
            }
            .info-box {
              border: 1px solid #ddd;
              padding: 15px;
              border-radius: 4px;
            }
            .info-box h3 {
              margin: 0 0 15px 0;
              font-size: 16px;
              font-weight: bold;
              border-bottom: 2px solid #000;
              padding-bottom: 8px;
              text-transform: uppercase;
              color: #000;
            }
            .info-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .info-row:last-child {
              border-bottom: none;
            }
            .info-label {
              font-weight: 600;
              color: #333;
            }
            .info-value {
              color: #000;
              font-weight: 500;
            }
            .badge {
              display: inline-block;
              padding: 4px 12px;
              border-radius: 12px;
              font-size: 12px;
              font-weight: 600;
              margin: 2px;
            }
            .badge-investment { background: #dbeafe; color: #1e40af; }
            .badge-deposit { background: #d1fae5; color: #065f46; }
            .badge-loan { background: #fee2e2; color: #991b1b; }
            .badge-bond { background: #e9d5ff; color: #6b21a8; }
            .badge-equity { background: #fed7aa; color: #9a3412; }
            .badge-active { background: #d1fae5; color: #065f46; }
            .badge-matured { background: #f3f4f6; color: #374151; }
            .badge-pending { background: #fef3c7; color: #92400e; }
            .badge-cancelled { background: #fee2e2; color: #991b1b; }
            .description-box {
              border: 1px solid #ddd;
              padding: 15px;
              margin-top: 20px;
              border-radius: 4px;
              background: #f9fafb;
            }
            .description-box h3 {
              margin: 0 0 10px 0;
              font-size: 14px;
              font-weight: bold;
              text-transform: uppercase;
              color: #000;
            }
            .description-box p {
              margin: 0;
              color: #333;
              line-height: 1.6;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-top: 1px solid #ddd;
              padding-top: 15px;
            }
            .summary-table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            .summary-table th,
            .summary-table td {
              border: 1px solid #ddd;
              padding: 12px;
              text-align: left;
            }
            .summary-table th {
              background-color: #f3f4f6;
              font-weight: bold;
              color: #000;
            }
            .text-green { color: #059669; font-weight: bold; }
            .text-red { color: #dc2626; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>💰 TREASURY ITEM DETAILS</h1>
            <p>Generated on ${new Date().toLocaleDateString('en-GB')} at ${new Date().toLocaleTimeString('en-GB')}</p>
          </div>

          <div class="info-section">
            <div class="info-box">
              <h3>Basic Information</h3>
              <div class="info-row">
                <span class="info-label">Item ID:</span>
                <span class="info-value">${item.id}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Title:</span>
                <span class="info-value">${item.title}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Type:</span>
                <span class="info-value">
                  <span class="badge badge-${item.type}">${item.type.toUpperCase()}</span>
                </span>
              </div>
              <div class="info-row">
                <span class="info-label">Status:</span>
                <span class="info-value">
                  <span class="badge badge-${item.status}">${item.status.toUpperCase()}</span>
                </span>
              </div>
              <div class="info-row">
                <span class="info-label">Institution:</span>
                <span class="info-value">${item.institution}</span>
              </div>
            </div>

            <div class="info-box">
              <h3>Financial Details</h3>
              <div class="info-row">
                <span class="info-label">Amount:</span>
                <span class="info-value" style="font-weight: bold; font-size: 16px;">${item.amount}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Interest Rate:</span>
                <span class="info-value" style="font-weight: bold;">${item.interestRate}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Expected Return:</span>
                <span class="info-value ${item.return.startsWith('-') ? 'text-red' : 'text-green'}" style="font-weight: bold; font-size: 16px;">
                  ${item.return}
                </span>
              </div>
              <div class="info-row">
                <span class="info-label">Maturity Date:</span>
                <span class="info-value">${item.maturityDate}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Next Review:</span>
                <span class="info-value">${item.nextReview}</span>
              </div>
            </div>
          </div>

          <div class="description-box">
            <h3>Description</h3>
            <p>${item.description}</p>
          </div>

          <table class="summary-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Treasury Item ID</strong></td>
                <td>${item.id}</td>
              </tr>
              <tr>
                <td><strong>Title</strong></td>
                <td>${item.title}</td>
              </tr>
              <tr>
                <td><strong>Type</strong></td>
                <td>${item.type.charAt(0).toUpperCase() + item.type.slice(1)}</td>
              </tr>
              <tr>
                <td><strong>Status</strong></td>
                <td>${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</td>
              </tr>
              <tr>
                <td><strong>Amount</strong></td>
                <td><strong>${item.amount}</strong></td>
              </tr>
              <tr>
                <td><strong>Interest Rate</strong></td>
                <td><strong>${item.interestRate}</strong></td>
              </tr>
              <tr>
                <td><strong>Expected Return</strong></td>
                <td class="${item.return.startsWith('-') ? 'text-red' : 'text-green'}"><strong>${item.return}</strong></td>
              </tr>
              <tr>
                <td><strong>Maturity Date</strong></td>
                <td>${item.maturityDate}</td>
              </tr>
              <tr>
                <td><strong>Institution</strong></td>
                <td>${item.institution}</td>
              </tr>
              <tr>
                <td><strong>Next Review Date</strong></td>
                <td>${item.nextReview}</td>
              </tr>
              <tr>
                <td><strong>Last Updated</strong></td>
                <td>${item.lastUpdated}</td>
              </tr>
            </tbody>
          </table>

          <div class="description-box">
            <h3>Additional Notes</h3>
            <p>This is a computer-generated document. For any discrepancies, please contact the finance department.</p>
          </div>

          <div class="footer">
            <p><strong>Treasury Management System</strong></p>
            <p>This document contains confidential financial information.</p>
            <p>Printed on: ${new Date().toLocaleString('en-GB')}</p>
          </div>

          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </body>
      </html>
    `

    printWindow.document.write(printContent)
    printWindow.document.close()
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[#2563EB]" />
            <p className="text-[#6B7280]">Loading treasury item...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!item) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[#111827] mb-4">Treasury Item Not Found</h1>
            <p className="text-[#6B7280] mb-6">The treasury item you&apos;re looking for doesn&apos;t exist.</p>
            <Button onClick={handleBack} className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Treasury
            </Button>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <>
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white !important;
          }
          .print-content {
            background: white !important;
            color: black !important;
          }
        }
      `}</style>
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB]">
           {/* Header Bar */}
           <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6 no-print">
             <div className="flex items-center space-x-4">
               <Button 
                 variant="outline"
                 onClick={handleBack}
                 className="h-10 px-4 border border-[#E5E7EB] rounded-lg hover:bg-[#F9FAFB]"
               >
                 <ArrowLeft className="h-4 w-4 mr-2" />
                 Back to Treasury
               </Button>
               <div>
                 <h1 className="text-xl font-semibold text-[#111827]">Treasury Item Details</h1>
                 <p className="text-sm text-[#6B7280]">View detailed information about this treasury item</p>
               </div>
             </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline"
                onClick={handlePrint}
                className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button 
                onClick={handleEdit}
                className="h-10 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>

          <div className="p-6 max-w-6xl mx-auto print-content">
            {/* Main Card */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#F9FAFB] rounded-lg">
                      {getTypeIcon(item.type)}
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-[#111827]">{item.title}</CardTitle>
                      <p className="text-sm text-[#6B7280] mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getTypeColor(item.type)}>{item.type}</Badge>
                    <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] block mb-1">Amount</label>
                      <p className="text-2xl font-bold text-[#111827]">{item.amount}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] block mb-1">Interest Rate</label>
                      <p className="text-xl font-semibold text-[#111827]">{item.interestRate}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] block mb-1">Return</label>
                      <p className={`text-xl font-semibold ${item.return.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                        {item.return}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] flex items-center gap-2 mb-1">
                        <Calendar className="h-4 w-4" />
                        Maturity Date
                      </label>
                      <p className="text-xl font-semibold text-[#111827]">{item.maturityDate}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] flex items-center gap-2 mb-1">
                        <Building className="h-4 w-4" />
                        Institution
                      </label>
                      <p className="text-xl font-semibold text-[#111827]">{item.institution}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] block mb-1">Next Review</label>
                      <p className="text-xl font-semibold text-[#111827]">{item.nextReview}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-[#6B7280] block mb-2">Description</label>
                      <p className="text-[#111827]">{item.description}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB] no-print">
                      <div>
                        <label className="text-sm font-medium text-[#6B7280] block mb-1">Last Updated</label>
                        <p className="text-[#111827]">{item.lastUpdated}</p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => alert('Download feature coming soon')}
                        className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download Details
                      </Button>
                    </div>
                    <div className="print-only hidden">
                      <div>
                        <label className="text-sm font-medium text-[#6B7280] block mb-1">Last Updated</label>
                        <p className="text-[#111827]">{item.lastUpdated}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Financial Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B7280]">Principal Amount</span>
                    <span className="text-sm font-semibold text-[#111827]">{item.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B7280]">Expected Return</span>
                    <span className={`text-sm font-semibold ${item.return.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                      {item.return}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B7280]">Interest Rate</span>
                    <span className="text-sm font-semibold text-[#111827]">{item.interestRate}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B7280]">Maturity Date</span>
                    <span className="text-sm font-semibold text-[#111827]">{item.maturityDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B7280]">Next Review</span>
                    <span className="text-sm font-semibold text-[#111827]">{item.nextReview}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#6B7280]">Last Updated</span>
                    <span className="text-sm font-semibold text-[#111827]">{item.lastUpdated}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  )
}
