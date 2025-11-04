'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Badge } from '../../components/ui/badge'
import { Search, ShoppingCart, Heart, User, Star, TrendingUp, Package, Truck, Award, ChevronRight, Eye, Home, Info, Eye as EyeIcon, Search as SearchIcon, User as UserIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, Star as StarIcon, Award as AwardIcon, Heart as HeartIcon, ChevronRight as ChevronRightIcon, Home as HomeIcon, Info as InfoIcon } from 'lucide-react'

export default function StorefrontHomePage() {
  const [cartCount, setCartCount] = useState(0)

  const featuredProducts = [
    { id: 1, name: 'Aviator Classic Sunglasses', price: 2999, comparePrice: 3999, rating: 4.8, reviews: 234, image: '🕶️', badge: 'Bestseller', discount: 25 },
    { id: 2, name: 'Wayfarer Black Frame', price: 1999, comparePrice: 2499, rating: 4.6, reviews: 456, image: '👓', badge: 'New Arrival', discount: 20 },
    { id: 3, name: 'Round Metal Frame', price: 1499, comparePrice: 1999, rating: 4.5, reviews: 189, image: '👓', badge: 'Trending', discount: 25 },
    { id: 4, name: 'Cat Eye Designer Frame', price: 3499, comparePrice: 4499, rating: 4.9, reviews: 345, image: '👓', badge: 'Premium', discount: 22 },
    { id: 5, name: 'Sport Sunglasses', price: 2499, comparePrice: 3199, rating: 4.7, reviews: 123, image: '🕶️', badge: 'Hot Deal', discount: 22 },
    { id: 6, name: 'Polarized Aviator', price: 3999, comparePrice: 5499, rating: 4.8, reviews: 567, image: '🕶️', badge: 'Bestseller', discount: 27 }
  ]

  const categories = [
    { id: 1, name: 'Eyeglasses', count: 456, icon: '👓', color: 'from-blue-500 to-blue-600' },
    { id: 2, name: 'Sunglasses', count: 332, icon: '🕶️', color: 'from-orange-500 to-orange-600' },
    { id: 3, name: 'Contact Lenses', count: 289, icon: '👁️', color: 'from-purple-500 to-purple-600' },
    { id: 4, name: 'Accessories', count: 170, icon: '📦', color: 'from-green-500 to-green-600' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-2xl">
                  👓
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Etelios Optical</h1>
                  <p className="text-xs text-gray-200">Premium Eyewear</p>
                </div>
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link href="/storefront/shop" className="text-gray-200 hover:text-blue-400 dark:hover:text-blue-400 font-medium transition-colors">Shop</Link>
                <Link href="/storefront/offers" className="text-gray-200 hover:text-blue-400 dark:hover:text-blue-400 font-medium transition-colors">Offers</Link>
                <Link href="/storefront/about" className="text-gray-200 hover:text-blue-400 dark:hover:text-blue-400 font-medium transition-colors">About</Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/storefront/cart" className="relative">
                <ShoppingCart className="h-6 w-6 text-gray-200 hover:text-blue-400" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link href="/auth/login">
                <Button variant="outline" className="border-white/20 text-gray-200 hover:bg-white/10">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Premium Eyewear Collection
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Discover stylish frames that match your personality
            </p>
            <Link href="/storefront/products">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                Shop Now <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white/50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">Shop by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/storefront/products?category=${category.name}`}>
                <Card className="bg-gradient-to-br ${category.color} p-6 text-center hover:scale-105 transition-transform cursor-pointer">
                  <CardContent className="p-0">
                    <div className="text-4xl mb-2">{category.icon}</div>
                    <h4 className="font-semibold text-white">{category.name}</h4>
                    <p className="text-sm text-white/80">{category.count} items</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Featured Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-6xl">
                      {product.image}
                    </div>
                    <Badge className="absolute top-2 left-2 bg-red-500">{product.badge}</Badge>
                    <div className="absolute top-2 right-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{product.name}</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">₹{product.price}</p>
                      <p className="text-sm text-gray-500 line-through">₹{product.comparePrice}</p>
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}