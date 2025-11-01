'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleStartShopping = () => {
    console.log('Start Shopping clicked');
    // TODO: Implement Start Shopping functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleStartShopping}>
                      Start Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleProceedtoCheckoutArrowRightclassNameml2h5w5 = () => {
    console.log('Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> clicked');
    // TODO: Implement Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleStartShopping = () => {
    console.log('Start Shopping clicked');
    // TODO: Implement Start Shopping functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleStartShopping}>
                      Start Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Buttonsize="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 text-lg mb-4"
                  disabled={cartItems.length === 0} onClick={handleProceedtoCheckoutArrowRightclassNameml2h5w5}>
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleProceedtoCheckoutArrowRightclassNameml2h5w5 = () => {
    console.log('Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> clicked');
    // TODO: Implement Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                      Start Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Buttonsize="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 text-lg mb-4"
                  disabled={cartItems.length === 0} onClick={handleProceedtoCheckoutArrowRightclassNameml2h5w5}>
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleProceedtoCheckoutArrowRightclassNameml2h5w5 = () => {
    console.log('Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> clicked');
    // TODO: Implement Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleStartShopping = () => {
    console.log('Start Shopping clicked');
    // TODO: Implement Start Shopping functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleStartShopping = () => {
    console.log('Start Shopping clicked');
    // TODO: Implement Start Shopping functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleStartShopping}>
                      Start Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 text-lg mb-4"
                  disabled={cartItems.length === 0}
                >
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { ShoppingCart, Plus, Minus, Trash2, Tag, Truck, Shield, ArrowRight, ChevronLeft, CreditCard, Wallet, Star, Check, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Star as StarIcon, Wallet as WalletIcon, CreditCard as CreditCardIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon, Code } from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Aviator Classic Sunglasses', sku: 'SUN-AVI-001', price: 2999, quantity: 1, image: '🕶️' },
    { id: 2, name: 'Wayfarer Black Frame', sku: 'EYE-WAY-002', price: 1999, quantity: 2, image: '👓' }
  ])
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null)

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discount: 10, type: 'percentage' })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 1999 ? 0 : 99
  const tax = ((subtotal - discount) * 18) / 100
  const total = subtotal - discount + shipping + tax

  
  const handleProceedtoCheckoutArrowRightclassNameml2h5w5 = () => {
    console.log('Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> clicked');
    // TODO: Implement Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart ({cartItems.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-200" />
                  <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                  <p className="text-gray-200 mb-6">Add some products to get started</p>
                  <Link href="/storefront/products">
                    <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleStartShopping}>
                      Start Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Buttonsize="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 text-lg mb-4"
                  disabled={cartItems.length === 0} onClick={handleProceedtoCheckoutArrowRightclassNameml2h5w5}>
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="h-24 w-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1">
                          <Link href={`/storefront/products/${item.id}`}>
                            <h3 className="font-semibold text-lg text-white hover:text-blue-400 mb-1">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-200 mb-4">SKU: {item.sku}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-white/30 rounded-lg">
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 py-1 font-bold text-white">{item.quantity}</span>
                                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-700">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-300">₹{item.price.toLocaleString()} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {/* Coupon */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-200 mb-2 block">
                    Have a coupon code?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button onClick={applyCoupon} variant="outline">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  {appliedCoupon && (
                    <Badge className="mt-2 bg-green-100 text-green-700">
                      {appliedCoupon.code} applied! {appliedCoupon.discount}% off
                    </Badge>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-200">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-200">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-200">
                    <span>GST (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Total</span>
                      <span className="text-3xl font-bold text-green-400">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Buttonsize="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 text-lg mb-4"
                  disabled={cartItems.length === 0} onClick={handleProceedtoCheckoutArrowRightclassNameml2h5w5}>
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


                {/* Payment Methods */}
                <div className="text-center text-sm text-gray-200">
                  <p className="mb-2">We accept</p>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline">💳 Cards</Badge>
                    <Badge variant="outline">📱 UPI</Badge>
                    <Badge variant="outline">💰 COD</Badge>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-200">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-200">
                    <Truck className="h-4 w-4 text-blue-400" />
                    <span>Free shipping on orders above ₹1,999</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
