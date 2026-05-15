'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Edit2,
  User,
  ArrowLeft,
  ShoppingCart,
  Save,
  X,
  Settings,
  Plus as PlusIcon,
  Eye,
} from 'lucide-react'
import { CustomerSearchModal } from '@/components/pos/CustomerSearchModal'
import { AddCustomerForm } from '@/components/pos/AddCustomerForm'
import { PrescriptionForm } from '@/components/pos/PrescriptionForm'

interface Product {
  id: string
  name: string
  sku: string
  price: number
  stock: number
  image?: string
  category: string
}

interface CartItem extends Product {
  qty: number
  discount: number
}

export default function POSBillingPage() {
  const router = useRouter()
  // Store name - can be replaced with actual store data from context/API
  const storeName = 'Downtown Store' // TODO: Get from store context/API
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [customer, setCustomer] = useState<any>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false)
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState(false)
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false)
  const [prescription, setPrescription] = useState<any>(null)

  // Mock products
  const products: Product[] = [
    {
      id: '1',
      name: 'Ray-Ban RB3025',
      sku: 'RB3025',
      price: 5230,
      stock: 45,
      category: 'Frames',
    },
    {
      id: '2',
      name: 'Oakley OO9208',
      sku: 'OO9208',
      price: 3420,
      stock: 32,
      category: 'Frames',
    },
    {
      id: '3',
      name: 'Varilux Lens Premium',
      sku: 'VLX-PRO',
      price: 8900,
      stock: 120,
      category: 'Lenses',
    },
    {
      id: '4',
      name: 'Ray-Ban Aviator Classic',
      sku: 'RB3026',
      price: 4500,
      stock: 38,
      category: 'Frames',
    },
    {
      id: '5',
      name: 'Zeiss Lens Digital',
      sku: 'ZEISS-DIG',
      price: 2100,
      stock: 65,
      category: 'Lenses',
    },
    {
      id: '6',
      name: 'Sunglass Premium',
      sku: 'SG-PREM',
      price: 2890,
      stock: 28,
      category: 'Sunglasses',
    },
    {
      id: '7',
      name: 'Case Premium',
      sku: 'CASE-001',
      price: 890,
      stock: 150,
      category: 'Accessories',
    },
  ]

  const categories = ['All', 'Frames', 'Lenses', 'Sunglasses', 'Accessories']

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      )
    } else {
      setCart([...cart, { ...product, qty: 1, discount: 0 }])
    }
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + delta)
          return { ...item, qty: newQty }
        }
        return item
      })
    )
  }

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const updateDiscount = (id: string, discount: number) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          return { ...item, discount: Math.max(0, discount) }
        }
        return item
      })
    )
  }

  const calculateItemTotal = (item: CartItem) => {
    return (item.price * item.qty - item.discount)
  }

  const subtotal = cart.reduce((sum, item) => sum + calculateItemTotal(item), 0)
  const totalDiscount = cart.reduce((sum, item) => sum + item.discount, 0)
  const tax = subtotal * 0.18 // 18% GST
  const grandTotal = subtotal + tax

  // Apply offer (10% off on ₹5000+)
  const appliedOffers: any[] = []
  if (subtotal >= 5000) {
    const offerDiscount = subtotal * 0.1
    if (offerDiscount > 0) {
      appliedOffers.push({
        name: '10% Off on ₹5000+',
        discount: offerDiscount,
      })
    }
  }

  const handleProcessPayment = () => {
    if (cart.length === 0) {
      alert('Cart is empty. Please add products.')
      return
    }
    // Navigate to payment page with cart data
    const orderData = {
      customer,
      cart,
      subtotal,
      discount: totalDiscount,
      tax,
      grandTotal,
      prescription,
    }
    // Store in sessionStorage for payment page
    sessionStorage.setItem('posOrder', JSON.stringify(orderData))
    router.push('/pos/payment')
  }

  const handleHoldCart = () => {
    // Save cart to local storage
    const holdData = {
      customer,
      cart,
      timestamp: new Date().toISOString(),
    }
    const heldCarts = JSON.parse(localStorage.getItem('heldCarts') || '[]')
    heldCarts.push(holdData)
    localStorage.setItem('heldCarts', JSON.stringify(heldCarts))
    alert('Cart held successfully!')
  }

  const handleClearCart = () => {
    if (confirm('Are you sure you want to clear the cart?')) {
      setCart([])
      setCustomer(null)
      setPrescription(null)
    }
  }

  const handleSelectCustomer = (selectedCustomer: any) => {
    setCustomer(selectedCustomer)
  }

  const handleAddCustomer = (newCustomer: any) => {
    setCustomer({
      id: Date.now().toString(),
      ...newCustomer,
    })
  }

  const hasLensInCart = cart.some((item) => item.category === 'Lenses')

  return (
    <Layout>
      {/* POS Header Bar */}
      <div className="bg-gray-800 dark:bg-gray-900 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/pos/dashboard')}
              className="text-white hover:bg-gray-700"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <span className="text-lg font-semibold">{storeName}</span>
            <Badge className="bg-green-500 text-white">
              Register: OPEN
            </Badge>
            <span className="text-sm">Cash: ₹5,000</span>
            <span className="text-sm">Shift: 09:00 AM -</span>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* LEFT PANEL - Products (65%) */}
        <div className="flex-1 overflow-hidden flex flex-col bg-gray-50 dark:bg-gray-900">
          <div className="p-6 space-y-4">
            {/* Product Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="🔍 Search Products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
              <Button
                variant="outline"
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                size="sm"
              >
                Scan Barcode
              </Button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Product Grid (Scrollable) - Card Dimensions: 180px × 220px */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pb-4">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="cursor-pointer hover:border-blue-500 hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700 rounded-xl h-[220px] flex flex-col"
                  onClick={() => addToCart(product)}
                >
                  <CardContent className="p-3 flex-1 flex flex-col">
                    <div className="h-[120px] w-full bg-gray-100 dark:bg-gray-800 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
                      <span className="text-4xl">🕶️</span>
                    </div>
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2 text-gray-900 dark:text-white">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">{product.sku}</p>
                    <div className="flex items-center justify-between mb-2 mt-auto">
                      <span className="text-base font-bold text-blue-600 dark:text-blue-400">
                        ₹{product.price.toLocaleString()}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      className="w-full h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation()
                        addToCart(product)
                      }}
                    >
                      Add
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - Cart (35%) */}
        <div className="w-[35%] bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Customer Section */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    👤 Customer
                  </h3>
                </div>
                {customer ? (
                  <div className="space-y-2">
                    <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {customer.fullName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        📱 {customer.phone}
                      </p>
                      {customer.email && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          ✉️ {customer.email}
                        </p>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setIsCustomerModalOpen(true)}
                    >
                      Change Customer
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setIsCustomerModalOpen(true)}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Search/Add Customer
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setIsAddCustomerModalOpen(true)}
                    >
                      ➕ New Customer
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Cart Items (Scrollable) */}
            {cart.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Cart is empty
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    Add products to start billing
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3 overflow-y-auto flex-1">
                {cart.map((item) => (
                  <Card key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-base text-gray-900 dark:text-white mb-1">
                            📦 {item.name}
                          </h4>
                          <p className="text-xs text-gray-500">{item.sku}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="h-8 w-8 p-0 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Qty:
                          </span>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="h-8 w-8 p-0 border border-gray-200 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center font-medium text-gray-900 dark:text-white">
                              {item.qty}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="h-8 w-8 p-0 border border-gray-200 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-900"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-sm space-y-1">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Price:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              ₹{item.price.toLocaleString()}
                            </span>
                          </div>
                          {item.discount > 0 && (
                            <div className="flex justify-between text-red-600">
                              <span>Disc:</span>
                              <span>-₹{item.discount.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="flex justify-between font-semibold pt-1 border-t border-gray-200 dark:border-gray-700">
                            <span className="text-gray-900 dark:text-white">Total:</span>
                            <span className="text-gray-900 dark:text-white">₹{calculateItemTotal(item).toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 h-8 text-xs"
                            onClick={() => {
                              const discount = prompt(
                                'Enter discount amount:',
                                item.discount.toString()
                              )
                              if (discount) {
                                updateDiscount(item.id, parseFloat(discount) || 0)
                              }
                            }}
                          >
                            <Edit2 className="h-3 w-3 mr-1" />
                            ✏️ Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 px-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                            onClick={() => removeFromCart(item.id)}
                          >
                            ❌
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Order Summary */}
            {cart.length > 0 && (
              <Card className="bg-gray-50 dark:bg-gray-900 rounded-lg">
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
                    Order Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Subtotal:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ₹{subtotal.toLocaleString()}
                      </span>
                    </div>
                    {totalDiscount > 0 && (
                      <div className="flex justify-between text-red-600">
                        <span>Discount:</span>
                        <span>-₹{totalDiscount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Tax (GST):
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">₹{tax.toFixed(0)}</span>
                    </div>
                    <div className="border-t-2 border-gray-300 dark:border-gray-700 pt-3 mt-3">
                      <div className="flex justify-between text-2xl font-bold text-blue-600 dark:text-blue-400">
                        <span>Grand Total:</span>
                        <span>₹{grandTotal.toFixed(0)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Applied Offers */}
            {appliedOffers.length > 0 && (
              <Card className="border-green-500">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 text-green-700 dark:text-green-400">
                    Applied Offers
                  </h3>
                  <div className="space-y-1">
                    {appliedOffers.map((offer, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-green-600 dark:text-green-400">
                          ✓ {offer.name}
                        </span>
                        <span className="font-medium">
                          Saving: ₹{offer.discount.toFixed(0)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    View All Offers
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Prescription */}
            {hasLensInCart && (
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
                    Prescription
                  </h3>
                  {prescription ? (
                    <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded text-sm">
                      <p className="text-gray-600 dark:text-gray-400">
                        Prescription added
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => setIsPrescriptionModalOpen(true)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View/Edit
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setIsPrescriptionModalOpen(true)}
                    >
                      ➕ Add Prescription
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

            {/* Action Buttons */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-3 bg-white dark:bg-gray-800">
            <Button
              variant="outline"
              className="w-full h-12"
              onClick={handleHoldCart}
              disabled={cart.length === 0}
            >
              <Save className="h-4 w-4 mr-2" />
              💾 Hold Cart
            </Button>
            <Button
              variant="outline"
              className="w-full h-12"
              onClick={handleClearCart}
              disabled={cart.length === 0}
            >
              <X className="h-4 w-4 mr-2" />
              📋 Clear Cart
            </Button>
            <Button
              className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-lg font-semibold shadow-lg rounded-lg"
              onClick={handleProcessPayment}
              disabled={cart.length === 0}
              style={{ boxShadow: '0 4px 6px rgba(16, 185, 129, 0.3)' }}
            >
              💳 Process Payment
            </Button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CustomerSearchModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        onSelect={handleSelectCustomer}
        onAddNew={() => {
          setIsCustomerModalOpen(false)
          setIsAddCustomerModalOpen(true)
        }}
        onWalkIn={() => {
          setCustomer({ id: 'walkin', fullName: 'Walk-in Customer' })
          setIsCustomerModalOpen(false)
        }}
      />

      <AddCustomerForm
        isOpen={isAddCustomerModalOpen}
        onClose={() => setIsAddCustomerModalOpen(false)}
        onSave={handleAddCustomer}
      />

      <PrescriptionForm
        isOpen={isPrescriptionModalOpen}
        onClose={() => setIsPrescriptionModalOpen(false)}
        onSave={(presc) => setPrescription(presc)}
        customer={customer}
      />
    </Layout>
  )
}

