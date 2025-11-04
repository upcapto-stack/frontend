'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle,
} from 'lucide-react'

interface OriginalItem {
  id: string
  name: string
  sku: string
  qty: number
  price: number
}

interface ReturnItem {
  id: string
  name: string
  sku: string
  originalQty: number
  returnQty: number
  reason: string
  notes: string
}

export default function ReturnsExchangesPage() {
  const router = useRouter()
  const [invoiceSearch, setInvoiceSearch] = useState('')
  const [originalInvoice, setOriginalInvoice] = useState<any>(null)
  const [originalItems, setOriginalItems] = useState<OriginalItem[]>([])
  const [returnItems, setReturnItems] = useState<ReturnItem[]>([])
  const [refundMethod, setRefundMethod] = useState<'cash' | 'original' | 'credit'>('cash')
  const [restockItems, setRestockItems] = useState(true)
  const [overallReason, setOverallReason] = useState('')
  const [additionalNotes, setAdditionalNotes] = useState('')

  const reasonOptions = [
    'Defective',
    'Damaged',
    'Wrong Item',
    'Size Issue',
    'Quality Issue',
    'Customer Changed Mind',
    'Other',
  ]

  const handleSearchInvoice = () => {
    // Mock invoice data - in real app, fetch from API
    if (invoiceSearch === 'INV-0012' || invoiceSearch === '0012') {
      const mockInvoice = {
        invoiceNumber: 'INV-0012',
        date: '15/01/2024',
        customer: {
          name: 'Raj Kumar',
          phone: '+91 98765 43210',
        },
        items: [
          {
            id: '1',
            name: 'Ray-Ban RB3025',
            sku: 'RB3025',
            qty: 1,
            price: 5230,
          },
          {
            id: '2',
            name: 'Oakley OO9208',
            sku: 'OO9208',
            qty: 1,
            price: 3420,
          },
        ],
        totalAmount: 8650,
      }
      setOriginalInvoice(mockInvoice)
      setOriginalItems(mockInvoice.items)
    } else {
      alert('Invoice not found. Please check the invoice number.')
    }
  }

  const toggleItemSelection = (item: OriginalItem) => {
    const existing = returnItems.find(ri => ri.id === item.id)
    if (existing) {
      setReturnItems(returnItems.filter(ri => ri.id !== item.id))
    } else {
      setReturnItems([
        ...returnItems,
        {
          id: item.id,
          name: item.name,
          sku: item.sku,
          originalQty: item.qty,
          returnQty: 1,
          reason: '',
          notes: '',
        },
      ])
    }
  }

  const updateReturnQty = (id: string, delta: number) => {
    setReturnItems(
      returnItems.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, Math.min(item.originalQty, item.returnQty + delta))
          return { ...item, returnQty: newQty }
        }
        return item
      })
    )
  }

  const updateReturnReason = (id: string, reason: string) => {
    setReturnItems(
      returnItems.map(item => (item.id === id ? { ...item, reason } : item))
    )
  }

  const updateReturnNotes = (id: string, notes: string) => {
    setReturnItems(
      returnItems.map(item => (item.id === id ? { ...item, notes } : item))
    )
  }

  const removeReturnItem = (id: string) => {
    setReturnItems(returnItems.filter(item => item.id !== id))
  }

  const calculateReturnAmount = () => {
    return returnItems.reduce((sum, item) => {
      const originalItem = originalItems.find(oi => oi.id === item.id)
      if (originalItem) {
        return sum + originalItem.price * item.returnQty
      }
      return sum
    }, 0)
  }

  const handleProcessReturn = async () => {
    if (returnItems.length === 0) {
      alert('Please select at least one item to return')
      return
    }

    if (returnItems.some(item => !item.reason)) {
      alert('Please provide reason for all return items')
      return
    }

    try {
      const returnData = {
        originalInvoice: originalInvoice.invoiceNumber,
        returnItems,
        refundMethod,
        restockItems,
        overallReason,
        additionalNotes,
        returnAmount: calculateReturnAmount(),
      }

      console.log('Processing return:', returnData)
      // TODO: Make API call

      alert('Return processed successfully!')
      // Reset form
      setOriginalInvoice(null)
      setOriginalItems([])
      setReturnItems([])
      setInvoiceSearch('')
    } catch (error) {
      console.error('Return processing error:', error)
      alert('Error processing return. Please try again.')
    }
  }

  const returnAmount = calculateReturnAmount()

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
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">Process Return</h1>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column (60%) */}
          <div className="lg:col-span-3 space-y-6">
            {/* Find Original Invoice */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🔍 Find Original Invoice</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Invoice # or Scan Barcode"
                      value={invoiceSearch}
                      onChange={(e) => setInvoiceSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button onClick={handleSearchInvoice} className="bg-blue-600 hover:bg-blue-700">
                    Search
                  </Button>
                  <Button variant="outline">Scan Barcode</Button>
                </div>

                {originalInvoice && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-green-900 dark:text-green-100">
                          Invoice Found: {originalInvoice.invoiceNumber}
                        </p>
                        <p className="text-sm text-green-700 dark:text-green-300">
                          Date: {originalInvoice.date}
                        </p>
                      </div>
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Original Order Items */}
            {originalInvoice && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Original Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {originalItems.map((item) => {
                      const isSelected = returnItems.some(ri => ri.id === item.id)
                      return (
                        <div
                          key={item.id}
                          className={`p-4 border rounded-lg ${
                            isSelected
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-semibold">{item.name}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {item.sku} | Qty: {item.qty} × ₹{item.price.toLocaleString()}
                              </p>
                            </div>
                            <Button
                              variant={isSelected ? 'default' : 'outline'}
                              onClick={() => toggleItemSelection(item)}
                              className="ml-4"
                            >
                              {isSelected ? '✓ Selected' : 'Select'}
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Select Items to Return */}
            {returnItems.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Items to Return</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {returnItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.sku} | Original Qty: {item.originalQty}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeReturnItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium mb-1">
                              Return Quantity:
                            </label>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateReturnQty(item.id, -1)}
                                className="h-8 w-8 p-0"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <Input
                                type="number"
                                value={item.returnQty}
                                readOnly
                                className="w-20 text-center"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateReturnQty(item.id, 1)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-1">
                              Reason:
                            </label>
                            <select
                              value={item.reason}
                              onChange={(e) => updateReturnReason(item.id, e.target.value)}
                              className="w-full h-10 px-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                            >
                              <option value="">Select Reason</option>
                              {reasonOptions.map((reason) => (
                                <option key={reason} value={reason}>
                                  {reason}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-1">
                              Notes (Optional):
                            </label>
                            <Input
                              type="text"
                              placeholder="Additional notes..."
                              value={item.notes}
                              onChange={(e) => updateReturnNotes(item.id, e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Return Reason */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Overall Return Reason</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Overall Reason:
                  </label>
                  <select
                    value={overallReason}
                    onChange={(e) => setOverallReason(e.target.value)}
                    className="w-full h-10 px-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                  >
                    <option value="">Select Reason</option>
                    {reasonOptions.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Additional Notes:
                  </label>
                  <textarea
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                    placeholder="Enter any additional notes..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Refund Calculation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Refund Calculation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Original Amount:
                    </span>
                    <span className="font-semibold">
                      ₹{originalInvoice?.totalAmount?.toLocaleString() || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Return Amount:
                    </span>
                    <span className="font-semibold">₹{returnAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Refund Fee:
                    </span>
                    <span className="font-semibold">₹0.00</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Refund Total:</span>
                      <span className="text-blue-600 dark:text-blue-400">
                        ₹{returnAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleProcessReturn}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                disabled={returnItems.length === 0}
              >
                Process Return
              </Button>
            </div>
          </div>

          {/* Right Column (40%) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Original Invoice Info */}
            {originalInvoice && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Original Invoice Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Invoice #:</p>
                    <p className="font-semibold">{originalInvoice.invoiceNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Date:</p>
                    <p className="font-semibold">{originalInvoice.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Customer:</p>
                    <p className="font-semibold">{originalInvoice.customer.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      📱 {originalInvoice.customer.phone}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Return Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Return Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Items to Return:
                  </p>
                  <p className="text-2xl font-bold">{returnItems.length}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Return Amount:
                  </p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    ₹{returnAmount.toLocaleString()}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Refund Method:
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="refundMethod"
                        value="cash"
                        checked={refundMethod === 'cash'}
                        onChange={(e) => setRefundMethod(e.target.value as any)}
                      />
                      <span className="text-sm">Cash</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="refundMethod"
                        value="original"
                        checked={refundMethod === 'original'}
                        onChange={(e) => setRefundMethod(e.target.value as any)}
                      />
                      <span className="text-sm">Original Method</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="refundMethod"
                        value="credit"
                        checked={refundMethod === 'credit'}
                        onChange={(e) => setRefundMethod(e.target.value as any)}
                      />
                      <span className="text-sm">Store Credit</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Restock Items:
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={restockItems}
                        onChange={(e) => setRestockItems(e.target.checked)}
                      />
                      <span className="text-sm">Yes</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </AdminLayout>
  )
}


