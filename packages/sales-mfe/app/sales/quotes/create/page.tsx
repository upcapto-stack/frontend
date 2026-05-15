'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Save,
  Search,
  Plus,
  Edit,
  X,
  FileText,
  User,
  DollarSign,
  Calendar
} from 'lucide-react'

import type { Customer } from '@etelios/shared/api/customers'
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { salesMfeApiUrl } from '@/lib/sales-mfe-base-path'

interface Product {
  id: string
  name: string
  price: number
  quantity: number
}

export default function CreateQuotePage() {
  const router = useRouter()
  const [customerSearch, setCustomerSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [productSearch, setProductSearch] = useState('')
  const [quoteItems, setQuoteItems] = useState<Product[]>([])
  const [discount, setDiscount] = useState(0)
  const [validUntil, setValidUntil] = useState('')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  // Mock data
  const mockCustomers: Customer[] = [
    { id: '1', fullName: 'Raj Kumar', phone: '+91 98765 43210', email: 'raj@example.com', customerType: 'Individual', city: '', state: '', pinCode: '' },
    { id: '2', fullName: 'Priya S.', phone: '+91 87654 32109', email: 'priya@example.com', customerType: 'Individual', city: '', state: '', pinCode: '' },
    { id: '3', fullName: 'Amit Patel', phone: '+91 76543 21098', email: 'amit@example.com', customerType: 'Individual', city: '', state: '', pinCode: '' },
  ]

  const mockProducts: Product[] = [
    { id: '1', name: 'Ray-Ban RB3025', price: 5230, quantity: 1 },
    { id: '2', name: 'Oakley OO9208', price: 3420, quantity: 1 },
    { id: '3', name: 'Prescription Lens', price: 2800, quantity: 1 },
    { id: '4', name: 'Premium Sunglasses', price: 4500, quantity: 1 },
  ]

  const filteredCustomers = customerSearch 
    ? mockCustomers.filter(c => 
        c.fullName.toLowerCase().includes(customerSearch.toLowerCase()) ||
        c.phone.includes(customerSearch)
      )
    : []

  const filteredProducts = productSearch
    ? mockProducts.filter(p => 
        p.name.toLowerCase().includes(productSearch.toLowerCase())
      )
    : []

  const addProduct = (product: Product) => {
    const existingItem = quoteItems.find(item => item.id === product.id)
    if (existingItem) {
      setQuoteItems(quoteItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setQuoteItems([...quoteItems, { ...product, quantity: 1 }])
    }
    setProductSearch('')
  }

  const removeProduct = (productId: string) => {
    setQuoteItems(quoteItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeProduct(productId)
      return
    }
    setQuoteItems(quoteItems.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ))
  }

  const subtotal = quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discountAmount = (subtotal * discount) / 100
  const tax = (subtotal - discountAmount) * 0.18
  const grandTotal = subtotal - discountAmount + tax

  const handleCreateQuote = async () => {
    setValidationError(null)
    setSubmitError(null)

    if (!selectedCustomer) {
      setValidationError('Please select a customer')
      return
    }
    if (quoteItems.length === 0) {
      setValidationError('Please add at least one product')
      return
    }
    if (!validUntil) {
      setValidationError('Please set a validity date')
      return
    }

    try {
      setIsSubmitting(true)
      const quoteData = {
        customerId: selectedCustomer.id,
        items: quoteItems,
        discount,
        tax,
        subtotal,
        grandTotal,
        validUntil,
        notes,
      }

      const res = await fetchWithBrowserAuth(
        salesMfeApiUrl('/api/sales/quotes'),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(quoteData),
        },
      )
      if (!res.ok) throw new Error(`Failed to create quote: ${res.status}`)
      const json = await res.json()
      if (json.success === false) {
        throw new Error(typeof json.message === 'string' ? json.message : 'Failed to create quote')
      }

      router.push('/sales/quotes')
    } catch (error) {
      console.error('Error creating quote:', error)
      setSubmitError(error instanceof Error ? error.message : 'Failed to create quote')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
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
              <h1 className="text-3xl font-bold text-black dark:text-white">Create Quote</h1>
              <p className="text-gray-600 dark:text-gray-300">Create a new sales quote</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (60%) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Customer Selection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search Customer..."
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="pl-10 h-11"
                  />
                  {customerSearch && filteredCustomers.length > 0 && (
                    <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {filteredCustomers.map(customer => (
                        <button
                          key={customer.id}
                          onClick={() => {
                            setSelectedCustomer(customer)
                            setCustomerSearch('')
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-700 last:border-0"
                        >
                          <p className="font-medium text-black dark:text-white">{customer.fullName}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{customer.phone}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {selectedCustomer && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium text-black dark:text-white">👤 {selectedCustomer.fullName}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">📱 {selectedCustomer.phone}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">✉️ {selectedCustomer.email}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedCustomer(null)}
                        className="text-gray-600 dark:text-gray-300"
                      >
                        Change
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Product Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Product Selection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search Product..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="pl-10 h-11"
                  />
                  {productSearch && filteredProducts.length > 0 && (
                    <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {filteredProducts.map(product => (
                        <button
                          key={product.id}
                          onClick={() => addProduct(product)}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-700 last:border-0"
                        >
                          <p className="font-medium text-black dark:text-white">📦 {product.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">₹{product.price.toLocaleString()}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Selected Products */}
                <div className="space-y-3">
                  {quoteItems.map(item => (
                    <div key={item.id} className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-black dark:text-white">📦 {item.name}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="h-8 w-8 p-0"
                              >
                                -
                              </Button>
                              <Input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                                className="w-20 h-8 text-center"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="h-8 w-8 p-0"
                              >
                                +
                              </Button>
                            </div>
                            <span className="text-sm font-medium text-black dark:text-white">
                              × ₹{item.price.toLocaleString()} = ₹{(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeProduct(item.id)}
                          className="h-8 w-8 p-0 text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {quoteItems.length === 0 && (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">No products added yet</p>
                )}
              </CardContent>
            </Card>

            {/* Quote Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Quote Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-black dark:text-white mb-2 block">
                      Discount (%)
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={discount}
                      onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-black dark:text-white mb-2 block">
                      Valid Until
                    </label>
                    <Input
                      type="date"
                      value={validUntil}
                      onChange={(e) => setValidUntil(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-black dark:text-white mb-2 block">
                    Notes
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any notes or comments..."
                    className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-black dark:text-white"
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column (40%) - Quote Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Quote Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Items:</span>
                    <span className="text-sm font-medium text-black dark:text-white">{quoteItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Subtotal:</span>
                    <span className="text-sm font-medium text-black dark:text-white">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Discount:</span>
                    <span className="text-sm font-medium text-black dark:text-white">-₹{discountAmount.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Tax (GST):</span>
                    <span className="text-sm font-medium text-black dark:text-white">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-black dark:text-white">Grand Total:</span>
                      <span className="text-2xl font-bold text-orange-500">₹{grandTotal.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => router.back()}
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateQuote}
                    disabled={isSubmitting}
                    className="flex-1 bg-orange-400 hover:bg-orange-600 dark:bg-orange-500 dark:hover:bg-orange-600 text-white disabled:opacity-50"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {isSubmitting ? 'Creating...' : 'Create Quote'}
                  </Button>
                </div>
                {validationError && (
                  <div className="text-sm text-red-600 mt-2">{validationError}</div>
                )}
                {submitError && (
                  <div className="text-sm text-red-600 mt-2">{submitError}</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}







