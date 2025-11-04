'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { 
  Package, 
  Plus, 
  Search, 
  Download, 
  RefreshCw, 
  Eye, 
  Edit, 
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Filter,
  Settings,
  ShoppingCart,
  DollarSign,
  Warehouse,
  ArrowLeft,
  ArrowRight,
  Building2,
  Truck,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  minStock: number
  maxStock: number
  price: number
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
  location: string
  supplier: string
  agingDays?: number
  slowMoving?: boolean
  deadStock?: boolean
}

interface Store {
  id: string
  name: string
  code: string
  address: string
}

interface TransferRecommendation {
  id: string
  fromStore: string
  toStore: string
  items: string[]
  reason: string
  priority: 'High' | 'Medium' | 'Low'
  notes: string
}

export default function InventoryManagementDashboard() {
  const [activeTab, setActiveTab] = useState('aging')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [showTransferDialog, setShowTransferDialog] = useState(false)
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [transferRecommendations, setTransferRecommendations] = useState<TransferRecommendation[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for transfer order
  const [transferOrder, setTransferOrder] = useState({
    fromStore: '',
    toStore: '',
    items: [] as string[],
    reason: '',
    priority: 'Medium' as 'High' | 'Medium' | 'Low',
    notes: ''
  })

  useEffect(() => {
    loadInventoryData()
    loadStores()
    loadTransferRecommendations()
  }, [])

  const loadInventoryData = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockInventory: InventoryItem[] = [
        {
          id: '1',
          sku: 'LAP001',
          name: 'Dell Laptop XPS 13',
          category: 'Electronics',
          stock: 45,
          minStock: 10,
          maxStock: 100,
          price: 65000,
          status: 'In Stock',
          location: 'Store A',
          supplier: 'Tech Solutions Ltd',
          agingDays: 15,
          slowMoving: false,
          deadStock: false
        },
        {
          id: '2',
          sku: 'CHR001',
          name: 'Office Chair',
          category: 'Furniture',
          stock: 120,
          minStock: 20,
          maxStock: 200,
          price: 8000,
          status: 'In Stock',
          location: 'Store B',
          supplier: 'Furniture World',
          agingDays: 45,
          slowMoving: true,
          deadStock: false
        },
        {
          id: '3',
          sku: 'PRN001',
          name: 'HP Printer LaserJet',
          category: 'Electronics',
          stock: 25,
          minStock: 5,
          maxStock: 50,
          price: 15000,
          status: 'In Stock',
          location: 'Store A',
          supplier: 'Office Supplies Co',
          agingDays: 90,
          slowMoving: true,
          deadStock: false
        },
        {
          id: '4',
          sku: 'MON001',
          name: 'Samsung Monitor 24"',
          category: 'Electronics',
          stock: 80,
          minStock: 15,
          maxStock: 150,
          price: 25000,
          status: 'In Stock',
          location: 'Store A',
          supplier: 'Tech Solutions Ltd',
          agingDays: 120,
          slowMoving: true,
          deadStock: true
        },
        {
          id: '5',
          sku: 'DES001',
          name: 'Wooden Desk',
          category: 'Furniture',
          stock: 200,
          minStock: 50,
          maxStock: 300,
          price: 12000,
          status: 'In Stock',
          location: 'Store B',
          supplier: 'Furniture World',
          agingDays: 180,
          slowMoving: true,
          deadStock: true
        },
        {
          id: '6',
          sku: 'KEY001',
          name: 'Mechanical Keyboard',
          category: 'Electronics',
          stock: 0,
          minStock: 10,
          maxStock: 50,
          price: 2000,
          status: 'Out of Stock',
          location: 'Store A',
          supplier: 'Tech Solutions Ltd',
          agingDays: 0,
          slowMoving: false,
          deadStock: false
        },
        {
          id: '7',
          sku: 'MOU001',
          name: 'Wireless Mouse',
          category: 'Electronics',
          stock: 5,
          minStock: 20,
          maxStock: 100,
          price: 500,
          status: 'Low Stock',
          location: 'Store A',
          supplier: 'Tech Solutions Ltd',
          agingDays: 30,
          slowMoving: false,
          deadStock: false
        }
      ]
      setInventoryItems(mockInventory)
    } catch (error) {
      console.error('Error loading inventory:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadStores = async () => {
    try {
      // Mock data - replace with actual API call
      const mockStores: Store[] = [
        {
          id: 'STORE001',
          name: 'Store A - Mumbai',
          code: 'MUM',
          address: '123 Business St, Mumbai, Maharashtra'
        },
        {
          id: 'STORE002',
          name: 'Store B - Delhi',
          code: 'DEL',
          address: '456 Commerce Ave, Delhi, Delhi'
        },
        {
          id: 'STORE003',
          name: 'Store C - Bangalore',
          code: 'BLR',
          address: '789 Trade St, Bangalore, Karnataka'
        }
      ]
      setStores(mockStores)
    } catch (error) {
      console.error('Error loading stores:', error)
    }
  }

  const loadTransferRecommendations = async () => {
    try {
      // Mock data - replace with actual API call
      const mockRecommendations: TransferRecommendation[] = [
        {
          id: '1',
          fromStore: 'Store A',
          toStore: 'Store B',
          items: ['Office Chair (50 units)', 'Wooden Desk (25 units)'],
          reason: 'Slow Moving',
          priority: 'Medium',
          notes: 'Transfer to improve sales in Store B'
        },
        {
          id: '2',
          fromStore: 'Store A',
          toStore: 'Store C',
          items: ['HP Printer LaserJet (10 units)'],
          reason: 'Dead Stock',
          priority: 'High',
          notes: 'Urgent transfer needed to clear dead stock'
        }
      ]
      setTransferRecommendations(mockRecommendations)
    } catch (error) {
      console.error('Error loading transfer recommendations:', error)
    }
  }

  const handleCreateTransferOrder = async () => {
    try {
      // Mock API call - replace with actual implementation
      const newTransfer: TransferRecommendation = {
        id: Date.now().toString(),
        fromStore: transferOrder.fromStore,
        toStore: transferOrder.toStore,
        items: transferOrder.items,
        reason: transferOrder.reason,
        priority: transferOrder.priority,
        notes: transferOrder.notes
      }

      setTransferRecommendations([...transferRecommendations, newTransfer])
      setShowTransferDialog(false)
      setTransferOrder({
        fromStore: '',
        toStore: '',
        items: [],
        reason: '',
        priority: 'Medium',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating transfer order:', error)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Stock':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">🟢 In Stock</Badge>
      case 'Low Stock':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">🟡 Low Stock</Badge>
      case 'Out of Stock':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">🔴 Out of Stock</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAgingBadge = (agingDays: number) => {
    if (agingDays > 120) {
      return <Badge variant="destructive" className="bg-red-100 text-red-800">Dead Stock</Badge>
    } else if (agingDays > 60) {
      return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Slow Moving</Badge>
    } else {
      return <Badge variant="secondary" className="bg-green-100 text-green-800">Fast Moving</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">High Priority</Badge>
      case 'Medium':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Medium Priority</Badge>
      case 'Low':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Low Priority</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const filteredItems = inventoryItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const slowMovingItems = inventoryItems.filter(item => item.slowMoving)
  const deadStockItems = inventoryItems.filter(item => item.deadStock)
  const lowStockItems = inventoryItems.filter(item => item.status === 'Low Stock' || item.status === 'Out of Stock')

  // Calculate aging dashboard stats
  const agingStats = {
    totalInventory: inventoryItems.reduce((sum, item) => sum + (item.stock * item.price), 0),
    slowMoving: slowMovingItems.reduce((sum, item) => sum + (item.stock * item.price), 0),
    deadStock: deadStockItems.reduce((sum, item) => sum + (item.stock * item.price), 0)
  }

  return (
    <ProtectedComponent requiredPermissions={['view_inventory', 'manage_inventory']}>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-orange-600">ERP MANAGEMENT</span>
                    <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Aging Dashboard, Transfer Management & GST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedComponent>
  )
}