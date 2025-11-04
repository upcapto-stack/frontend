'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}