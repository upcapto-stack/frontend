'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { Checkbox } from '../../../components/ui/checkbox'
import { Label } from '../../../components/ui/label'
import { Search, SlidersHorizontal, Grid3x3, List, Star, ShoppingCart, Heart, ChevronDown, X, Eye, Filter, X as XIcon, Eye as EyeIcon, Search as SearchIcon, Filter as FilterIcon, ShoppingCart as ShoppingCartIcon, Star as StarIcon, Heart as HeartIcon, ChevronDown as ChevronDownIcon, Check } from 'lucide-react'

export default function ProductListingPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('popular')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    category: [],
    brand: [],
    color: [],
    material: []
  })

  const products = Array(12).fill(null).map((_, idx) => ({
    id: idx + 1,
    name: `Premium Eyewear ${idx + 1}`,
    price: 1999 + (idx * 500),
    comparePrice: 2999 + (idx * 500),
    rating: 4.5 + (Math.random() * 0.5),
    reviews: 100 + (idx * 50),
    image: idx % 2 === 0 ? '👓' : '🕶️',
    discount: 20 + (idx * 2),
    inStock: true,
    brand: ['Ray-Ban', 'Oakley', 'Prada'][idx % 3]
  }))

  const filters = {
    brands: ['Ray-Ban', 'Oakley', 'Prada', 'Gucci', 'Versace'],
    colors: ['Black', 'Brown', 'Blue', 'Gold', 'Silver'],
    materials: ['Metal', 'Acetate', 'Titanium', 'Plastic'],
    shapes: ['Round', 'Square', 'Aviator', 'Cat Eye', 'Wayfarer']
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Simple Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/storefront" className="text-2xl">👓</Link>
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
                <Input
                  placeholder="Search products..."
                  className="pl-10 bg-white/10 border-0"
                />
              </div>
            </div>
            <Link href="/storefront/cart" className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-200 hover:text-blue-400" />
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 sticky top-20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white">Filters</h3>
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                    Clear
                  </Button>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-white mb-2 block">Brand</Label>
                    {filters.brands.map((brand) => (
                      <div key={brand} className="flex items-center space-x-2 mb-2">
                        <Checkbox id={brand} />
                        <Label htmlFor={brand} className="text-gray-300 text-sm">{brand}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button
                  variant={view === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('grid')}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={view === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {products.map((product) => (
                <Card key={product.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:shadow-lg transition-shadow">
                  <CardContent className={view === 'grid' ? 'p-4' : 'p-6'}>
                    <div className={view === 'grid' ? 'mb-4' : 'flex gap-4'}>
                      <div className={`${view === 'grid' ? 'aspect-square' : 'w-32 h-32'} bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-4xl`}>
                        {product.image}
                      </div>
                      <div className={view === 'grid' ? '' : 'flex-1'}>
                        <h3 className="font-semibold text-white mb-2">{product.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <span className="text-sm text-gray-300">({product.reviews})</span>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <p className="text-lg font-bold text-white">₹{product.price}</p>
                            <p className="text-sm text-gray-400 line-through">₹{product.comparePrice}</p>
                          </div>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}