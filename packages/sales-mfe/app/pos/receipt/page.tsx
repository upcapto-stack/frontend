'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ArrowLeft,
  Printer,
  Mail,
  Download,
  CheckCircle,
  X,
  MessageCircle,
} from 'lucide-react'

export default function ReceiptPage() {
  const router = useRouter()
  const [invoiceData, setInvoiceData] = useState<{
    invoiceId?: string
    invoiceNumber?: string
    date?: string
    customer?: { id?: string; name?: string; email?: string; phone?: string }
    cart?: Array<{ id?: string; name?: string; price?: number; qty?: number; discount?: number }>
    subtotal?: number
    discount?: number
    tax?: number
    grandTotal?: number
    timestamp?: string
    paymentMethod?: string
    amountReceived?: number
    change?: number
  } | null>(null)
  const [isPrinting, setIsPrinting] = useState(false)

  useEffect(() => {
    // Get invoice data from sessionStorage
    const stored = sessionStorage.getItem('lastInvoice')
    if (stored) {
      setInvoiceData(JSON.parse(stored))
    } else {
      router.push('/pos/billing')
    }
  }, [router])

  const handlePrint = () => {
    setIsPrinting(true)
    setTimeout(() => {
      window.print()
      setIsPrinting(false)
    }, 500)
  }

  const handleEmail = () => {
    if (invoiceData?.customer?.email) {
      alert(`Receipt will be emailed to ${invoiceData.customer.email}`)
      // TODO: Implement email functionality
    } else {
      alert('Customer email not available')
    }
  }

  const handleDownload = () => {
    // TODO: Implement PDF download
    alert('Downloading receipt as PDF...')
  }

  const handleNewSale = () => {
    // Clear session data
    sessionStorage.removeItem('posOrder')
    sessionStorage.removeItem('lastInvoice')
    router.push('/pos/billing')
  }

  if (!invoiceData) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <p>Loading receipt...</p>
        </div>
      </Layout>
    )
  }

  const receiptDate = invoiceData.date ?? invoiceData.timestamp ?? new Date().toISOString()
  const cart = invoiceData.cart ?? []
  const subtotal = invoiceData.subtotal ?? 0
  const discount = invoiceData.discount ?? 0
  const tax = invoiceData.tax ?? 0
  const grandTotal = invoiceData.grandTotal ?? 0
  const paymentMethod = invoiceData.paymentMethod ?? 'card'
  const amountReceived = invoiceData.amountReceived ?? grandTotal
  const change = invoiceData.change ?? 0

  const paymentMethodIcons: Record<string, any> = {
    cash: '💵',
    card: '💳',
    upi: '📱',
    wallet: '🎁',
  }

  return (
    <Layout>
      {/* Header Bar */}
      <div className="bg-gray-800 dark:bg-gray-900 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNewSale}
              className="text-white hover:bg-gray-700"
            >
              <X className="h-4 w-4 mr-2" />
              Close
            </Button>
            <span className="text-lg font-semibold">✅ Payment Successful</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrint}
              className="text-white hover:bg-gray-700"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleEmail}
              className="text-white hover:bg-gray-700"
            >
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="text-white hover:bg-gray-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 flex justify-center">
        <div className="max-w-2xl w-full">
          {/* Success Message */}
          <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 mb-6">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-900 dark:text-green-100 mb-2">
                Payment Successful!
              </h2>
              <p className="text-green-700 dark:text-green-300">
                Invoice {invoiceData.invoiceNumber} has been generated
              </p>
            </CardContent>
          </Card>

          {/* Receipt Card - Width: 400px (Thermal Print Size) */}
          <Card className="border border-gray-300 dark:border-gray-700 max-w-[400px] mx-auto bg-white dark:bg-gray-800" style={{ fontFamily: 'monospace' }}>
            <CardContent className="p-4">
              {/* Store Header */}
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">🏪</div>
                <h1 className="text-xl font-bold mb-1">Store Name</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">123, Main Street</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">City, State - 123456</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  GSTIN: 27ABCDE1234F1Z5
                </p>
              </div>

              <div className="border-t border-b border-gray-300 dark:border-gray-700 py-2 my-3"></div>

              {/* Invoice Details */}
              <div className="mb-3">
                <p className="text-sm mb-1">
                  Invoice #: {invoiceData.invoiceNumber}
                </p>
                <p className="text-sm">
                  Date:{' '}
                  {new Date(receiptDate).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}{' '}
                  Time:{' '}
                  {new Date(receiptDate).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </p>
              </div>

              {/* Customer Info */}
              {invoiceData.customer && invoiceData.customer.id !== 'walkin' && (
                <div className="mb-3">
                  <p className="text-sm">Customer: {invoiceData.customer.name}</p>
                  {invoiceData.customer.phone && (
                    <p className="text-sm">Phone: {invoiceData.customer.phone}</p>
                  )}
                </div>
              )}

              <div className="border-t border-b border-gray-300 dark:border-gray-700 py-2 my-3"></div>

              {/* Items */}
              <div className="mb-3">
                <p className="text-sm font-semibold mb-2">ITEMS</p>
                <div className="space-y-2">
                  {cart.map(
                    (
                      item: {
                        id?: string
                        name?: string
                        price?: number
                        qty?: number
                        discount?: number
                      },
                      index: number
                    ) => {
                      const price = item.price ?? 0
                      const qty = item.qty ?? 0
                      const disc = item.discount ?? 0
                      return (
                    <div key={item.id} className="text-sm">
                      <p className="font-medium">
                        {index + 1}. {item.name}
                      </p>
                      <p className="text-xs pl-4">
                        Qty: {qty} × ₹{price.toLocaleString()} ₹{(price * qty).toLocaleString()}
                      </p>
                      {disc > 0 && (
                        <p className="text-xs pl-4 text-red-600">
                          Disc: -₹{disc.toLocaleString()}
                        </p>
                      )}
                      <p className="text-xs pl-4 font-semibold">
                        Net: ₹{(price * qty - disc).toLocaleString()}
                      </p>
                    </div>
                  )
                })}
                </div>
              </div>

              <div className="border-t border-b border-gray-300 dark:border-gray-700 py-2 my-3"></div>

              {/* Totals */}
              <div className="space-y-1 text-sm mb-3">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-red-600">
                    <span>Discount:</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>CGST (9%):</span>
                  <span>₹{(tax / 2).toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST (9%):</span>
                  <span>₹{(tax / 2).toFixed(0)}</span>
                </div>
                <div className="border-t border-gray-300 dark:border-gray-700 pt-2 mt-2">
                  <div className="flex justify-between font-bold">
                    <span>Grand Total:</span>
                    <span>₹{grandTotal.toFixed(0)}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-b border-gray-300 dark:border-gray-700 py-2 my-3"></div>

              {/* Payment Info */}
              <div className="mb-3">
                <p className="text-sm font-semibold mb-2">PAYMENT DETAILS</p>
                <p className="text-sm">
                  {paymentMethodIcons[paymentMethod] ?? '💳'} {paymentMethod.toUpperCase()}: ₹
                  {amountReceived.toLocaleString()}
                </p>
                {change > 0 && <p className="text-sm">Change: ₹{change.toFixed(0)}</p>}
              </div>

              <div className="border-t border-b border-gray-300 dark:border-gray-700 py-2 my-3"></div>

              {/* QR Code for GST Verification */}
              <div className="text-center mb-3">
                <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded mx-auto mb-2 flex items-center justify-center">
                  <span className="text-3xl">📱</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                  [QR CODE FOR GST VERIFICATION]
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">IRN: 1234567890ABCDEF</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Ack No: 12345678901234</p>
              </div>

              <div className="border-t border-b border-gray-300 dark:border-gray-700 py-2 my-3"></div>

              {/* Footer */}
              <div className="text-center space-y-1">
                <p className="text-sm font-semibold">Thank You for Your Purchase!</p>
                <p className="text-sm">Visit Again!</p>
                <div className="text-xs text-left mt-2">
                  <p className="font-semibold mb-1">Terms & Conditions:</p>
                  <p>• 7 Days Return/Exchange</p>
                  <p>• Valid Warranty</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-2 justify-center flex-wrap">
            <Button
              onClick={handlePrint}
              variant="outline"
              className="border-gray-300 dark:border-gray-700"
            >
              <Printer className="h-4 w-4 mr-2" />
              🖨️ Print
            </Button>
            <Button
              onClick={handleEmail}
              variant="outline"
              className="border-gray-300 dark:border-gray-700"
            >
              <Mail className="h-4 w-4 mr-2" />
              📧 Email
            </Button>
            <Button
              onClick={() => {
                if (invoiceData?.customer?.phone) {
                  const message = `Your invoice ${invoiceData.invoiceNumber} for ₹${grandTotal.toFixed(0)} is ready.`
                  const whatsappUrl = `https://wa.me/${invoiceData.customer.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
                  window.open(whatsappUrl, '_blank')
                }
              }}
              variant="outline"
              className="border-gray-300 dark:border-gray-700"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              📱 WhatsApp
            </Button>
            <Button
              onClick={handleDownload}
              variant="outline"
              className="border-gray-300 dark:border-gray-700"
            >
              <Download className="h-4 w-4 mr-2" />
              💾 Save PDF
            </Button>
            <Button
              onClick={handleNewSale}
              variant="outline"
              className="border-gray-300 dark:border-gray-700"
            >
              <X className="h-4 w-4 mr-2" />
              ✕ Close
            </Button>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </Layout>
  )
}


