'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { X, Eye, QrCode, Download, FileText, Mail } from 'lucide-react'

interface Invoice {
  id: string
  invoiceNumber: string
  date: string
  amount: number
  irnStatus: 'generated' | 'pending' | 'failed'
  irn?: string
  error?: string
}

export default function GSTCompliancePage() {
  const router = useRouter()
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'generated' | 'failed'>('all')
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [showGenerateModal, setShowGenerateModal] = useState(false)
  const [showIRNModal, setShowIRNModal] = useState(false)

  // Mock data - in real app, fetch from API
  const invoices: Invoice[] = [
    {
      id: '1',
      invoiceNumber: 'INV-0012',
      date: '15/01/24',
      amount: 9590,
      irnStatus: 'generated',
      irn: '1234567890123456789012345678901234567890',
    },
    {
      id: '2',
      invoiceNumber: 'INV-0011',
      date: '15/01/24',
      amount: 5230,
      irnStatus: 'pending',
    },
    {
      id: '3',
      invoiceNumber: 'INV-0010',
      date: '14/01/24',
      amount: 4500,
      irnStatus: 'failed',
      error: 'Invalid GSTIN',
    },
  ]

  const filteredInvoices = activeFilter === 'all' 
    ? invoices 
    : invoices.filter(inv => inv.irnStatus === activeFilter)

  const handleGenerateIRN = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setShowGenerateModal(true)
  }

  const handleGenerate = () => {
    // Mock IRN generation
    const mockIRN = '1234567890123456789012345678901234567890'
    setShowGenerateModal(false)
    setShowIRNModal(true)
    // In real app, update invoice with IRN
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'generated':
        return <Badge className="bg-green-500 text-white">✓ Generated</Badge>
      case 'pending':
        return <Badge className="bg-yellow-500 text-white">⏳ Pending</Badge>
      case 'failed':
        return <Badge className="bg-red-500 text-white">❌ Failed</Badge>
      default:
        return null
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <X className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">GST Compliance</h1>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Filters */}
          <div className="flex items-center space-x-2">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('all')}
              size="sm"
            >
              All
            </Button>
            <Button
              variant={activeFilter === 'pending' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('pending')}
              size="sm"
            >
              Pending
            </Button>
            <Button
              variant={activeFilter === 'generated' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('generated')}
              size="sm"
            >
              Generated
            </Button>
            <Button
              variant={activeFilter === 'failed' ? 'default' : 'outline'}
              onClick={() => setActiveFilter('failed')}
              size="sm"
            >
              Failed
            </Button>
          </div>

          {/* Invoice List */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-[#111827]">Invoice</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-[#111827]">Date</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-[#111827]">Amount</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-[#111827]">IRN Status</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-[#111827]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-[#E5E7EB]">
                        <td className="py-3 px-4 text-sm font-medium text-[#111827]">{invoice.invoiceNumber}</td>
                        <td className="py-3 px-4 text-sm text-[#111827]">{invoice.date}</td>
                        <td className="py-3 px-4 text-sm text-right text-[#111827]">₹{invoice.amount.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          {getStatusBadge(invoice.irnStatus)}
                          {invoice.irn && (
                            <p className="text-xs text-[#6B7280] mt-1">IRN: {invoice.irn.substring(0, 20)}...</p>
                          )}
                          {invoice.error && (
                            <p className="text-xs text-red-500 mt-1">Error: {invoice.error}</p>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {invoice.irnStatus === 'generated' && (
                              <>
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <QrCode className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                            {invoice.irnStatus === 'pending' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleGenerateIRN(invoice)}
                              >
                                Generate
                              </Button>
                            )}
                            {invoice.irnStatus === 'failed' && (
                              <>
                                <Button variant="outline" size="sm">
                                  Retry
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generate E-Invoice Modal */}
        {showGenerateModal && selectedInvoice && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader className="border-b border-[#E5E7EB] flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-[#111827]">
                  Generate E-Invoice for {selectedInvoice.invoiceNumber}
                </CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setShowGenerateModal(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <h3 className="text-sm font-semibold text-[#111827] mb-3">Invoice Details</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-[#6B7280]">Invoice #:</p>
                      <p className="font-medium">{selectedInvoice.invoiceNumber}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Date:</p>
                      <p className="font-medium">{selectedInvoice.date}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Amount:</p>
                      <p className="font-medium">₹{selectedInvoice.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Customer:</p>
                      <p className="font-medium">Priya Sharma</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">GSTIN:</p>
                      <p className="font-medium">27ABCDE1234F1Z5</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <h3 className="text-sm font-semibold text-[#111827] mb-3">Items Breakdown</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#111827]">1. Ray-Ban RB3025</span>
                      <span className="font-medium">₹4,707</span>
                    </div>
                    <div className="pl-4 text-xs text-[#6B7280]">
                      HSN: 9004 | Qty: 1 | Rate: ₹4,707 | Tax: ₹847
                    </div>
                    <div className="pl-4 text-xs text-[#6B7280]">
                      CGST (9%): ₹423 | SGST (9%): ₹423
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <h3 className="text-sm font-semibold text-[#111827] mb-3">Tax Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">Taxable Amount:</span>
                      <span className="font-medium">₹4,707</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">CGST (9%):</span>
                      <span className="font-medium">₹423</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280]">SGST (9%):</span>
                      <span className="font-medium">₹423</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E5E7EB]">
                      <span className="font-semibold text-[#111827]">Total Tax:</span>
                      <span className="font-semibold">₹846</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E5E7EB]">
                      <span className="font-bold text-[#111827]">Grand Total:</span>
                      <span className="font-bold text-[#2563EB]">₹5,553</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setShowGenerateModal(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleGenerate} className="flex-1 bg-[#2563EB] text-white">
                    Generate IRN
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* IRN Details Modal */}
        {showIRNModal && selectedInvoice && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="bg-white w-full max-w-lg">
              <CardHeader className="border-b border-[#E5E7EB] flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-[#111827]">
                  E-Invoice Generated Successfully
                </CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setShowIRNModal(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent className="p-6 space-y-6 text-center">
                <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="text-lg font-semibold text-green-800 mb-4">E-Invoice Generated</h3>
                  <div className="space-y-2 text-sm text-left bg-white p-4 rounded">
                    <div>
                      <p className="text-[#6B7280]">IRN:</p>
                      <p className="font-mono text-xs break-all">{selectedInvoice.irn || '1234567890123456789012345678901234567890'}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">ACK No:</p>
                      <p className="font-medium">12345678901234</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">ACK Date:</p>
                      <p className="font-medium">15/01/2024 15:30:45</p>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-white rounded border-2 border-dashed">
                    <p className="text-xs text-[#6B7280] mb-2">[QR CODE]</p>
                    <p className="text-xs text-[#6B7280]">Scan to Verify</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download JSON
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    Print with QR
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}









