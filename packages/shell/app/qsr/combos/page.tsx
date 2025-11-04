'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Checkbox } from '../../../components/ui/checkbox'
import { Label } from '../../../components/ui/label'
import { Package,
  Plus,
  Minus,
  Check,
  ShoppingCart,
  Sparkles,
  Plus as PlusIcon,
  Minus as MinusIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  Save} from 'lucide-react'

export default function CombosPage() {
  const [selectedCombo, setSelectedCombo] = useState<any>(null)
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)
  const [orders, setOrders] = useState<any[]>([])
  const [showSuccess, setShowSuccess] = useState(false)

  const combos = [
    {
      id: 'combo-1',
      name: 'Value Meal',
      description: 'Burger + Fries + Drink',
      basePrice: 299,
      items: ['Veg Burger', 'Medium Fries', 'Soft Drink'],
      image: '🍔',
      savings: 50,
      popular: true
    },
    {
      id: 'combo-2',
      name: 'Family Pack',
      description: '2 Burgers + 2 Fries + 2 Drinks',
      basePrice: 549,
      items: ['2× Burgers', '2× Fries', '2× Drinks'],
      image: '🍱',
      savings: 100,
      recommended: true
    },
    {
      id: 'combo-3',
      name: 'Breakfast Combo',
      description: 'Coffee + Sandwich + Hash Brown',
      basePrice: 199,
      items: ['Hot Coffee', 'Veg Sandwich', 'Hash Brown'],
      image: '☕',
      savings: 30
    }
  ]

  const modifiers = {
    size: [
      { id: 'size-small', name: 'Small', price: 0 },
      { id: 'size-medium', name: 'Medium', price: 20 },
      { id: 'size-large', name: 'Large', price: 40 }
    ],
    extras: [
      { id: 'extra-cheese', name: 'Extra Cheese', price: 30 },
      { id: 'extra-patty', name: 'Extra Patty', price: 50 },
      { id: 'bacon', name: 'Bacon', price: 40 }
    ],
    removals: [
      { id: 'no-onion', name: 'No Onion', price: 0 },
      { id: 'no-tomato', name: 'No Tomato', price: 0 },
      { id: 'no-lettuce', name: 'No Lettuce', price: 0 }
    ]
  }

  const calculateTotal = () => {
    if (!selectedCombo) return 0
    
    let total = selectedCombo.basePrice * quantity
    
    // Add modifier prices
    selectedModifiers.forEach(modId => {
      const modifier = Object.values(modifiers).flat().find((m: any) => m.id === modId)
      if (modifier) total += (modifier as any).price * quantity
    })
    
    return total
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-orange-50/30 to-red-50/30 dark:from-orange-900/10 dark:to-red-900/10 min-h-screen">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent flex items-center">
            <Package className="w-8 h-8 mr-3 text-orange-400" />
            Combos & Modifiers
          </h1>
          <p className="text-gray-200 mt-2">Build custom combos with modifiers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Combos */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Select Combo</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {combos.map((combo) => (
                <Card 
                  key={combo.id}
                  className={`cursor-pointer transition-all ${
                    selectedCombo?.id === combo.id ? 'ring-2 ring-orange-600 shadow-xl' : 'hover:shadow-lg'
                  }`}
                  onClick={() => {
                    setSelectedCombo(combo)
                    setSelectedModifiers([])
                  }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-6xl">{combo.image}</div>
                      <div className="flex flex-col gap-2">
                        {combo.popular && <Badge className="bg-red-100 text-red-700">Popular</Badge>}
                        {combo.recommended && <Badge className="bg-purple-100 text-purple-700">Recommended</Badge>}
                        {combo.savings > 0 && <Badge className="bg-green-100 text-green-700">Save ₹{combo.savings}</Badge>}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{combo.name}</h3>
                    <p className="text-gray-200 mb-4">{combo.description}</p>
                    <div className="space-y-1 mb-4">
                      {combo.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                          <Check className="h-4 w-4 text-green-400" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="text-2xl font-bold text-orange-400">₹{combo.basePrice}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Modifiers */}
            {selectedCombo && (
              <div className="mt-8">
                <h2 className="text-2xl font-bold text-white mb-4">Customize Your Order</h2>
                
                <Card className="mb-4">
                  <CardHeader>
                    <CardTitle>Size</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-3 gap-3">
                      {modifiers.size.map((size) => (
                        <Button
                          key={size.id}
                          variant={selectedModifiers.includes(size.id) ? 'default' : 'outline'}
                          onClick={() => {
                            const newMods = selectedModifiers.filter(m => !m.startsWith('size-'))
                            setSelectedModifiers([...newMods, size.id])
                          }}
                        >
                          {size.name}
                          {size.price > 0 && <span className="ml-2">+₹{size.price}</span>}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="mb-4">
                  <CardHeader>
                    <CardTitle>Add Extras</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {modifiers.extras.map((extra) => (
                        <div key={extra.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Checkbox 
                              id={extra.id}
                              checked={selectedModifiers.includes(extra.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedModifiers([...selectedModifiers, extra.id])
                                } else {
                                  setSelectedModifiers(selectedModifiers.filter(m => m !== extra.id))
                                }
                              }}
                            />
                            <Label htmlFor={extra.id} className="font-semibold cursor-pointer">{extra.name}</Label>
                          </div>
                          <span className="font-bold text-green-400">+₹{extra.price}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Remove Items</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {modifiers.removals.map((removal) => (
                        <div key={removal.id} className="flex items-center gap-3">
                          <Checkbox 
                            id={removal.id}
                            checked={selectedModifiers.includes(removal.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedModifiers([...selectedModifiers, removal.id])
                              } else {
                                setSelectedModifiers(selectedModifiers.filter(m => m !== removal.id))
                              }
                            }}
                          />
                          <Label htmlFor={removal.id} className="cursor-pointer">{removal.name}</Label>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {!selectedCombo ? (
                  <div className="text-center py-8 text-gray-200">
                    <Package className="h-16 w-16 mx-auto mb-3 opacity-30" />
                    <p>Select a combo to begin</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h3 className="font-bold text-lg text-white mb-2">{selectedCombo.name}</h3>
                      <p className="text-sm text-gray-200 mb-4">{selectedCombo.description}</p>
                      
                      {selectedModifiers.length > 0 && (
                        <div className="space-y-1 text-sm">
                          {selectedModifiers.map(modId => {
                            const mod = Object.values(modifiers).flat().find((m: any) => m.id === modId)
                            return mod ? (
                              <div key={modId} className="flex justify-between text-gray-200">
                                <span>{(mod as any).name}</span>
                                {(mod as any).price > 0 && <span>+₹{(mod as any).price}</span>}
                              </div>
                            ) : null
                          })}
                        </div>
                      )}
                    </div>

                    <div className="mb-6">
                      <Label className="text-sm font-semibold mb-2 block">Quantity</Label>
                      <div className="flex items-center justify-center gap-4 p-3 bg-white/5 rounded-lg">
                        <Button size="sm" variant="outline" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="text-2xl font-bold text-white w-12 text-center">{quantity}</span>
                        <Button size="sm" variant="outline" onClick={() => setQuantity(quantity + 1)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg text-center mb-6">
                      <div className="text-sm opacity-90 mb-1">Total Price</div>
                      <div className="text-5xl font-bold">₹{calculateTotal()}</div>
                    </div>

                    <Button 
                      size="lg"
                      className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 h-14"
                      onClick={() => {
                        const order = {
                          id: `COMBO-${Date.now()}`,
                          combo: selectedCombo,
                          modifiers: selectedModifiers.map(modId => {
                            const mod = Object.values(modifiers).flat().find((m: any) => m.id === modId)
                            return mod
                          }),
                          quantity,
                          total: calculateTotal(),
                          timestamp: new Date()
                        }
                        setOrders([...orders, order])
                        setShowSuccess(true)
                        setTimeout(() => setShowSuccess(false), 3000)
                      }}
                    >
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Add to Order
                    </Button>
                    
                    {showSuccess && (
                      <div className="mt-4 p-3 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center">
                        <Check className="h-5 w-5 mx-auto mb-1" />
                        Order added successfully!
                      </div>
                    )}
                    
                    {orders.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-700">
                        <div className="text-sm text-gray-200 mb-2">Orders: {orders.length}</div>
                        <Button 
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => {
                            console.log('Orders:', orders)
                            alert(`Total ${orders.length} orders added. Total: ₹${orders.reduce((sum, o) => sum + o.total, 0)}`)
                          }}
                        >
                          View All Orders ({orders.length})
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
