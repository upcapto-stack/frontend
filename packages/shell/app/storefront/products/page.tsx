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
            <Button variant="ghost">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg text-white">Filters</h3>
                  <Button variant="ghost" size="sm">
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-semibold text-white mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <input type="range" min="0" max="10000" className="w-full" />
                    <div className="flex justify-between text-sm text-gray-200">
                      <span>₹0</span>
                      <span>₹10,000</span>
                    </div>
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="mb-6">
                  <h4 className="font-semibold text-white mb-3">Brand</h4>
                  <div className="space-y-2">
                    {filters.brands.map((brand) => (
                      <div key={brand} className="flex items-center gap-2">
                        <Checkbox id={brand} />
                        <Label htmlFor={brand} className="text-sm text-gray-200 cursor-pointer">
                          {brand}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div className="mb-6">
                  <h4 className="font-semibold text-white mb-3">Color</h4>
                  <div className="flex flex-wrap gap-2">
                    {filters.colors.map((color) => (
                      <Button key={color} variant="outline" size="sm">
                        {color}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Material Filter */}
                <div className="mb-6">
                  <h4 className="font-semibold text-white mb-3">Material</h4>
                  <div className="space-y-2">
                    {filters.materials.map((material) => (
                      <div key={material} className="flex items-center gap-2">
                        <Checkbox id={material} />
                        <Label htmlFor={material} className="text-sm text-gray-200 cursor-pointer">
                          {material}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
              <div className="text-gray-200">
                Showing {products.length} products
              </div>
              <div className="flex items-center gap-3">
                <select 
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/10 backdrop-blur-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <div className="flex gap-1 bg-white/10 p-1 rounded-lg">
                  <Button
                    variant={view === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setView('grid')}
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={view === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setView('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {products.map((product) => (
                <Card key={product.id} className="group hover:shadow-xl transition-all duration-300">
                  <Link href={`/storefront/products/${product.id}`}>
                    <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                      <div className="text-8xl">{product.image}</div>
                      <Badge className="absolute top-3 right-3 bg-green-600">{product.discount}% OFF</Badge>
                      <Button size="sm" className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-white mb-1 line-clamp-1">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold">{product.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-sm text-gray-300">({product.reviews})</span>
                      </div>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-xl font-bold">₹{product.price.toLocaleString()}</span>
                        <span className="text-sm text-gray-300 line-through">₹{product.comparePrice.toLocaleString()}</span>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600" onClick={(e) => {
                        e.preventDefault()
                        console.log('Add to cart')
                      }}>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
