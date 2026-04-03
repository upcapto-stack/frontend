'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Edit, Package, DollarSign, MapPin, Tag, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { apiRequest } from '@/lib/config/api-config'

interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  brand: string
  currentStock: number
  minStock: number
  maxStock: number
  unitPrice: number
  status: string
  location: string
  lastUpdated: string
}

export default function ViewInventoryItem() {
  const router = useRouter()
  const params = useParams()
  const itemId = params?.id != null ? String(params.id) : ''
  const [item, setItem] = useState<InventoryItem | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchItem()
  }, [itemId])

  const fetchItem = async () => {
    try {
      setIsLoading(true)
      
      // Try to get from API
      try {
        const data = await apiRequest<InventoryItem>(`/items/${itemId}`)
        setItem(data)
      } catch (error) {
        // Try to get from sessionStorage
        const storedItem = sessionStorage.getItem('viewItem')
        if (storedItem) {
          setItem(JSON.parse(storedItem))
        } else {
          alert('Item not found')
          router.back()
        }
      }
    } catch (error) {
      console.error('Error fetching item:', error)
      // Try sessionStorage as fallback
      const storedItem = sessionStorage.getItem('viewItem')
      if (storedItem) {
        setItem(JSON.parse(storedItem))
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Item not found</p>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </div>
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() => {
              sessionStorage.setItem('editItem', JSON.stringify(item))
              router.push(`/inventory/edit/${item.id}`)
            }}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
          >
            <Edit className="h-4 w-4" />
            Edit
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Package className="h-6 w-6" />
              {item.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-600">SKU</label>
                <p className="text-lg font-semibold">{item.sku}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Category</label>
                <p className="text-lg font-semibold">{item.category}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Brand</label>
                <p className="text-lg font-semibold">{item.brand}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Current Stock</label>
                <p className="text-lg font-semibold">{item.currentStock}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Min/Max Stock</label>
                <p className="text-lg font-semibold">{item.minStock} / {item.maxStock}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Unit Price</label>
                <p className="text-lg font-semibold">{formatCurrency(item.unitPrice)}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Status</label>
                <p className="text-lg font-semibold">{item.status.replace('-', ' ').toUpperCase()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Location</label>
                <p className="text-lg font-semibold">{item.location}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

