'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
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

interface QuoteItem {
  id: string
  name: string
  price: number
  quantity: number
  total?: number
}

// Mock quote data - in real app, fetch from API based on ID
const mockQuotes: Record<string, any> = {
  '1': {
    id: '1',
    quoteNumber: 'QUO-001',
    customerName: 'Raj Kumar',
    customerEmail: 'raj@example.com',
    customerPhone: '+91 98765 43210',
    customerId: '1',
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
    customerId: '2',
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
    customerId: '3',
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
}

// Mock data
const mockCustomers: Customer[] = [
  { id: '1', fullName: 'Raj Kumar', phone: '+91 98765 43210', email: 'raj@example.com', customerType: 'Individual', city: '', state: '', pinCode: '' },
  { id: '2', fullName: 'Priya S.', phone: '+91 87654 32109', email: 'priya@example.com', customerType: 'Individual', city: '', state: '', pinCode: '' },
  { id: '3', fullName: 'Amit Patel', phone: '+91 76543 21098', email: 'amit@example.com', customerType: 'Individual', city: '', state: '', pinCode: '' },
]

const mockProducts: QuoteItem[] = [
  { id: '1', name: 'Ray-Ban RB3025', price: 5230, quantity: 1 },
  { id: '2', name: 'Oakley OO9208', price: 3420, quantity: 1 },
  { id: '3', name: 'Prescription Lens', price: 2800, quantity: 1 },
  { id: '4', name: 'Premium Sunglasses', price: 4500, quantity: 1 },
  { id: '5', name: 'High-Index Lenses', price: 8000, quantity: 1 },
  { id: '6', name: 'Standard Frames', price: 3500, quantity: 1 },
  { id: '7', name: 'Basic Lenses', price: 3500, quantity: 1 },
]

export default function EditQuotePage() {
  const router = useRouter()
  const params = useParams()
  const quoteId = params?.id as string

  const [customerSearch, setCustomerSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [productSearch, setProductSearch] = useState('')
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([])
  const [discount, setDiscount] = useState(0)
  const [validUntil, setValidUntil] = useState('')
  const [notes, setNotes] = useState('')
  const [quoteNumber, setQuoteNumber] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  // Load quote data
  useEffect(() => {
    const quote = mockQuotes[quoteId]
    if (quote) {
      setQuoteNumber(quote.quoteNumber)
      const customer = mockCustomers.find(c => c.id === quote.customerId)
      if (customer) {
        setSelectedCustomer(customer)
      }
      setQuoteItems(quote.items.map((item: any) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })))
      setDiscount(quote.discount || 0)
      setValidUntil(quote.validUntil)
      setNotes(quote.notes || '')
    }
    setIsLoading(false)
  }, [quoteId])

  const filteredCustomers = customerSearch 
    ? mockCustomers.filter(c => 
        c.fullName.toLowerCase().includes(customerSearch.toLowerCase()) ||
        c.phone.includes(customerSearch) ||
        (c.email ?? '').toLowerCase().includes(customerSearch.toLowerCase())
      )
    : []

  const filteredProducts = productSearch
    ? mockProducts.filter(p => 
        p.name.toLowerCase().includes(productSearch.toLowerCase())
      )
    : []

  const addProduct = (product: QuoteItem) => {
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

  const updatePrice = (productId: string, price: number) => {
    setQuoteItems(quoteItems.map(item => 
      item.id === productId ? { ...item, price } : item
    ))
  }

  const subtotal = quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discountAmount = (subtotal * discount) / 100
  const tax = (subtotal - discountAmount) * 0.18
  const grandTotal = subtotal - discountAmount + tax

  const handleUpdateQuote = async () => {
    if (!selectedCustomer) {
      alert('Please select a customer')
      return
    }
    if (quoteItems.length === 0) {
      alert('Please add at least one product')
      return
    }
    if (!validUntil) {
      alert('Please set a validity date')
      return
    }

    try {
      const quoteData = {
        id: quoteId,
        quoteNumber,
        customerId: selectedCustomer.id,
        items: quoteItems,
        discount,
        tax,
        subtotal,
        grandTotal,
        validUntil,
        notes
      }
      
      // Here you would make an API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Redirect to quote detail page
      router.push(`/sales/quotes/${quoteId}`)
    } catch (error) {
      console.error('Error updating quote:', error)
      alert('Failed to update quote. Please try again.')
    }
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-screen">
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </Layout>
    )
  }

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
              <h1 className="text-3xl font-bold text-black dark:text-white">Edit Quote</h1>
              <p className="text-gray-600 dark:text-gray-300">Quote Number: {quoteNumber}</p>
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
                    className="pl-10 h-11 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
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
                          <p className="text-sm text-gray-600 dark:text-gray-300">{customer.email}</p>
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
                    className="pl-10 h-11 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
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
                                className="h-8 w-8 p-0 border-gray-300 dark:border-gray-700"
                              >
                                -
                              </Button>
                              <Input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                                className="w-20 h-8 text-center border-gray-300 dark:border-gray-700"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="h-8 w-8 p-0 border-gray-300 dark:border-gray-700"
                              >
                                +
                              </Button>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600 dark:text-gray-400">Price:</span>
                              <Input
                                type="number"
                                value={item.price}
                                onChange={(e) => updatePrice(item.id, parseFloat(e.target.value) || 0)}
                                className="w-24 h-8 border-gray-300 dark:border-gray-700"
                              />
                            </div>
                            <span className="text-sm font-medium text-black dark:text-white">
                              = ₹{(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeProduct(item.id)}
                          className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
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
                      className="border-gray-300 dark:border-gray-700"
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
                      className="border-gray-300 dark:border-gray-700"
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
            <Card className="sticky top-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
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
                    className="flex-1 border-gray-300 dark:border-gray-700"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleUpdateQuote}
                    className="flex-1 bg-orange-400 hover:bg-orange-600 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Update Quote
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}






