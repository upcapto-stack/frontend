'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '../../../../components/ui/card'
import { Button } from '../../../../components/ui/button'
import { Badge } from '../../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../../components/ui/tabs'
import { Star, ShoppingCart, Heart, Share2, Truck, RotateCcw, Shield, Plus, Minus, Check, ChevronLeft, Key, Info, Plus as PlusIcon, Minus as MinusIcon, ShoppingCart as ShoppingCartIcon, Shield as ShieldIcon, Key as KeyIcon, Star as StarIcon, Heart as HeartIcon, ChevronLeft as ChevronLeftIcon, Info as InfoIcon, Check as CheckIcon, Save, Share } from 'lucide-react'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: productId } = use(params)
  const [selectedVariant, setSelectedVariant] = useState('gold')
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  // Mock product data
  const product = {
    id: productId,
    name: 'Aviator Classic Sunglasses',
    sku: 'SUN-AVI-001',
    price: 2999,
    comparePrice: 3999,
    discount: 25,
    rating: 4.8,
    reviews: 234,
    inStock: true,
    stock: 45,
    description: 'Classic aviator sunglasses with premium polarized lenses. Perfect for style and eye protection.',
    features: [
      'UV400 Protection',
      'Polarized Lenses',
      'Metal Frame',
      'Spring Hinges',
      'Includes Case & Cloth'
    ],
    specifications: {
      'Frame Material': 'Metal',
      'Lens Material': 'Polycarbonate',
      'Frame Width': '140mm',
      'Lens Width': '58mm',
      'Bridge Width': '14mm',
      'Temple Length': '135mm',
      'Weight': '28g'
    },
    variants: [
      { id: 'gold', name: 'Gold Frame', available: true },
      { id: 'silver', name: 'Silver Frame', available: true },
      { id: 'black', name: 'Black Frame', available: true },
      { id: 'rose-gold', name: 'Rose Gold Frame', available: false }
    ],
    images: ['🕶️', '👓', '📦', '✨']
  }

  const reviews = [
    { id: 1, user: 'Rajesh K.', rating: 5, comment: 'Excellent quality! Worth every penny.', date: '2024-10-05', verified: true },
    { id: 2, user: 'Priya S.', rating: 4, comment: 'Good product, fast delivery.', date: '2024-10-03', verified: true },
    { id: 3, user: 'Amit P.', rating: 5, comment: 'Love the design and fit.', date: '2024-09-28', verified: true }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/storefront/products" className="flex items-center gap-2 text-gray-200 hover:text-blue-400">
            <ChevronLeft className="h-5 w-5" />
            Back to Products
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center mb-4">
              <div className="text-9xl">{product.images[selectedImage]}</div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square bg-white/10 rounded-lg flex items-center justify-center text-4xl border-2 transition-all ${
                    selectedImage === idx ? 'border-blue-600' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  {img}
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <Badge className="bg-green-600 text-white mb-2">In Stock</Badge>
              <h1 className="text-4xl font-bold text-white mb-2">{product.name}</h1>
              <p className="text-gray-200">SKU: {product.sku}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className={`h-5 w-5 ${idx < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="font-semibold text-white">{product.rating}</span>
              <Link href="#reviews" className="text-blue-400 hover:underline">({product.reviews} reviews)</Link>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                <span className="text-2xl text-gray-300 line-through">₹{product.comparePrice.toLocaleString()}</span>
                <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white text-lg px-3 py-1">
                  {product.discount}% OFF
                </Badge>
              </div>
              <p className="text-sm text-green-400 mt-2">Save ₹{(product.comparePrice - product.price).toLocaleString()}</p>
            </div>

            {/* Variants */}
            <div className="mb-6">
              <h3 className="font-semibold text-white mb-3">Select Color</h3>
              <div className="flex gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => variant.available && setSelectedVariant(variant.id)}
                    disabled={!variant.available}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      selectedVariant === variant.id 
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                        : variant.available 
                        ? 'border-gray-300 hover:border-gray-400' 
                        : 'border-gray-200 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    {variant.name}
                    {!variant.available && <div className="text-xs text-red-400">Out of Stock</div>}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="font-semibold text-white mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-white/30 rounded-lg">
                  <Button variant="ghost" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-6 py-2 font-bold text-white">{quantity}</span>
                  <Button variant="ghost" size="sm" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-gray-200">({product.stock} available)</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <Button size="lg" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 text-lg">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="h-14">
                <Heart className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Truck className="h-6 w-6 text-blue-400" />
                <div>
                  <p className="font-semibold text-white">Free Shipping</p>
                  <p className="text-xs text-gray-200">On orders above ₹1,999</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <RotateCcw className="h-6 w-6 text-green-400" />
                <div>
                  <p className="font-semibold text-white">Easy Returns</p>
                  <p className="text-xs text-gray-200">14-day return policy</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <Shield className="h-6 w-6 text-purple-400" />
                <div>
                  <p className="font-semibold text-white">Warranty</p>
                  <p className="text-xs text-gray-200">1 year manufacturer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-gray-200 mb-6">{product.description}</p>
                  <h3 className="font-semibold text-lg mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-200">
                        <Check className="h-5 w-5 text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="font-semibold text-gray-200">{key}</span>
                        <span className="text-white">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-5xl font-bold text-white">{product.rating}</div>
                      <div>
                        <div className="flex items-center gap-1 mb-1">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className={`h-5 w-5 ${idx < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                          ))}
                        </div>
                        <p className="text-gray-200">{product.reviews} reviews</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-white/20 pb-6 last:border-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                              {review.user[0]}
                            </div>
                            <div>
                              <p className="font-semibold text-white">{review.user}</p>
                              {review.verified && (
                                <Badge variant="outline" className="text-xs">
                                  <Check className="h-3 w-3 mr-1" />
                                  Verified Purchase
                                </Badge>
                              )}
                            </div>
                          </div>
                          <span className="text-sm text-gray-300">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className={`h-4 w-4 ${idx < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                          ))}
                        </div>
                        <p className="text-gray-200">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
