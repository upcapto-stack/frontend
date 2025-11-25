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
  const [assets, setAssets] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    const fetchAssets = async () => {
      setLoading(true)
      try {
        // Try to fetch from API - if no API exists, show empty state
        const response = await fetch('/api/hr/assets', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        })

        if (response.ok) {
          const result = await response.json()
          if (result.success && result.data) {
            setAssets(result.data)
          }
        } else if (response.status === 404) {
          // API doesn't exist yet - show empty state
          setAssets([])
        }
      } catch (error) {
        console.error('Error loading assets:', error)
        // Show empty state on error
        setAssets([])
      } finally {
        setLoading(false)
      }
    }

    fetchAssets()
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
    }

  const handleEditAsset = (asset: any) => {
    }

  const handleAssignAsset = (asset: any) => {
    }

  const handleMaintenanceAsset = (asset: any) => {
    }

  const handleDisposeAsset = (asset: any) => {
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