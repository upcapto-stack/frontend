'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Printer, Mail, MessageCircle, Download, X, CheckCircle2 } from 'lucide-react'

export default function InvoicePage() {
  const router = useRouter()
  const params = useParams()
  const [invoiceData, setInvoiceData] = useState<{
    invoiceId?: string;
    customer?: { name?: string; email?: string; phone?: string };
    cart?: Array<{ id?: string; name?: string; price?: number; qty?: number; discount?: number }>;
    payments?: Array<{ method?: string; amount?: number }>;
    subtotal?: number;
    discount?: number;
    tax?: number;
    grandTotal?: number;
    timestamp?: string;
  } | null>(null)

  useEffect(() => {
    // Load invoice data from sessionStorage
    const storedInvoice = sessionStorage.getItem('posInvoice')
    if (storedInvoice) {
      setInvoiceData(JSON.parse(storedInvoice))
    } else {
      // If no invoice in session, redirect to dashboard
      router.push('/pos/dashboard')
    }
  }, [router])

  if (!invoiceData) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-screen">
          <p>Loading...</p>
        </div>
      </Layout>
    )
  }

  const {
    invoiceId,
    customer,
    cart: cartRaw,
    payments: paymentsRaw,
    subtotal: subtotalRaw,
    discount: discountRaw,
    tax: taxRaw,
    grandTotal: grandTotalRaw,
    timestamp: timestampRaw,
  } = invoiceData

  const cart = cartRaw ?? []
  const payments = paymentsRaw ?? []
  const subtotal = subtotalRaw ?? 0
  const discount = discountRaw ?? 0
  const tax = taxRaw ?? 0
  const grandTotal = grandTotalRaw ?? 0
  const timestamp = timestampRaw ?? new Date().toISOString()

  const invoiceDate = new Date(timestamp)
  const invoiceTime = invoiceDate.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const invoiceDateStr = invoiceDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

  // Calculate CGST and SGST (9% each)
  const cgst = (tax ?? 0) / 2
  const sgst = (tax ?? 0) / 2

  // Generate mock IRN and Ack No
  const irn = '1234567890ABCDEF'
  const ackNo = '12345678901234'

  const handlePrint = () => {
    window.print()
  }

  const handleEmail = () => {
    if (customer?.email) {
      alert(`Invoice will be sent to ${customer.email}`)
      // Implement email sending logic
    } else {
      alert('Customer email not available')
    }
  }

  const handleWhatsApp = () => {
    if (customer?.phone) {
      const message = `Your invoice ${invoiceId} for ₹${(grandTotal ?? 0).toFixed(0)} is ready.`
      const whatsappUrl = `https://wa.me/${customer.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
    } else {
      alert('Customer phone not available')
    }
  }

  const handleSavePDF = () => {
    alert('Saving PDF...')
    // Implement PDF generation logic
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-2xl mx-auto">
          {/* Action Buttons */}
          <div className="flex gap-2 mb-4 justify-end">
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={handleEmail}>
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
            <Button variant="outline" onClick={handleWhatsApp}>
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp
            </Button>
            <Button variant="outline" onClick={handleSavePDF}>
              <Download className="h-4 w-4 mr-2" />
              Save PDF
            </Button>
            <Button variant="outline" onClick={() => router.push('/pos/dashboard')}>
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
          </div>

          {/* Invoice */}
          <Card className="bg-white dark:bg-gray-800 print:shadow-none print:border-0">
            <CardContent className="p-6 print:p-4">
              {/* Header with Logo */}
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">🏪</div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Store Name
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  123, Main Street
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  City, State - 123456
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  GSTIN: 27ABCDE1234F1Z5
                </p>
              </div>

              <div className="border-t-2 border-b-2 border-gray-300 py-2 my-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold">Invoice #: {invoiceId}</span>
                  <span>
                    Date: {invoiceDateStr} | Time: {invoiceTime}
                  </span>
                </div>
              </div>

              {/* Customer Info */}
              <div className="mb-4">
                <p className="font-semibold text-gray-900 dark:text-white">
                  Customer: {customer?.name || 'Walk-in Customer'}
                </p>
                {customer?.phone && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Phone: {customer.phone}
                  </p>
                )}
                {customer?.email && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Email: {customer.email}
                  </p>
                )}
              </div>

              <div className="border-t border-b border-gray-300 py-2 mb-4"></div>

              {/* Items */}
              <div className="mb-4">
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">ITEMS</h3>
                <div className="space-y-3">
                  {cart.map((item: { id?: string; name?: string; price?: number; qty?: number; discount?: number }, index: number) => {
                    const price = item.price ?? 0
                    const qty = item.qty ?? 0
                    const disc = item.discount ?? 0
                    const itemTotal = price * qty - disc
                    return (
                      <div key={item.id} className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium">
                            {index + 1}. {item.name}
                          </span>
                        </div>
                        <div className="pl-4 space-y-1 text-xs text-gray-600 dark:text-gray-400">
                          <div className="flex justify-between">
                            <span>Qty: {qty} × ₹{price.toLocaleString()}</span>
                            <span>₹{(price * qty).toLocaleString()}</span>
                          </div>
                          {disc > 0 && (
                            <div className="flex justify-between text-red-600">
                              <span>Disc: -₹{disc.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="flex justify-between font-semibold text-gray-900 dark:text-white">
                            <span>Net:</span>
                            <span>₹{itemTotal.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="border-t border-b border-gray-300 py-2 mb-4"></div>

              {/* Summary */}
              <div className="space-y-1 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
                  <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-red-600">
                    <span>Discount:</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">CGST (9%):</span>
                  <span className="font-medium">₹{cgst.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">SGST (9%):</span>
                  <span className="font-medium">₹{sgst.toFixed(0)}</span>
                </div>
                <div className="border-t border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                    <span>Grand Total:</span>
                    <span>₹{grandTotal.toFixed(0)}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-b border-gray-300 py-2 mb-4"></div>

              {/* Payment Details */}
              <div className="mb-4">
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
                  PAYMENT DETAILS
                </h3>
                {payments.map((payment: { method?: string; amount?: number }, index: number) => (
                  <div key={index} className="text-sm">
                    <div className="flex justify-between">
                      <span className="capitalize">{payment.method}:</span>
                      <span>₹{(payment.amount ?? 0).toFixed(0)}</span>
                    </div>
                  </div>
                ))}
                {payments.length > 0 && payments[0]?.method === 'cash' && (
                  <div className="text-sm mt-1">
                    <div className="flex justify-between">
                      <span>Cash: ₹{(payments[0]?.amount ?? 0).toFixed(0)}</span>
                    </div>
                    {(payments[0]?.amount ?? 0) > grandTotal && (
                      <div className="flex justify-between">
                        <span>Change: ₹{((payments[0]?.amount ?? 0) - grandTotal).toFixed(0)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="border-t border-b border-gray-300 py-2 mb-4"></div>

              {/* GST QR Code Placeholder */}
              <div className="text-center mb-4">
                <div className="w-32 h-32 bg-gray-100 dark:bg-gray-700 rounded mx-auto mb-2 flex items-center justify-center">
                  <span className="text-4xl">📱</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  [QR CODE FOR GST VERIFICATION]
                </p>
              </div>

              {/* IRN and Ack No */}
              <div className="text-xs text-center mb-4 space-y-1">
                <p className="text-gray-600 dark:text-gray-400">IRN: {irn}</p>
                <p className="text-gray-600 dark:text-gray-400">Ack No: {ackNo}</p>
              </div>

              <div className="border-t border-b border-gray-300 py-2 mb-4"></div>

              {/* Footer */}
              <div className="text-center space-y-2">
                <p className="font-semibold text-gray-900 dark:text-white">
                  Thank You for Your Purchase!
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Visit Again!
                </p>
                <div className="text-xs text-gray-500 dark:text-gray-500 mt-4">
                  <p className="font-semibold mb-1">Terms & Conditions:</p>
                  <p>• 7 Days Return/Exchange</p>
                  <p>• Valid Warranty</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Success Message */}
          <Card className="mt-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-700 dark:text-green-400">
                  Payment Successful! Invoice Generated.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}









