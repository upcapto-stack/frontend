'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card'
import { Button } from '../../../../components/ui/button'
import { Input } from '../../../../components/ui/input'
import { Badge } from '../../../../components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../../components/ui/select'
import {
  ShoppingCart,
  Plus,
  Trash2,
  Save,
  Send,
  ArrowLeft,
  Building2,
  Calendar,
  Package,
  DollarSign,
  FileText,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react'
import { procurementApi, PurchaseOrderItem } from '../../../../lib/procurement-api'

interface FormData {
  supplierId: string
  supplierName: string
  orderDate: string
  expectedDate: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  currency: string
  paymentTerms: number
  shippingTerms: string
  reference: string
  notes: string
}

interface FormItem {
  id: string
  productId: string
  productName: string
  productCode: string
  quantity: number
  unitPrice: number
  discountPercent: number
  taxRate: number
  lineTotal: number
}

export default function CreatePurchaseOrderPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const [formData, setFormData] = useState<FormData>({
    supplierId: '',
    supplierName: '',
    orderDate: new Date().toISOString().split('T')[0],
    expectedDate: '',
    priority: 'Medium',
    currency: 'INR',
    paymentTerms: 30,
    shippingTerms: '',
    reference: '',
    notes: ''
  })

  const [items, setItems] = useState<FormItem[]>([])
  const [newItem, setNewItem] = useState<Partial<FormItem>>({
    productId: '',
    productName: '',
    productCode: '',
    quantity: 1,
    unitPrice: 0,
    discountPercent: 0,
    taxRate: 18,
    lineTotal: 0
  })

  // Mock suppliers - in real app, fetch from API
  const suppliers = [
    { id: '1', name: 'OptiSupply India Pvt Ltd', email: 'contact@optisupply.com' },
    { id: '2', name: 'LensMax Corporation', email: 'orders@lensmax.com' },
    { id: '3', name: 'Global Accessories Ltd', email: 'info@globalacc.com' },
    { id: '4', name: 'Premium Eyewear Suppliers', email: 'sales@premiumeyewear.com' }
  ]

  // Mock products - in real app, fetch from API
  const products = [
    { id: '1', name: 'Ray-Ban Aviator Classic', code: 'RB-AV-001', price: 5000 },
    { id: '2', name: 'Oakley Sports Sunglasses', code: 'OK-SP-002', price: 3500 },
    { id: '3', name: 'Titan Metal Frame', code: 'TT-MF-003', price: 2500 },
    { id: '4', name: 'Specsavers Reading Glasses', code: 'SS-RG-004', price: 1500 }
  ]

  const calculateLineTotal = (item: Partial<FormItem>) => {
    const qty = item.quantity || 0
    const price = item.unitPrice || 0
    const discount = item.discountPercent || 0
    const taxRate = item.taxRate || 0
    
    const subtotal = qty * price
    const discountAmount = subtotal * (discount / 100)
    const afterDiscount = subtotal - discountAmount
    const taxAmount = afterDiscount * (taxRate / 100)
    const total = afterDiscount + taxAmount
    
    return total
  }

  const handleAddItem = () => {
    if (!newItem.productId || !newItem.productName || !newItem.quantity || !newItem.unitPrice) {
      setErrors({ ...errors, items: 'Please fill all required item fields' })
      return
    }

    const lineTotal = calculateLineTotal(newItem)
    
    const item: FormItem = {
      id: Date.now().toString(),
      productId: newItem.productId || '',
      productName: newItem.productName || '',
      productCode: newItem.productCode || '',
      quantity: newItem.quantity || 1,
      unitPrice: newItem.unitPrice || 0,
      discountPercent: newItem.discountPercent || 0,
      taxRate: newItem.taxRate || 18,
      lineTotal
    }

    setItems([...items, item])
    setNewItem({
      productId: '',
      productName: '',
      productCode: '',
      quantity: 1,
      unitPrice: 0,
      discountPercent: 0,
      taxRate: 18,
      lineTotal: 0
    })
    setErrors({ ...errors, items: '' })
  }

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const handleProductSelect = (productId: string) => {
    const product = products.find(p => p.id === productId)
    if (product) {
      setNewItem({
        ...newItem,
        productId: product.id,
        productName: product.name,
        productCode: product.code,
        unitPrice: product.price,
        lineTotal: calculateLineTotal({ ...newItem, productId: product.id, productName: product.name, productCode: product.code, unitPrice: product.price })
      })
    }
  }

  const handleItemFieldChange = (field: keyof FormItem, value: any) => {
    const updated = { ...newItem, [field]: value }
    updated.lineTotal = calculateLineTotal(updated)
    setNewItem(updated)
  }

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => {
      const itemSubtotal = item.quantity * item.unitPrice
      return sum + itemSubtotal
    }, 0)

    const totalDiscount = items.reduce((sum, item) => {
      const itemSubtotal = item.quantity * item.unitPrice
      return sum + (itemSubtotal * (item.discountPercent / 100))
    }, 0)

    const afterDiscount = subtotal - totalDiscount

    const totalTax = items.reduce((sum, item) => {
      const itemSubtotal = item.quantity * item.unitPrice
      const itemDiscount = itemSubtotal * (item.discountPercent / 100)
      const itemAfterDiscount = itemSubtotal - itemDiscount
      return sum + (itemAfterDiscount * (item.taxRate / 100))
    }, 0)

    const total = afterDiscount + totalTax

    return {
      subtotal,
      totalDiscount,
      totalTax,
      total
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.supplierId) {
      newErrors.supplierId = 'Supplier is required'
    }
    if (!formData.orderDate) {
      newErrors.orderDate = 'Order date is required'
    }
    if (!formData.expectedDate) {
      newErrors.expectedDate = 'Expected date is required'
    }
    if (items.length === 0) {
      newErrors.items = 'At least one item is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = async () => {
    if (!validateForm()) return

    try {
      setLoading(true)
      const totals = calculateTotals()
      
      const purchaseOrderData = {
        supplierId: formData.supplierId,
        orderDate: formData.orderDate,
        expectedDate: formData.expectedDate,
        status: 'Draft' as const,
        priority: formData.priority,
        currency: formData.currency,
        paymentTerms: formData.paymentTerms,
        shippingTerms: formData.shippingTerms,
        reference: formData.reference,
        notes: formData.notes,
        subtotal: totals.subtotal,
        discountAmount: totals.totalDiscount,
        taxAmount: totals.totalTax,
        totalAmount: totals.total,
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discountPercent: item.discountPercent,
          taxRate: item.taxRate,
          lineTotal: item.lineTotal
        }))
      }

      await procurementApi.createPurchaseOrder(purchaseOrderData as unknown as Parameters<typeof procurementApi.createPurchaseOrder>[0])
      router.push('/procurement/purchase-orders')
    } catch (error) {
      console.error('Error creating purchase order:', error)
      alert('Failed to create purchase order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async () => {
    if (!validateForm()) return

    try {
      setLoading(true)
      const totals = calculateTotals()
      
      const purchaseOrderData = {
        supplierId: formData.supplierId,
        orderDate: formData.orderDate,
        expectedDate: formData.expectedDate,
        status: 'Pending' as const,
        priority: formData.priority,
        currency: formData.currency,
        paymentTerms: formData.paymentTerms,
        shippingTerms: formData.shippingTerms,
        reference: formData.reference,
        notes: formData.notes,
        subtotal: totals.subtotal,
        discountAmount: totals.totalDiscount,
        taxAmount: totals.totalTax,
        totalAmount: totals.total,
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discountPercent: item.discountPercent,
          taxRate: item.taxRate,
          lineTotal: item.lineTotal
        }))
      }

      await procurementApi.createPurchaseOrder(purchaseOrderData as unknown as Parameters<typeof procurementApi.createPurchaseOrder>[0])
      router.push('/procurement/purchase-orders')
    } catch (error) {
      console.error('Error creating purchase order:', error)
      alert('Failed to create purchase order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const totals = calculateTotals()

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="border-gray-300 dark:border-gray-600"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent flex items-center">
              <ShoppingCart className="w-8 h-8 mr-3 text-blue-600 dark:text-blue-400" />
              Create Purchase Order
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-200 text-lg">
            Create a new purchase order for procurement
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Supplier Information */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  Supplier Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Supplier <span className="text-red-500">*</span>
                  </label>
                  <Select
                    value={formData.supplierId}
                    onValueChange={(value) => {
                      const supplier = suppliers.find(s => s.id === value)
                      setFormData({
                        ...formData,
                        supplierId: value,
                        supplierName: supplier?.name || ''
                      })
                      setErrors({ ...errors, supplierId: '' })
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map(supplier => (
                        <SelectItem key={supplier.id} value={supplier.id}>
                          {supplier.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.supplierId && (
                    <p className="text-sm text-red-500 mt-1">{errors.supplierId}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Order Date <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="date"
                      value={formData.orderDate}
                      onChange={(e) => {
                        setFormData({ ...formData, orderDate: e.target.value })
                        setErrors({ ...errors, orderDate: '' })
                      }}
                    />
                    {errors.orderDate && (
                      <p className="text-sm text-red-500 mt-1">{errors.orderDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Expected Date <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="date"
                      value={formData.expectedDate}
                      onChange={(e) => {
                        setFormData({ ...formData, expectedDate: e.target.value })
                        setErrors({ ...errors, expectedDate: '' })
                      }}
                      min={formData.orderDate}
                    />
                    {errors.expectedDate && (
                      <p className="text-sm text-red-500 mt-1">{errors.expectedDate}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Priority
                    </label>
                    <Select
                      value={formData.priority}
                      onValueChange={(value: 'Low' | 'Medium' | 'High' | 'Critical') => {
                        setFormData({ ...formData, priority: value })
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Currency
                    </label>
                    <Select
                      value={formData.currency}
                      onValueChange={(value) => {
                        setFormData({ ...formData, currency: value })
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Payment Terms (Days)
                    </label>
                    <Input
                      type="number"
                      value={formData.paymentTerms}
                      onChange={(e) => {
                        setFormData({ ...formData, paymentTerms: parseInt(e.target.value) || 30 })
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Reference
                    </label>
                    <Input
                      value={formData.reference}
                      onChange={(e) => {
                        setFormData({ ...formData, reference: e.target.value })
                      }}
                      placeholder="Optional reference"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => {
                      setFormData({ ...formData, notes: e.target.value })
                    }}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Additional notes..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Items */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  Order Items
                  {items.length > 0 && (
                    <Badge variant="outline" className="ml-2">
                      {items.length} item{items.length !== 1 ? 's' : ''}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {errors.items && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                    <p className="text-sm text-red-600 dark:text-red-400">{errors.items}</p>
                  </div>
                )}

                {/* Existing Items */}
                {items.length > 0 && (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{item.productName}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Code: {item.productCode}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Quantity</p>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{item.quantity}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Unit Price</p>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {formData.currency || '₹'}{item.unitPrice.toLocaleString('en-IN')}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Total</p>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {formData.currency || '₹'}{item.lineTotal.toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add New Item */}
                <div className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Add Item</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Product
                      </label>
                      <Select
                        value={newItem.productId || ''}
                        onValueChange={handleProductSelect}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select product" />
                        </SelectTrigger>
                        <SelectContent>
                          {products.map(product => (
                            <SelectItem key={product.id} value={product.id}>
                              {product.name} ({product.code}) - {formData.currency || '₹'}{product.price.toLocaleString('en-IN')}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Quantity
                        </label>
                        <Input
                          type="number"
                          min="1"
                          value={newItem.quantity || ''}
                          onChange={(e) => handleItemFieldChange('quantity', parseInt(e.target.value) || 1)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Unit Price
                        </label>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={newItem.unitPrice || ''}
                          onChange={(e) => handleItemFieldChange('unitPrice', parseFloat(e.target.value) || 0)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Discount %
                        </label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={newItem.discountPercent || ''}
                          onChange={(e) => handleItemFieldChange('discountPercent', parseFloat(e.target.value) || 0)}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Tax Rate %
                        </label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={newItem.taxRate || ''}
                          onChange={(e) => handleItemFieldChange('taxRate', parseFloat(e.target.value) || 18)}
                        />
                      </div>
                    </div>

                    <Button
                      onClick={handleAddItem}
                      className="w-full"
                      variant="outline"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Item
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.currency || '₹'}{totals.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Discount</span>
                    <span className="font-medium text-green-600 dark:text-green-400">
                      -{formData.currency || '₹'}{totals.totalDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Tax</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.currency || '₹'}{totals.totalTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between">
                    <span className="font-semibold text-gray-900 dark:text-white">Total</span>
                    <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
                      {formData.currency || '₹'}{totals.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                  <Button
                    onClick={handleSaveDraft}
                    variant="outline"
                    className="w-full border-gray-300 dark:border-gray-600"
                    disabled={loading}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save as Draft
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
                    disabled={loading}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {loading ? 'Creating...' : 'Create & Submit'}
                  </Button>
                </div>

                {items.length === 0 && (
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
                    <p className="text-sm text-yellow-600 dark:text-yellow-400 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      Add at least one item to create the order
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}






