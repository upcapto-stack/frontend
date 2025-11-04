'use client'

import { useRouter, useParams } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Edit,
  Trash2,
  Download,
  Mail,
  Printer,
  FileText,
  User,
  Phone,
  Mail as MailIcon,
  Calendar,
  DollarSign,
  Package
} from 'lucide-react'

// Mock quote data - in real app, fetch from API based on ID
const mockQuotes: Record<string, any> = {
  '1': {
    id: '1',
    quoteNumber: 'QUO-001',
    customerName: 'Raj Kumar',
    customerEmail: 'raj@example.com',
    customerPhone: '+91 98765 43210',
    description: 'Bulk order for optical frames',
    status: 'sent',
    totalAmount: 45000,
    createdAt: '2024-01-15',
    validUntil: '2024-02-15',
    items: [
      { id: '1', name: 'Ray-Ban RB3025', quantity: 5, price: 5230, total: 26150 },
      { id: '2', name: 'Oakley OO9208', quantity: 3, price: 3420, total: 10260 },
      { id: '3', name: 'Prescription Lens', quantity: 8, price: 2800, total: 8600 },
    ],
    subtotal: 45000,
    discount: 0,
    tax: 8100,
    grandTotal: 53100,
    notes: 'Bulk order discount applied. Delivery expected within 2 weeks.'
  },
  '2': {
    id: '2',
    quoteNumber: 'QUO-002',
    customerName: 'Priya Sharma',
    customerEmail: 'priya@example.com',
    customerPhone: '+91 87654 32109',
    description: 'Premium lens package',
    status: 'accepted',
    totalAmount: 125000,
    createdAt: '2024-01-14',
    validUntil: '2024-02-20',
    items: [
      { id: '1', name: 'Premium Sunglasses', quantity: 10, price: 4500, total: 45000 },
      { id: '2', name: 'High-Index Lenses', quantity: 10, price: 8000, total: 80000 },
    ],
    subtotal: 125000,
    discount: 0,
    tax: 22500,
    grandTotal: 147500,
    notes: 'Premium customer pricing with extended warranty.'
  },
  '3': {
    id: '3',
    quoteNumber: 'QUO-003',
    customerName: 'Amit Patel',
    customerEmail: 'amit@example.com',
    customerPhone: '+91 76543 21098',
    description: 'Standard optical equipment',
    status: 'draft',
    totalAmount: 28000,
    createdAt: '2024-01-13',
    validUntil: '2024-02-18',
    items: [
      { id: '1', name: 'Standard Frames', quantity: 4, price: 3500, total: 14000 },
      { id: '2', name: 'Basic Lenses', quantity: 4, price: 3500, total: 14000 },
    ],
    subtotal: 28000,
    discount: 0,
    tax: 5040,
    grandTotal: 33040,
    notes: 'Standard pricing with 30-day return policy.'
  },
  '4': {
    id: '4',
    quoteNumber: 'QUO-004',
    customerName: 'Sneha Reddy',
    customerEmail: 'sneha@example.com',
    customerPhone: '+91 65432 10987',
    description: 'Custom prescription frames',
    status: 'rejected',
    totalAmount: 75000,
    createdAt: '2024-01-10',
    validUntil: '2024-02-10',
    items: [
      { id: '1', name: 'Custom Frames', quantity: 2, price: 15000, total: 30000 },
      { id: '2', name: 'Premium Lenses', quantity: 2, price: 22500, total: 45000 },
    ],
    subtotal: 75000,
    discount: 0,
    tax: 13500,
    grandTotal: 88500,
    notes: 'Custom prescription frames with premium lenses.'
  }
}

