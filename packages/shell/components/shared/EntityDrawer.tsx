'use client'

import { useEffect } from 'react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { X, Save, Edit, Trash2, Phone, Info, Edit as EditIcon, Trash2 as TrashIcon, Phone as PhoneIcon, Info as InfoIcon } from 'lucide-react'

interface EntityDrawerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: React.ReactNode
  actions?: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  footer?: React.ReactNode
}

export default function EntityDrawer({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  actions,
  size = 'md',
  footer
}: EntityDrawerProps) {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl'
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 ${sizeClasses[size]} w-full bg-white/10 backdrop-blur-sm shadow-2xl z-50 transform transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            {subtitle && (
              <p className="text-sm text-gray-200 mt-1">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {actions}
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6" style={{ height: footer ? 'calc(100vh - 140px)' : 'calc(100vh - 80px)' }}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="absolute bottom-0 left-0 right-0 px-6 py-4 border-t border-white/20 bg-gray-50 dark:bg-gray-900">
            {footer}
          </div>
        )}
      </div>
    </>
  )
}

// Pre-built drawer components for common entities
export function ProductDrawer({ isOpen, onClose, product }: { isOpen: boolean; onClose: () => void; product: any }) {
  return (
    <EntityDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={product?.name || 'Product Details'}
      subtitle={product?.sku}
      actions={
        <>
          <Button size="sm" variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </>
      }
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      }
    >
      {product && (
        <div className="space-y-6">
          {/* Product Image */}
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg"></div>

          {/* Product Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-200">SKU</label>
              <p className="text-white mt-1">{product.sku}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-200">Category</label>
              <p className="text-white mt-1">{product.category}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-200">Price</label>
              <p className="text-2xl font-bold text-green-400 mt-1">₹{product.price}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-200">Stock</label>
              <p className="text-white mt-1">{product.stock} units</p>
            </div>
          </div>

          {/* Variants */}
          {product.variants > 0 && (
            <div>
              <label className="text-sm font-semibold text-gray-200 mb-2 block">
                Variants ({product.variants})
              </label>
              <div className="flex flex-wrap gap-2">
                {[...Array(Math.min(5, product.variants))].map((_, idx) => (
                  <Badge key={idx} variant="outline">Variant {idx + 1}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </EntityDrawer>
  )
}

export function OrderDrawer({ isOpen, onClose, order }: { isOpen: boolean; onClose: () => void; order: any }) {
  return (
    <EntityDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={order?.id || 'Order Details'}
      subtitle={`${order?.customer?.name} • ${order?.createdAt}`}
      size="lg"
      actions={
        <>
          <Badge className={
            order?.status === 'delivered' ? 'bg-green-100 text-green-700' :
            order?.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
            order?.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
            'bg-gray-100 text-gray-700'
          }>
            {order?.status}
          </Badge>
        </>
      }
      footer={
        <div className="flex justify-between">
          <Button variant="outline" className="text-red-400">
            <Trash2 className="h-4 w-4 mr-2" />
            Cancel Order
          </Button>
          <div className="flex gap-3">
            <Button variant="outline">Print Invoice</Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
              Update Status
            </Button>
          </div>
        </div>
      }
    >
      {order && (
        <div className="space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-200">Name</label>
                <p className="text-white mt-1">{order.customer.name}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-200">Email</label>
                <p className="text-white mt-1">{order.customer.email}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-200">Phone</label>
                <p className="text-white mt-1">{order.customer.phone}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-200">Address</label>
                <p className="text-white mt-1">{order.shippingAddress}</p>
              </div>
            </CardContent>
          </Card>

          {/* Order Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <label className="text-gray-200">Items</label>
                  <p className="font-semibold text-white">{order.items}</p>
                </div>
                <div>
                  <label className="text-gray-200">Channel</label>
                  <p className="font-semibold text-white">{order.channel}</p>
                </div>
                <div>
                  <label className="text-gray-200">Payment</label>
                  <p className="font-semibold text-white">{order.paymentMethod}</p>
                </div>
              </div>
              <div className="border-t border-white/20 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">Total Amount</span>
                  <span className="text-2xl font-bold text-green-400">₹{order.total.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </EntityDrawer>
  )
}

export function CustomerDrawer({ isOpen, onClose, customer }: { isOpen: boolean; onClose: () => void; customer: any }) {
  return (
    <EntityDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={customer?.name || 'Customer Details'}
      subtitle={`${customer?.id} • Member since ${customer?.joinedDate}`}
      actions={
        <>
          <Button size="sm" variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </>
      }
    >
      {customer && (
        <div className="space-y-6">
          {/* Customer Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-blue-400">{customer.totalOrders}</p>
                <p className="text-xs text-gray-200">Orders</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-green-400">₹{(customer.totalSpent / 1000).toFixed(1)}K</p>
                <p className="text-xs text-gray-200">Spent</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-yellow-600">{customer.loyaltyPoints}</p>
                <p className="text-xs text-gray-200">Points</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <div>
              <label className="text-sm font-semibold text-gray-200">Email</label>
              <p className="text-white mt-1">{customer.email}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-200">Phone</label>
              <p className="text-white mt-1">{customer.phone}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-200">Location</label>
              <p className="text-white mt-1">{customer.location}</p>
            </div>
          </div>

          {/* Segment & Tags */}
          <div>
            <label className="text-sm font-semibold text-gray-200 mb-2 block">Segment & Tags</label>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-purple-100 text-purple-700">{customer.segment}</Badge>
              {customer.tags?.map((tag: string, idx: number) => (
                <Badge key={idx} variant="outline">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      )}
    </EntityDrawer>
  )
}
