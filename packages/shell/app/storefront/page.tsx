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
              <Button variant="ghost" size="sm">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-red-600 text-white text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
              <Button variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">New Collection 2024</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              See the World in <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Perfect Clarity</span>
            </h1>
            <p className="text-xl text-gray-200 dark:text-gray-200 max-w-2xl mx-auto mb-8">
              Discover premium eyewear with advanced lens technology and trendy designs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8">
                Shop Now
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Book Eye Test
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/storefront/category/${category.id}`}>
              <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden">
                <CardContent className={`p-8 bg-gradient-to-br ${category.color} text-white text-center`}>
                  <div className="text-6xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                  <p className="text-sm opacity-90">{category.count} products</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Featured Products</h2>
          <Link href="/storefront/shop">
            <Button variant="outline">
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
              {/* Product Image */}
              <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                <div className="text-8xl">{product.image}</div>
                {product.badge && (
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-600 to-pink-600 text-white">
                    {product.badge}
                  </Badge>
                )}
                {product.discount > 0 && (
                  <Badge className="absolute top-3 right-3 bg-green-600 text-white">
                    -{product.discount}%
                  </Badge>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                  <Button size="sm" className="flex-1 bg-white/90 hover:bg-white text-gray-900">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button size="sm" variant="outline" className="bg-white/90 hover:bg-white">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="mb-2">
                  <h3 className="font-semibold text-white line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-white">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-300">({product.reviews})</span>
                  </div>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                  {product.comparePrice > product.price && (
                    <span className="text-sm text-gray-300 line-through">₹{product.comparePrice.toLocaleString()}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Truck className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
              <p className="opacity-90">On orders above ₹1,999</p>
            </div>
            <div>
              <Award className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">100% Authentic</h3>
              <p className="opacity-90">All products verified</p>
            </div>
            <div>
              <Package className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Easy Returns</h3>
              <p className="opacity-90">14-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Etelios Optical</h3>
              <p className="text-gray-200 text-sm">Premium eyewear for everyone</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-200">
                <li><Link href="/storefront/eyeglasses" className="hover:text-white">Eyeglasses</Link></li>
                <li><Link href="/storefront/sunglasses" className="hover:text-white">Sunglasses</Link></li>
                <li><Link href="/storefront/contact-lenses" className="hover:text-white">Contact Lenses</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-200">
                <li><Link href="/storefront/contact" className="hover:text-white">Contact Us</Link></li>
                <li><Link href="/storefront/shipping" className="hover:text-white">Shipping Info</Link></li>
                <li><Link href="/storefront/returns" className="hover:text-white">Returns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-sm text-gray-200 mb-3">Get updates on new arrivals</p>
              <div className="flex gap-2">
                <Input placeholder="Your email" className="bg-gray-800 border-gray-700" />
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600">Subscribe</Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-200">
            © 2024 Etelios Optical. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
