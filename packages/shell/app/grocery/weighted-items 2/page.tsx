'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { Scale, Printer, Plus, Minus, Save, RotateCcw, Calculator, Plus as PlusIcon, Minus as MinusIcon, Calculator as CalculatorIcon } from 'lucide-react'

export default function WeightedItemsPage() {
  const [grossWeight, setGrossWeight] = useState(0)
  const [tareWeight, setTareWeight] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  const products = [
    { id: 1, name: 'Tomatoes', pricePerKg: 45, image: '🍅', unit: 'kg' },
    { id: 2, name: 'Potatoes', pricePerKg: 30, image: '🥔', unit: 'kg' },
    { id: 3, name: 'Apples', pricePerKg: 120, image: '🍎', unit: 'kg' },
    { id: 4, name: 'Bananas', pricePerKg: 50, image: '🍌', unit: 'kg' },
    { id: 5, name: 'Onions', pricePerKg: 35, image: '🧅', unit: 'kg' }
  ]

  const netWeight = Math.max(0, grossWeight - tareWeight)
  const totalPrice = selectedProduct ? netWeight * selectedProduct.pricePerKg : 0

  const printLabel = () => {
    console.log('Printing label...', {
      product: selectedProduct?.name,
      netWeight,
      pricePerKg: selectedProduct?.pricePerKg,
      totalPrice
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-3">
            <Scale className="h-10 w-10 text-green-400" />
            Fruits & Vegetables - Weighted Items
          </h1>
          <p className="text-gray-200 mt-2">Dynamic pricing with tare weight calculation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Product Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select Product</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <Card 
                      key={product.id}
                      className={`cursor-pointer transition-all ${
                        selectedProduct?.id === product.id 
                          ? 'ring-2 ring-green-600 shadow-xl' 
                          : 'hover:shadow-lg'
                      }`}
                      onClick={() => setSelectedProduct(product)}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="text-6xl mb-3">{product.image}</div>
                        <h3 className="font-semibold text-white mb-1">{product.name}</h3>
                        <p className="text-lg font-bold text-green-400">₹{product.pricePerKg}/{product.unit}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weight Calculator */}
          <div>
            <Card className="sticky top-6">
              <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
                <CardTitle>Weight Calculator</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {selectedProduct && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                    <div className="text-4xl mb-2">{selectedProduct.image}</div>
                    <h3 className="font-bold text-white">{selectedProduct.name}</h3>
                    <p className="text-green-400 font-semibold">₹{selectedProduct.pricePerKg}/kg</p>
                  </div>
                )}

                <div>
                  <label className="text-sm font-semibold text-gray-200 block mb-2">
                    Gross Weight (with container)
                  </label>
                  <div className="flex items-center gap-3">
                    <Input
                      type="number"
                      step="0.01"
                      value={grossWeight}
                      onChange={(e) => setGrossWeight(parseFloat(e.target.value) || 0)}
                      className="text-2xl font-bold text-center"
                    />
                    <span className="text-lg font-semibold text-gray-200">kg</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-200 block mb-2">
                    Tare Weight (container only)
                  </label>
                  <div className="flex items-center gap-3">
                    <Input
                      type="number"
                      step="0.01"
                      value={tareWeight}
                      onChange={(e) => setTareWeight(parseFloat(e.target.value) || 0)}
                      className="text-2xl font-bold text-center"
                    />
                    <span className="text-lg font-semibold text-gray-200">kg</span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" onClick={() => setTareWeight(0.05)}>50g</Button>
                    <Button size="sm" variant="outline" onClick={() => setTareWeight(0.1)}>100g</Button>
                    <Button size="sm" variant="outline" onClick={() => setTareWeight(0.15)}>150g</Button>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-sm text-gray-200 mb-1">Net Weight</div>
                  <div className="text-4xl font-bold text-blue-400">{netWeight.toFixed(3)} kg</div>
                </div>

                <div className="p-6 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg text-center">
                  <div className="text-sm opacity-90 mb-1">Total Price</div>
                  <div className="text-5xl font-bold">₹{totalPrice.toFixed(2)}</div>
                </div>

                <div className="space-y-2">
                  <Button 
                    className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 to-purple-600"
                    onClick={printLabel}
                    disabled={!selectedProduct || netWeight === 0}
                  >
                    <Printer className="h-5 w-5 mr-2" />
                    Print Label
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      setGrossWeight(0)
                      setTareWeight(0)
                      setSelectedProduct(null)
                    }}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
