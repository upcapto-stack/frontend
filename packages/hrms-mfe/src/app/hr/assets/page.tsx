'use client'

import React, { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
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
import { coreQueryKeys, fetchHrAssets } from '@/core/api'

export default function AssetManagementPage() {
  const { data: assetsRaw, isPending: loading } = useQuery({
    queryKey: coreQueryKeys.hrAssets(),
    queryFn: fetchHrAssets,
    staleTime: 60 * 1000,
  })

  const assetsFromApi = useMemo(() => {
    if (!assetsRaw) return []
    const result = { success: true, data: assetsRaw } as import('@/lib/api-utils').ApiResponse
    if (result.success && result.data) {
      return Array.isArray(result.data) ? result.data : []
    }
    return []
  }, [assetsRaw])

  const [removedAssetIds, setRemovedAssetIds] = useState<string[]>([])
  const assets = useMemo(
    () => assetsFromApi.filter((a: { id?: string }) => !removedAssetIds.includes(String(a.id))),
    [assetsFromApi, removedAssetIds]
  )

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')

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
      setRemovedAssetIds((prev) => [...prev, String(asset.id)])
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