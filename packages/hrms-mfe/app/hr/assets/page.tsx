'use client'

import React, { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  User, 
  MapPin, 
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Wrench,
  Archive
} from 'lucide-react'

export default function AssetManagementPage() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')

  // Mock data for demonstration
  const mockAssets = [
    {
      id: '1',
      assetId: 'AST001',
      assetName: 'Dell Laptop - OptiPlex 7090',
      category: 'IT Equipment',
      description: 'High-performance laptop for store operations',
      purchaseDate: '2023-01-15',
      purchaseValue: 75000,
      assignedTo: 'Ramesh Gupta',
      location: 'Mumbai Central Store',
      status: 'ACTIVE',
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-04-10'
    },
    {
      id: '2',
      assetId: 'AST002',
      assetName: 'Canon Camera - EOS R5',
      category: 'Photography Equipment',
      description: 'Professional camera for product photography',
      purchaseDate: '2023-03-20',
      purchaseValue: 250000,
      assignedTo: 'Kavita Singh',
      location: 'Delhi NCR Store',
      status: 'ACTIVE',
      lastMaintenance: '2024-01-05',
      nextMaintenance: '2024-04-05'
    },
    {
      id: '3',
      assetId: 'AST003',
      assetName: 'HP Printer - LaserJet Pro',
      category: 'Office Equipment',
      description: 'High-speed laser printer for documents',
      purchaseDate: '2022-11-10',
      purchaseValue: 35000,
      assignedTo: 'Suresh Kumar',
      location: 'Bangalore Central Store',
      status: 'MAINTENANCE',
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-01-20'
    },
    {
      id: '4',
      assetId: 'AST004',
      assetName: 'Apple iPad Pro 12.9"',
      category: 'IT Equipment',
      description: 'Tablet for customer demonstrations',
      purchaseDate: '2023-06-15',
      purchaseValue: 120000,
      assignedTo: 'Anita Desai',
      location: 'Chennai Express Store',
      status: 'ACTIVE',
      lastMaintenance: '2023-12-15',
      nextMaintenance: '2024-03-15'
    },
    {
      id: '5',
      assetId: 'AST005',
      assetName: 'Samsung Monitor - 27" 4K',
      category: 'IT Equipment',
      description: 'High-resolution monitor for design work',
      purchaseDate: '2022-08-20',
      purchaseValue: 45000,
      assignedTo: '-',
      location: 'Warehouse',
      status: 'DISPOSED',
      lastMaintenance: '2023-10-20',
      nextMaintenance: '-'
    }
  ]

  useEffect(() => {
    setAssets(mockAssets)
  }, [])

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.assetId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || asset.status === filterStatus
    const matchesCategory = filterCategory === 'all' || asset.category === filterCategory
    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'INACTIVE': return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: XCircle }
      case 'MAINTENANCE': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: AlertCircle }
      case 'DISPOSED': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: AlertCircle }
    }
  }

  const handleViewAsset = (asset: any) => {
    console.log('View asset:', asset)
  }

  const handleEditAsset = (asset: any) => {
    console.log('Edit asset:', asset)
  }

  const handleAssignAsset = (asset: any) => {
    console.log('Assign asset:', asset)
  }

  const handleMaintenanceAsset = (asset: any) => {
    console.log('Maintenance asset:', asset)
  }

  const handleDisposeAsset = (asset: any) => {
    console.log('Dispose asset:', asset)
  }

  const handleDeleteAsset = (asset: any) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      setAssets(assets.filter(a => a.id !== asset.id))
    }
  }

  const activeCount = assets.filter(a => a.status === 'ACTIVE').length
  const maintenanceCount = assets.filter(a => a.status === 'MAINTENANCE').length
  const disposedCount = assets.filter(a => a.status === 'DISPOSED').length
  const totalValue = assets.reduce((sum, asset) => sum + asset.purchaseValue, 0)

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Asset Management</h1>
            <p className="text-gray-200 mt-1">Track and manage company assets</p>
          </div>
          <div className="flex gap-2">

          </div>
        </div>
      </div>
    </AppLayout>
  )
}