'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  CreditCard,
  Banknote,
  Smartphone,
  Gift,
  Check,
  X,
  Printer,
  Mail,
  Download,
} from 'lucide-react'

export default function PaymentProcessingPage() {
  const router = useRouter()
  const [orderData, setOrderData] = useState<any>(null)
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi' | 'wallet' | null>(null)
  const [amountReceived, setAmountReceived] = useState('')
  const [changeAmount, setChangeAmount] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    // Get order data from sessionStorage
    const stored = sessionStorage.getItem('posOrder')
    if (stored) {
      const data = JSON.parse(stored)
      setOrderData(data)
    } else {
      // If no order data, redirect back to billing
      router.push('/pos/billing')
    }
  }, [router])

  useEffect(() => {
    if (paymentMethod === 'cash' && amountReceived) {
      const received = parseFloat(amountReceived) || 0
      const total = orderData?.grandTotal || 0
      setChangeAmount(received > total ? received - total : 0)
    } else {
      setChangeAmount(0)
    }
  }, [amountReceived, paymentMethod, orderData])

  const handlePayment = async (method: 'cash' | 'card' | 'upi' | 'wallet') => {
    if (!orderData) return

    setIsProcessing(true)
    setPaymentMethod(method)

    if (method === 'cash') {
      // For cash, need amount received
      if (!amountReceived || parseFloat(amountReceived) < orderData.grandTotal) {
        alert(`Please enter amount received (minimum ₹${orderData.grandTotal})`)
        setIsProcessing(false)
        return
      }
    }

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Create invoice
      const invoiceData = {
        ...orderData,
        paymentMethod: method,
        amountReceived: parseFloat(amountReceived) || orderData.grandTotal,
        change: changeAmount,
        invoiceNumber: `INV-${Date.now()}`,
        date: new Date().toISOString(),
      }

      // Store invoice for receipt
      sessionStorage.setItem('lastInvoice', JSON.stringify(invoiceData))

      // Navigate to receipt
      router.push('/pos/receipt')
    } catch (error) {
      console.error('Payment error:', error)
      alert('Payment failed. Please try again.')
      setIsProcessing(false)
    }
  }

  const handleSplitPayment = () => {
    // TODO: Implement split payment
    alert('Split payment feature coming soon')
  }

  const handleHoldOrder = () => {
    if (confirm('Hold this order for later?')) {
      // Save to held orders
      const heldOrders = JSON.parse(localStorage.getItem('heldOrders') || '[]')
      heldOrders.push({
        ...orderData,
        heldAt: new Date().toISOString(),
      })
      localStorage.setItem('heldOrders', JSON.stringify(heldOrders))
      router.push('/pos/billing')
    }
  }

  if (!orderData) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <p>Loading order data...</p>
        </div>
      </Layout>
    )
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
              onClick={() => router.back()}
              className="text-white hover:bg-gray-700"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <span className="text-lg font-semibold">💳 Payment Processing</span>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Order Summary Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">💳 Process Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-gray-400">Invoice #:</p>
                <p className="font-semibold">INV-2024-0012</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400">Customer:</p>
                <p className="font-semibold">{orderData?.customer?.name || 'Walk-in'}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400">Date:</p>
                <p className="font-semibold">{new Date().toLocaleDateString('en-IN')}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400">Items:</p>
                <p className="font-semibold">{orderData?.cart?.length || 0}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-600 dark:text-gray-400">Subtotal:</p>
                <p className="font-semibold text-lg">₹{orderData?.subtotal.toLocaleString()}</p>
              </div>
              {orderData?.discount > 0 && (
                <div>
                  <p className="text-gray-600 dark:text-gray-400">Discount:</p>
                  <p className="font-semibold text-red-600">-₹{orderData.discount.toLocaleString()}</p>
                </div>
              )}
              <div>
                <p className="text-gray-600 dark:text-gray-400">Tax (GST):</p>
                <p className="font-semibold">₹{orderData?.tax.toFixed(0)}</p>
              </div>
              <div className="col-span-2 border-t-2 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <p className="text-gray-900 dark:text-white font-semibold">Grand Total:</p>
                  <p className="font-bold text-2xl text-blue-600 dark:text-blue-400">₹{orderData?.grandTotal.toFixed(0)}</p>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-gray-600 dark:text-gray-400">Amount Due:</p>
                  <p className="font-semibold text-lg">₹{orderData?.grandTotal.toFixed(0)}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400">Amount Paid:</p>
                  <p className="font-semibold text-lg">₹0.00</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400">Balance:</p>
                  <p className="font-semibold text-lg">₹{orderData?.grandTotal.toFixed(0)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Payment Methods (60%) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Methods Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">PAYMENT METHODS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Cash */}
                  <Card
                    className={`h-[100px] cursor-pointer transition-all ${
                      paymentMethod === 'cash'
                        ? 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                    }`}
                    onClick={() => setPaymentMethod('cash')}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <Banknote className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">💵 Cash</p>
                    </CardContent>
                  </Card>

                  {/* UPI */}
                  <Card
                    className={`h-[100px] cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                    }`}
                    onClick={() => setPaymentMethod('upi')}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <Smartphone className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">📱 UPI</p>
                    </CardContent>
                  </Card>

                  {/* Card */}
                  <Card
                    className={`h-[100px] cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <CreditCard className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">💳 Card</p>
                    </CardContent>
                  </Card>

                  {/* Bank Transfer */}
                  <Card
                    className="h-[100px] cursor-pointer transition-all border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500"
                    onClick={() => setPaymentMethod('bank' as any)}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <Banknote className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">🏦 Bank Transfer</p>
                    </CardContent>
                  </Card>

                  {/* Gift Card */}
                  <Card className="h-[100px] cursor-pointer transition-all border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500">
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <Gift className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">🎁 Gift Card</p>
                    </CardContent>
                  </Card>

                  {/* Loyalty Points */}
                  <Card className="h-[100px] cursor-pointer transition-all border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500">
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <Gift className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">⭐ Loyalty Points</p>
                    </CardContent>
                  </Card>

                  {/* EMI */}
                  <Card className="h-[100px] cursor-pointer transition-all border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500">
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <CreditCard className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">💳 EMI</p>
                    </CardContent>
                  </Card>

                  {/* Wallet */}
                  <Card
                    className={`h-[100px] cursor-pointer transition-all ${
                      paymentMethod === 'wallet'
                        ? 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                    }`}
                    onClick={() => setPaymentMethod('wallet')}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                      <Gift className="h-12 w-12 text-gray-600 dark:text-gray-400 mb-2" />
                      <p className="text-sm font-semibold text-center">💰 Wallet</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Payment Details - Dynamic based on method */}
            {paymentMethod === 'cash' && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">💵 Cash Payment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Amount to Pay:</label>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{orderData?.grandTotal.toFixed(0)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Cash Received:</label>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={amountReceived}
                      onChange={(e) => setAmountReceived(e.target.value)}
                      className="text-2xl font-bold text-center h-14 border-2 border-blue-500"
                    />
                  </div>
                  {changeAmount > 0 && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Change:</p>
                      <p className="text-3xl font-bold text-green-600">₹{changeAmount.toFixed(0)}</p>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setAmountReceived(orderData?.grandTotal.toFixed(0) || '')}
                    >
                      ₹{orderData?.grandTotal.toFixed(0)}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setAmountReceived('10000')}>
                      ₹10,000
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setAmountReceived('15000')}>
                      ₹15,000
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {paymentMethod === 'upi' && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">📱 UPI Payment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Amount:</label>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{orderData?.grandTotal.toFixed(0)}</p>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-[200px] h-[200px] border-2 border-gray-200 dark:border-gray-700 rounded-lg p-5 bg-white dark:bg-gray-800 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-[160px] h-[160px] bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center mb-2">
                          <span className="text-6xl">📱</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Scan to Pay</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Transaction ID:</label>
                    <Input
                      type="text"
                      placeholder="Enter transaction ID"
                      className="h-10"
                    />
                  </div>
                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12"
                    onClick={() => handlePayment('upi')}
                    disabled={isProcessing}
                  >
                    Verify Payment
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Payment Summary & Actions (40%) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Split Payment Option */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">SPLIT PAYMENT OPTION</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="splitPayment" className="w-4 h-4" />
                  <label htmlFor="splitPayment" className="text-sm font-medium">
                    ☑ Enable Split Payment
                  </label>
                </div>
                <div className="space-y-2">
                  <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded text-sm">
                    <p>Payment 1: Cash - ₹5,000</p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded text-sm">
                    <p>Payment 2: UPI - ₹4,590</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full" onClick={handleSplitPayment}>
                  [+ Add Payment Method]
                </Button>
              </CardContent>
            </Card>

            {/* Payment Summary */}
            <Card className="bg-gray-50 dark:bg-gray-900">
              <CardHeader>
                <CardTitle className="text-lg">PAYMENT SUMMARY</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Amount:</span>
                  <span className="font-semibold">₹{orderData?.grandTotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Paid:</span>
                  <span className="font-semibold">₹0.00</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-gray-900 dark:text-white font-semibold">Balance:</span>
                  <span className="font-bold text-lg">₹{orderData?.grandTotal.toFixed(0)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            {paymentMethod === 'cash' && (
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-lg font-semibold"
                onClick={() => handlePayment('cash')}
                disabled={isProcessing || !amountReceived || parseFloat(amountReceived) < orderData.grandTotal}
              >
                <Banknote className="h-5 w-5 mr-2" />
                Complete Payment & Print
              </Button>
            )}

            {paymentMethod === 'card' && (
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg font-semibold"
                onClick={() => handlePayment('card')}
                disabled={isProcessing}
              >
                <CreditCard className="h-5 w-5 mr-2" />
                Complete Payment & Print
              </Button>
            )}

            {paymentMethod === 'wallet' && (
              <Button
                className="w-full bg-orange-600 hover:bg-orange-700 text-white h-12 text-lg font-semibold"
                onClick={() => handlePayment('wallet')}
                disabled={isProcessing}
              >
                <Gift className="h-5 w-5 mr-2" />
                Complete Payment & Print
              </Button>
            )}

            {/* Footer Actions */}
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full h-12"
                onClick={handleHoldOrder}
                disabled={isProcessing}
              >
                Hold Payment
              </Button>
              <Button
                variant="outline"
                className="w-full h-12"
                onClick={() => router.back()}
                disabled={isProcessing}
              >
                Cancel
              </Button>
            </div>

            {isProcessing && (
              <Card className="bg-blue-50 dark:bg-blue-900/20">
                <CardContent className="p-6 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="font-semibold">Processing Payment...</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
