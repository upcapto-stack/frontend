'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, Truck, CheckCircle, Clock, XCircle, MapPin, Calendar, Download, RotateCcw, Eye, Star, X, Info, Check, X as XIcon, Eye as EyeIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, MapPin as MapPinIcon, Star as StarIcon, Info as InfoIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function CustomerOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const orders = [
    {
      id: 'ORD-2024-001234',
      date: '2024-10-11',
      status: 'delivered',
      items: 2,
      total: 7897,
      deliveredDate: '2024-10-13',
      products: [
        { name: 'Aviator Sunglasses', qty: 1, price: 2999, image: '🕶️' },
        { name: 'Cleaning Kit', qty: 2, price: 2449, image: '📦' }
      ],
      trackingNumber: 'TRK123456789',
      canReturn: true
    },
    {
      id: 'ORD-2024-001200',
      date: '2024-10-09',
      status: 'shipped',
      items: 1,
      total: 4599,
      expectedDate: '2024-10-12',
      products: [
        { name: 'Wayfarer Black Frame', qty: 1, price: 4599, image: '👓' }
      ],
      trackingNumber: 'TRK123456790',
      canTrack: true
    },
    {
      id: 'ORD-2024-001180',
      date: '2024-10-05',
      status: 'processing',
      items: 3,
      total: 12499,
      expectedDate: '2024-10-10',
      products: [
        { name: 'Cat Eye Frame', qty: 2, price: 6998, image: '👓' },
        { name: 'Sport Sunglasses', qty: 1, price: 5501, image: '🕶️' }
      ]
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      shipped: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      processing: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      delivered: <CheckCircle className="h-8 w-8 text-green-400" />,
      shipped: <Truck className="h-8 w-8 text-blue-400" />,
      processing: <Clock className="h-8 w-8 text-yellow-600" />,
      cancelled: <XCircle className="h-8 w-8 text-red-400" />
    }
    return icons[status as keyof typeof icons]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
          <Package className="h-8 w-8 text-blue-400" />
          My Orders
        </h1>
        <p className="text-gray-200 mt-2">Track and manage your orders</p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="shipped">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          <div className="space-y-6">
            {orders.filter(order => activeTab === 'all' || order.status === activeTab).map((order) => (
              <Card key={order.id} className="bg-white/10 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  {/* Order Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 pb-6 border-b border-white/20">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(order.status)}
                      <div>
                        <h3 className="text-xl font-bold text-white">{order.id}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1 text-sm text-gray-200">
                            <Calendar className="h-4 w-4" />
                            <span>Ordered on {order.date}</span>
                          </div>
                          {getStatusBadge(order.status)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-200">Total Amount</p>
                      <p className="text-3xl font-bold text-white">₹{order.total.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Products */}
                  <div className="space-y-3 mb-6">
                    {order.products.map((product, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
                        <div className="h-16 w-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-600 dark:to-gray-500 rounded-lg flex items-center justify-center text-3xl">
                          {product.image}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{product.name}</h4>
                          <p className="text-sm text-gray-200">Qty: {product.qty} × ₹{product.price.toLocaleString()}</p>
                        </div>
                        <p className="font-bold text-white">₹{(product.qty * product.price).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tracking/Delivery Info */}
                  {order.status === 'shipped' && order.trackingNumber && (
                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Truck className="h-5 w-5 text-blue-400" />
                          <span className="font-semibold text-white">Out for Delivery</span>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Expected: {order.expectedDate}</Badge>
                      </div>
                      <p className="text-sm text-gray-200">Tracking: <span className="font-mono font-semibold">{order.trackingNumber}</span></p>
                    </div>
                  )}

                  {order.status === 'delivered' && order.deliveredDate && (
                    <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                        <span className="font-semibold text-white">Delivered on {order.deliveredDate}</span>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    {order.trackingNumber && (
                      <Button variant="outline">
                        <MapPin className="h-4 w-4 mr-2" />
                        Track Order
                      </Button>
                    )}
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Invoice
                    </Button>
                    {order.canReturn && (
                      <Button variant="outline" className="text-orange-400">
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Return/Exchange
                      </Button>
                    )}
                    {order.status === 'delivered' && (
                      <Button variant="outline" className="text-yellow-600">
                        <Star className="h-4 w-4 mr-2" />
                        Write Review
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
