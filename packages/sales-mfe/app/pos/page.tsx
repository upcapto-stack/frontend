'use client'

import { useState } from 'react'
import { Search, ShoppingCart, Plus, Minus, Trash2, User, CreditCard, Banknote, Smartphone, Gift, X, X as XIcon, Trash2 as TrashIcon, Plus as PlusIcon, Minus as MinusIcon, User as UserIcon, ShoppingCart as ShoppingCartIcon, Smartphone as SmartphoneIcon, CreditCard as CreditCardIcon, Banknote as BanknoteIcon } from 'lucide-react'

export default function POSPage() {
  const [cart, setCart] = useState<any[]>([])
  const [customer, setCustomer] = useState<any>(null)

  const products = [
    { id: '1', name: 'Ray-Ban Aviator', sku: 'RB3025', price: 4999, stock: 45 },
    { id: '2', name: 'Oakley Holbrook', sku: 'OO9102', price: 5999, stock: 32 },
    { id: '3', name: 'Varilux Lens', sku: 'VLX-PRO', price: 8999, stock: 120 }
  ]

  const addToCart = (product: any) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item))
    } else {
      setCart([...cart, {...product, qty: 1}])
    }
  }

  const updateQty = (id: string, delta: number) => {
    setCart(cart.map(item => item.id === id ? {...item, qty: Math.max(1, item.qty + delta)} : item))
  }

  const removeItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)
  const tax = subtotal * 0.18
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Left Panel - Products */}
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-4">Point of Sale</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input type="text" placeholder="Search products (Name, SKU, Barcode)..." className="w-full pl-10 pr-4 py-3 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/10 backdrop-blur-sm text-white text-lg" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product.id} onClick={() => addToCart(product)} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg">
              <div className="text-3xl mb-2">🕶️</div>
              <h3 className="font-semibold text-white mb-1">{product.name}</h3>
              <p className="text-sm text-gray-200 mb-2">{product.sku}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-blue-400">₹{product.price}</span>
                <span className="text-xs text-gray-300">Stock: {product.stock}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Cart */}
      <div className="w-96 bg-white/10 backdrop-blur-sm border-l border-white/20 flex flex-col">
        {/* Customer */}
        <div className="p-4 border-b border-white/20">
          <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 border-2 border-dashed border-white/30 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
            <User className="h-5 w-5" />
            <span className="text-gray-200">Add Customer</span>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-200">
              <ShoppingCart className="h-16 w-16 mb-4" />
              <p>Cart is empty</p>
              <p className="text-sm">Add products to start billing</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-white">{item.name}</h4>
                    <p className="text-sm text-gray-300">{item.sku}</p>
                    <p className="text-sm font-semibold text-blue-400 mt-1">₹{item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateQty(item.id, -1)} className="p-1 rounded bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-600">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="p-1 rounded bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-600">
                      <Plus className="h-4 w-4" />
                    </button>
                    <button onClick={() => removeItem(item.id)} className="p-1 rounded bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-400">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Totals */}
        <div className="p-4 border-t border-white/20 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-200">Subtotal</span>
            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-200">Tax (18%)</span>
            <span className="font-medium">₹{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/20">
            <span>Total</span>
            <span className="text-blue-400">₹{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Buttons */}
        <div className="p-4 border-t border-white/20 space-y-2">
          <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
            <CreditCard className="h-5 w-5" />
            <span>Card Payment</span>
          </button>
          <div className="grid grid-cols-3 gap-2">
            <button className="flex flex-col items-center justify-center px-3 py-2 border border-white/30 rounded-lg hover:bg-white/10">
              <Banknote className="h-5 w-5 mb-1" />
              <span className="text-xs">Cash</span>
            </button>
            <button className="flex flex-col items-center justify-center px-3 py-2 border border-white/30 rounded-lg hover:bg-white/10">
              <Smartphone className="h-5 w-5 mb-1" />
              <span className="text-xs">UPI</span>
            </button>
            <button className="flex flex-col items-center justify-center px-3 py-2 border border-white/30 rounded-lg hover:bg-white/10">
              <Gift className="h-5 w-5 mb-1" />
              <span className="text-xs">Voucher</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