export default function QuoteDetailPage() {
  const router = useRouter()
  const params = useParams()
  const quoteId = params?.id as string

  const quote = mockQuotes[quoteId]

  if (!quote) {
    return (
      <Layout>
        <div className="space-y-6">
          <Button 
            variant="outline" 
            onClick={() => router.back()}
            className="border-orange-500 text-orange-500"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-300">Quote not found</p>
            </CardContent>
          </Card>
        </div>
      </Layout>
    )
  }

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200' },
      sent: { label: 'Sent', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
      accepted: { label: 'Accepted', className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
      expired: { label: 'Expired', className: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' }
    }
    const config = statusConfig[status] || statusConfig.draft
    return <Badge className={config.className}>{config.label}</Badge>
  }

  const handleEdit = () => {
    router.push(`/sales/quotes/${quoteId}/edit`)
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this quote? This action cannot be undone.')) {
      // In real app, call API to delete
      console.log('Deleting quote:', quoteId)
      router.push('/sales/quotes')
    }
  }

  const handlePrint = () => {
    const printContent = document.querySelector('.print-content') as HTMLElement
    if (printContent) {
      printContent.style.display = 'block'
    }
    setTimeout(() => {
      window.print()
      if (printContent) {
        printContent.style.display = 'none'
      }
    }, 100)
  }

  const handleDownload = () => {
    // Create PDF content
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const content = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Quote ${quote.quoteNumber}</title>
          <style>
            @media print {
              body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
              .no-print { display: none !important; }
            }
            body { font-family: Arial, sans-serif; padding: 20px; }
            .header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 20px; }
            .company-info { margin-bottom: 30px; }
            .quote-info { margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #f5f5f5; font-weight: bold; }
            .total-section { margin-top: 20px; text-align: right; }
            .total-row { padding: 10px 0; }
            .grand-total { font-size: 1.5em; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>QUOTE</h1>
            <div class="quote-info">
              <p><strong>Quote Number:</strong> ${quote.quoteNumber}</p>
              <p><strong>Date:</strong> ${quote.createdAt}</p>
              <p><strong>Valid Until:</strong> ${quote.validUntil}</p>
            </div>
          </div>
          
          <div class="company-info">
            <h3>To:</h3>
            <p><strong>${quote.customerName}</strong></p>
            <p>${quote.customerEmail}</p>
            <p>${quote.customerPhone}</p>
          </div>
          
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${quote.items.map((item: any) => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td>₹${item.price.toLocaleString()}</td>
                  <td>₹${item.total.toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          
          <div class="total-section">
            <div class="total-row">
              <strong>Subtotal:</strong> ₹${quote.subtotal.toLocaleString()}
            </div>
            <div class="total-row">
              <strong>Discount:</strong> -₹${quote.discount.toLocaleString()}
            </div>
            <div class="total-row">
              <strong>Tax (GST):</strong> ₹${quote.tax.toLocaleString()}
            </div>
            <div class="total-row grand-total">
              <strong>Grand Total:</strong> ₹${quote.grandTotal.toLocaleString()}
            </div>
          </div>
          
          ${quote.notes ? `<div style="margin-top: 30px;"><strong>Notes:</strong><p>${quote.notes}</p></div>` : ''}
        </body>
      </html>
    `
    
    printWindow.document.write(content)
    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }

  const handleSendEmail = () => {
    if (quote.customerEmail) {
      const subject = encodeURIComponent(`Quote ${quote.quoteNumber} - ${quote.customerName}`)
      const body = encodeURIComponent(`Dear ${quote.customerName},\n\nPlease find attached the quote ${quote.quoteNumber}.\n\nTotal Amount: ₹${quote.grandTotal.toLocaleString()}\nValid Until: ${quote.validUntil}\n\nThank you for your business!`)
      window.location.href = `mailto:${quote.customerEmail}?subject=${subject}&body=${body}`
    } else {
      alert('Customer email not available')
    }
  }

  return (
    <>
      <style jsx global>{`
        @media print {
          @page {
            margin: 20mm;
          }
          body * {
            visibility: hidden;
          }
          .print-content,
          .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0;
            margin: 0;
            background: white;
            color: black;
            font-size: 12pt;
            line-height: 1.5;
          }
          .no-print,
          .no-print * {
            display: none !important;
            visibility: hidden !important;
          }
          .print-header {
            border-bottom: 2px solid #000;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .print-section {
            margin-bottom: 30px;
          }
          .print-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
          }
          .print-table th,
          .print-table td {
            border: 1px solid #000;
            padding: 10px;
            text-align: left;
          }
          .print-table th {
            background-color: #f5f5f5;
            font-weight: bold;
          }
          .print-total {
            margin-top: 20px;
            text-align: right;
          }
        }
        .print-content {
          display: none;
        }
      `}</style>
      
      <Layout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between no-print">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => router.back()}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900 dark:border-orange-400 dark:text-orange-400"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-3xl font-bold text-black dark:text-white">{quote.quoteNumber}</h1>
                {getStatusBadge(quote.status)}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-1">Quote Details</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={handleSendEmail}
              className="border-gray-300 dark:border-gray-600"
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
            <Button
              variant="outline"
              onClick={handleDownload}
              className="border-gray-300 dark:border-gray-600"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button
              variant="outline"
              onClick={handlePrint}
              className="border-gray-300 dark:border-gray-600"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button
              variant="outline"
              onClick={handleEdit}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              onClick={handleDelete}
              className="border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        {/* Print Content */}
        <div className="print-content" style={{ display: 'none' }}>
          <div className="print-header">
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>QUOTE</h1>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p><strong>Quote Number:</strong> {quote.quoteNumber}</p>
                <p><strong>Date:</strong> {quote.createdAt}</p>
                <p><strong>Valid Until:</strong> {quote.validUntil}</p>
              </div>
              <div>
                <p><strong>Status:</strong> {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}</p>
              </div>
            </div>
          </div>

          <div className="print-section">
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>Bill To:</h3>
            <p><strong>{quote.customerName}</strong></p>
            <p>{quote.customerEmail}</p>
            <p>{quote.customerPhone}</p>
          </div>

          <table className="print-table">
            <thead>
              <tr>
                <th>Item Description</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {quote.items.map((item: any) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price.toLocaleString()}</td>
                  <td>₹{item.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="print-total">
            <p><strong>Subtotal:</strong> ₹{quote.subtotal.toLocaleString()}</p>
            <p><strong>Discount:</strong> -₹{quote.discount.toLocaleString()}</p>
            <p><strong>Tax (GST):</strong> ₹{quote.tax.toLocaleString()}</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '10px', borderTop: '2px solid #000', paddingTop: '10px' }}>
              <strong>Grand Total: ₹{quote.grandTotal.toLocaleString()}</strong>
            </p>
          </div>

          {quote.notes && (
            <div className="print-section" style={{ marginTop: '30px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>Notes:</h3>
              <p>{quote.notes}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <Card className="no-print">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Customer Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-black dark:text-white">{quote.customerName}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Customer Name</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-black dark:text-white">{quote.customerPhone}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Phone Number</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MailIcon className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-black dark:text-white">{quote.customerEmail}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Email Address</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quote Items */}
            <Card className="no-print">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Quote Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {quote.items.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Package className="w-5 h-5 text-orange-400" />
                        <div>
                          <p className="font-medium text-black dark:text-white">{item.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            Quantity: {item.quantity} × ₹{item.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <p className="font-semibold text-black dark:text-white">
                        ₹{item.total.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            {quote.notes && (
              <Card className="no-print">
                <CardHeader>
                  <CardTitle className="text-black dark:text-white">Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">{quote.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quote Summary */}
            <Card className="no-print">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Quote Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Quote Number:</span>
                    <span className="text-sm font-medium text-black dark:text-white">{quote.quoteNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Created Date:</span>
                    <span className="text-sm font-medium text-black dark:text-white">{quote.createdAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Valid Until:</span>
                    <span className="text-sm font-medium text-black dark:text-white">{quote.validUntil}</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Subtotal:</span>
                      <span className="text-sm font-medium text-black dark:text-white">₹{quote.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Discount:</span>
                      <span className="text-sm font-medium text-black dark:text-white">-₹{quote.discount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Tax (GST):</span>
                      <span className="text-sm font-medium text-black dark:text-white">₹{quote.tax.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-semibold text-black dark:text-white">Grand Total:</span>
                        <span className="text-2xl font-bold text-orange-500">₹{quote.grandTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="no-print">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  onClick={() => router.push(`/sales/orders/create?quoteId=${quoteId}`)}
                  className="w-full justify-start"
                >
                  Convert to Order
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push(`/sales/invoices/create?quoteId=${quoteId}`)}
                  className="w-full justify-start"
                >
                  Create Invoice
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
    </>
  )
}


