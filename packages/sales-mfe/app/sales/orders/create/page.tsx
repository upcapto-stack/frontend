'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { Textarea } from '@/components/ui/textarea'
import { 
  ArrowLeft,
  Save,
  Search,
  Plus,
  Edit,
  X,
  Package,
  Eye,
  Loader2
} from 'lucide-react'

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  company?: string
}

interface Product {
  id: string
  name: string
  price: number
  quantity: number
  sku?: string
}

export default function CreateSalesOrderPage() {
  const router = useRouter()
  const [customerSearch, setCustomerSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [productSearch, setProductSearch] = useState('')
  const [orderItems, setOrderItems] = useState<Product[]>([])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState('Cash')
  const [deliveryMethod, setDeliveryMethod] = useState('Pickup')
  const [notes, setNotes] = useState('')
  const [showNotesDialog, setShowNotesDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSavingDraft, setIsSavingDraft] = useState(false)
  
  // API data states
  const [customers, setCustomers] = useState<Customer[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isLoadingCustomers, setIsLoadingCustomers] = useState(false)
  const [isLoadingProducts, setIsLoadingProducts] = useState(false)

  // Fetch customers from API
  const fetchCustomers = useCallback(async (searchTerm: string) => {
    if (!searchTerm || searchTerm.length < 2) {
      setCustomers([])
      return
    }
    
    setIsLoadingCustomers(true)
    try {
      const response = await fetchWithBrowserAuth(`/api/customers?search=${encodeURIComponent(searchTerm)}&limit=10`)
      if (response.ok) {
        const data = await response.json()
        if (data.success && data.data?.customers) {
          const mappedCustomers = data.data.customers.map((c: any) => ({
            id: c.id.toString(),
            name: c.name || c.contact_person || c.company_name || 'Unknown',
            phone: c.phone || '',
            email: c.email || '',
            company: c.company || c.company_name || ''
          }))
          setCustomers(mappedCustomers)
        }
      }
    } catch (error) {
      console.error('Error fetching customers:', error)
      // Fallback to mock data on error
      const mockCustomers: Customer[] = [
        { id: '1', name: 'Raj Kumar', phone: '+91 98765 43210', email: 'raj@example.com' },
        { id: '2', name: 'Priya S.', phone: '+91 87654 32109', email: 'priya@example.com' },
      ]
      setCustomers(mockCustomers.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone.includes(searchTerm)
      ))
    } finally {
      setIsLoadingCustomers(false)
    }
  }, [])

  // Fetch products from API or use mock
  const fetchProducts = useCallback(async (searchTerm: string) => {
    if (!searchTerm || searchTerm.length < 2) {
      setProducts([])
      return
    }
    
    setIsLoadingProducts(true)
    try {
      // Try to fetch from /api/products first
      const response = await fetchWithBrowserAuth(`/api/products?search=${encodeURIComponent(searchTerm)}&limit=10`)
      if (response.ok) {
        const data = await response.json()
        if (data.success && data.data?.products) {
          const mappedProducts = data.data.products.map((p: any) => ({
            id: p.id.toString(),
            name: p.name || p.productName || 'Unknown Product',
            price: parseFloat(p.price || p.sellingPrice || 0),
            quantity: 1,
            sku: p.sku || p.productCode || ''
          }))
          setProducts(mappedProducts)
          setIsLoadingProducts(false)
          return
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
    
    // Fallback to mock products
    const mockProducts: Product[] = [
      { id: '1', name: 'Ray-Ban RB3025', price: 5230, quantity: 1 },
      { id: '2', name: 'Oakley OO9208', price: 3420, quantity: 1 },
      { id: '3', name: 'Persol PO3019S', price: 8900, quantity: 1 },
      { id: '4', name: 'Maui Jim Peahi', price: 12400, quantity: 1 },
      { id: '5', name: 'Warby Parker Durand', price: 4500, quantity: 1 },
    ]
    setProducts(mockProducts.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    ))
    setIsLoadingProducts(false)
  }, [])

  // Debounced search for customers
  useEffect(() => {
    const timer = setTimeout(() => {
      if (customerSearch) {
        fetchCustomers(customerSearch)
      } else {
        setCustomers([])
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [customerSearch, fetchCustomers])

  // Debounced search for products
  useEffect(() => {
    const timer = setTimeout(() => {
      if (productSearch) {
        fetchProducts(productSearch)
      } else {
        setProducts([])
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [productSearch, fetchProducts])

  const filteredCustomers = customers
  const filteredProducts = products

  const addProduct = (product: Product) => {
    const existingItem = orderItems.find(item => item.id === product.id)
    if (existingItem) {
      setOrderItems(orderItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setOrderItems([...orderItems, { ...product, quantity: 1 }])
    }
    setProductSearch('')
  }

  const removeProduct = (productId: string) => {
    setOrderItems(orderItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeProduct(productId)
      return
    }
    setOrderItems(orderItems.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ))
  }

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  
  // Calculate discount based on applied coupon
  const getDiscountPercentage = () => {
    if (!appliedCoupon) return 0
    const discountMap: { [key: string]: number } = {
      'SAVE10': 0.1,
      'SAVE15': 0.15,
      'SAVE20': 0.2,
      'NEWUSER': 0.25
    }
    return discountMap[appliedCoupon] || 0
  }
  
  const discount = subtotal * getDiscountPercentage()
  const tax = (subtotal - discount) * 0.18
  const grandTotal = subtotal - discount + tax

  const handleSaveDraft = async () => {
    if (!selectedCustomer) {
      alert('Please select a customer before saving draft')
      return
    }

    setIsSavingDraft(true)
    try {
      const orderData = {
        customerId: selectedCustomer.id,
        customerName: selectedCustomer.name,
        items: orderItems.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          total: item.price * item.quantity
        })),
        paymentMethod,
        deliveryMethod,
        notes,
        subtotal,
        discount,
        tax,
        totalAmount: grandTotal,
        status: 'draft',
        couponCode: appliedCoupon || couponCode
      }
      
      const response = await fetchWithBrowserAuth('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          alert('✅ Draft saved successfully!')
        } else {
          alert('❌ Failed to save draft: ' + (result.error || 'Unknown error'))
        }
      } else {
        alert('❌ Failed to save draft')
      }
    } catch (error) {
      console.error('Error saving draft:', error)
      alert('❌ Error saving draft. Please try again.')
    } finally {
      setIsSavingDraft(false)
    }
  }

  const handleCreateOrder = async () => {
    if (!selectedCustomer) {
      alert('Please select a customer')
      return
    }
    if (orderItems.length === 0) {
      alert('Please add at least one product')
      return
    }

    setIsLoading(true)
    try {
      const orderData = {
        customerId: selectedCustomer.id,
        customerName: selectedCustomer.name,
        items: orderItems.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          total: item.price * item.quantity
        })),
        paymentMethod,
        deliveryMethod,
        notes,
        subtotal,
        discount,
        tax,
        totalAmount: grandTotal,
        status: 'confirmed',
        couponCode: appliedCoupon || couponCode
      }
      
      const response = await fetchWithBrowserAuth('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          alert(`✅ Order created successfully! Order ID: ${result.data?.id || 'N/A'}`)
          router.push('/sales/orders')
        } else {
          alert('❌ Failed to create order: ' + (result.error || 'Unknown error'))
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert('❌ Failed to create order: ' + (errorData.error || 'Server error'))
      }
    } catch (error) {
      console.error('Error creating order:', error)
      alert('❌ Error creating order. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      alert('Please enter a coupon code')
      return
    }

    // Valid coupon codes
    const validCoupons: { [key: string]: number } = {
      'SAVE10': 0.1,
      'SAVE20': 0.2,
      'SAVE15': 0.15,
      'NEWUSER': 0.25
    }

    const couponUpper = couponCode.toUpperCase().trim()
    
    if (validCoupons[couponUpper]) {
      setAppliedCoupon(couponUpper)
      alert(`✅ Coupon "${couponUpper}" applied! ${validCoupons[couponUpper] * 100}% discount will be applied.`)
    } else {
      alert('❌ Invalid coupon code. Please try again.')
      setCouponCode('')
    }
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponCode('')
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
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">New Sales Order</h1>
          </div>
          <Button 
            variant="outline"
            onClick={handleSaveDraft}
            disabled={isSavingDraft || !selectedCustomer}
            className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
          >
            {isSavingDraft ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                💾 Save Draft
              </>
            )}
          </Button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column (60%) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Selection */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Customer Selection</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      type="text"
                      placeholder="🔍 Search Customer..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                    {customerSearch && (isLoadingCustomers || filteredCustomers.length > 0) && (
                      <div className="absolute z-10 w-full mt-2 bg-white border border-[#E5E7EB] rounded-lg shadow-lg max-h-48 overflow-y-auto">
                        {isLoadingCustomers ? (
                          <div className="px-4 py-3 text-center text-[#6B7280]">
                            <Loader2 className="h-4 w-4 animate-spin inline-block mr-2" />
                            Searching...
                          </div>
                        ) : filteredCustomers.length > 0 ? (
                          filteredCustomers.map(customer => (
                            <button
                              key={customer.id}
                              onClick={() => {
                                setSelectedCustomer(customer)
                                setCustomerSearch('')
                                setCustomers([])
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-[#F9FAFB] border-b border-[#E5E7EB] last:border-0"
                            >
                              <p className="font-medium text-[#111827]">{customer.name}</p>
                              <p className="text-sm text-[#6B7280]">{customer.phone}</p>
                              {customer.company && (
                                <p className="text-xs text-[#6B7280]">{customer.company}</p>
                              )}
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-3 text-center text-[#6B7280]">No customers found</div>
                        )}
                      </div>
                    )}
                  </div>
                  <Button 
                    variant="outline"
                    onClick={() => router.push('/sales/customers/new')}
                    className="w-full h-10 border-2 border-[#E5E7EB] rounded-lg"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    ➕ Create New Customer
                  </Button>

                  {selectedCustomer && (
                    <div className="mt-4 p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-[#111827]">👤 {selectedCustomer.name}</p>
                          <p className="text-sm text-[#6B7280]">📱 {selectedCustomer.phone}</p>
                          <p className="text-sm text-[#6B7280]">✉️ {selectedCustomer.email}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedCustomer(null)}
                          className="text-[#6B7280]"
                        >
                          Change Customer
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Product Selection */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Product Selection</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      type="text"
                      placeholder="🔍 Search Product..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                    {productSearch && (isLoadingProducts || filteredProducts.length > 0) && (
                      <div className="absolute z-10 w-full mt-2 bg-white border border-[#E5E7EB] rounded-lg shadow-lg max-h-48 overflow-y-auto">
                        {isLoadingProducts ? (
                          <div className="px-4 py-3 text-center text-[#6B7280]">
                            <Loader2 className="h-4 w-4 animate-spin inline-block mr-2" />
                            Searching...
                          </div>
                        ) : filteredProducts.length > 0 ? (
                          filteredProducts.map(product => (
                            <button
                              key={product.id}
                              onClick={() => {
                                addProduct(product)
                                setProducts([])
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-[#F9FAFB] border-b border-[#E5E7EB] last:border-0"
                            >
                              <p className="font-medium text-[#111827]">📦 {product.name}</p>
                              <p className="text-sm text-[#6B7280]">₹{product.price.toLocaleString()}</p>
                              {product.sku && (
                                <p className="text-xs text-[#6B7280]">SKU: {product.sku}</p>
                              )}
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-3 text-center text-[#6B7280]">No products found</div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Selected Products */}
                  <div className="space-y-3">
                    {orderItems.map(item => (
                      <div key={item.id} className="p-4 bg-white border border-[#E5E7EB] rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-[#111827]">📦 {item.name}</p>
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
                                  className="w-20 h-8 text-center border border-[#E5E7EB] rounded-md"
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
                              <span className="text-sm font-medium text-[#111827]">
                                × ₹{item.price.toLocaleString()} = ₹{(item.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => {
                                const newPrice = prompt(`Edit price for ${item.name}:`, item.price.toString())
                                if (newPrice && !isNaN(parseFloat(newPrice))) {
                                  setOrderItems(orderItems.map(i => 
                                    i.id === item.id ? { ...i, price: parseFloat(newPrice) } : i
                                  ))
                                }
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeProduct(item.id)}
                              className="h-8 w-8 p-0 text-[#EF4444]"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {orderItems.length === 0 && (
                    <p className="text-center text-[#6B7280] py-8">No products added yet</p>
                  )}

                  <Button
                    variant="outline"
                    onClick={() => router.push('/products')}
                    className="w-full mt-4 h-10 border-2 border-[#E5E7EB] rounded-lg"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    ➕ Add More Products
                  </Button>
                </CardContent>
              </Card>

              {/* Discount & Offers */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Discount & Offers</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Input
                      placeholder="Coupon Code: [Enter]"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 h-10 border-2 border-[#E5E7EB] rounded-lg"
                    />
                    <Button 
                      onClick={handleApplyCoupon}
                      disabled={!couponCode.trim() || !!appliedCoupon}
                      className="h-10 px-4 bg-[#2563EB] text-white rounded-lg disabled:opacity-50"
                    >
                      {appliedCoupon ? 'Applied' : 'Apply Coupon'}
                    </Button>
                  </div>
                  
                  {appliedCoupon && discount > 0 && (
                    <div className="p-3 bg-[#D1FAE5] border border-[#10B981] rounded-lg mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-[#065F46]">
                            ✓ Coupon "{appliedCoupon}" Applied
                            {appliedCoupon === 'SAVE10' && ' - 10% Off'}
                            {appliedCoupon === 'SAVE15' && ' - 15% Off'}
                            {appliedCoupon === 'SAVE20' && ' - 20% Off'}
                            {appliedCoupon === 'NEWUSER' && ' - 25% Off'}
                          </p>
                          <p className="text-xs text-[#065F46]">-₹{discount.toLocaleString()}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleRemoveCoupon}
                          className="text-[#065F46]"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  <Button
                    variant="outline"
                    onClick={() => alert('View all offers')}
                    className="w-full h-10 border-2 border-[#E5E7EB] rounded-lg"
                  >
                    View All Offers
                  </Button>
                </CardContent>
              </Card>

              {/* Prescription (if needed) */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Prescription (if needed)</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Button
                    variant="outline"
                    onClick={() => router.push('/sales/prescriptions/new')}
                    className="w-full h-10 border-2 border-[#E5E7EB] rounded-lg mb-3"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    ➕ Add Prescription
                  </Button>
                  <p className="text-sm text-[#6B7280] mb-3">Or select existing:</p>
                  <select
                    className="w-full h-10 border-2 border-[#E5E7EB] rounded-lg px-4 bg-white"
                    onChange={(e) => {
                      if (e.target.value) {
                        alert(`Selected prescription: ${e.target.value}`)
                      }
                    }}
                  >
                    <option value="">Select RX ▼</option>
                    <option value="RX1">RX1 - 15/01/24</option>
                    <option value="RX2">RX2 - 20/12/23</option>
                  </select>
                </CardContent>
              </Card>
            </div>

            {/* Right Column (40%) - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm sticky top-24">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">ORDER SUMMARY</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm text-[#6B7280]">Order #:</p>
                      <p className="text-sm font-medium text-[#111827]">AUTO-GEN</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280]">Date:</p>
                      <p className="text-sm font-medium text-[#111827]">{new Date().toLocaleDateString('en-GB')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280]">Store:</p>
                      <p className="text-sm font-medium text-[#111827]">Store #1</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-sm text-[#6B7280]">Items:</span>
                      <span className="text-sm font-medium text-[#111827]">{orderItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-[#6B7280]">Subtotal:</span>
                      <span className="text-sm font-medium text-[#111827]">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-[#6B7280]">Discount:</span>
                      <span className="text-sm font-medium text-[#111827]">-₹{discount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-[#6B7280]">Tax (GST):</span>
                      <span className="text-sm font-medium text-[#111827]">₹{tax.toFixed(0)}</span>
                    </div>
                    <div className="border-t border-[#E5E7EB] pt-3 mt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-semibold text-[#111827]">Grand Total:</span>
                        <span className="text-2xl font-bold text-[#2563EB]">₹{grandTotal.toFixed(0)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm font-medium text-[#111827] mb-2">Payment Terms:</p>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="Cash"
                            checked={paymentMethod === 'Cash'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 text-[#2563EB]"
                          />
                          <span className="text-sm text-[#111827]">Cash</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="Credit"
                            checked={paymentMethod === 'Credit'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 text-[#2563EB]"
                          />
                          <span className="text-sm text-[#111827]">Credit</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="Partial"
                            checked={paymentMethod === 'Partial'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 text-[#2563EB]"
                          />
                          <span className="text-sm text-[#111827]">Partial</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-[#111827] mb-2">Delivery:</p>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="deliveryMethod"
                            value="Pickup"
                            checked={deliveryMethod === 'Pickup'}
                            onChange={(e) => setDeliveryMethod(e.target.value)}
                            className="w-5 h-5 text-[#2563EB]"
                          />
                          <span className="text-sm text-[#111827]">Pickup</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="deliveryMethod"
                            value="Home Delivery"
                            checked={deliveryMethod === 'Home Delivery'}
                            onChange={(e) => setDeliveryMethod(e.target.value)}
                            className="w-5 h-5 text-[#2563EB]"
                          />
                          <span className="text-sm text-[#111827]">Home Delivery</span>
                        </label>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => setShowNotesDialog(true)}
                      className="w-full h-10 border-2 border-[#E5E7EB] rounded-lg"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      ➕ {notes ? 'Edit Notes' : 'Add Notes'}
                    </Button>
                  </div>
                  
                  {notes && (
                    <div className="mt-2 p-2 bg-[#F9FAFB] rounded-lg">
                      <p className="text-xs text-[#6B7280]">Notes: {notes}</p>
                    </div>
                  )}

                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      onClick={() => router.back()}
                      disabled={isLoading}
                      className="flex-1 h-11 border-2 border-[#E5E7EB] rounded-lg"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateOrder}
                      disabled={isLoading || !selectedCustomer || orderItems.length === 0}
                      className="flex-1 h-11 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg font-semibold disabled:opacity-50"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        'Create Order'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Dialog */}
      <Modal
        isOpen={showNotesDialog}
        onClose={() => setShowNotesDialog(false)}
        title="Add Order Notes"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-[#6B7280]">
            Add any special instructions or notes for this order
          </p>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter order notes, special instructions, delivery preferences, etc."
            className="min-h-[120px]"
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowNotesDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => setShowNotesDialog(false)}
              className="bg-[#2563EB] text-white"
            >
              Save Notes
            </Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  )
}


