'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building2, DollarSign, Calendar, Plus } from 'lucide-react'

export default function AssetManagementPage() {
  const router = useRouter()
  const [assets] = useState([
    {
      id: 1,
      name: 'Office Building',
      category: 'Real Estate',
      purchaseDate: '2020-01-15',
      purchasePrice: 5000000,
      currentValue: 6000000,
      depreciation: 500000,
      status: 'active'
    },
    {
      id: 2,
      name: 'Laptop - Dell XPS',
      category: 'IT Equipment',
      purchaseDate: '2023-06-10',
      purchasePrice: 80000,
      currentValue: 60000,
      depreciation: 20000,
      status: 'active'
    },
    {
      id: 3,
      name: 'Office Furniture Set',
      category: 'Furniture',
      purchaseDate: '2022-03-20',
      purchasePrice: 150000,
      currentValue: 120000,
      depreciation: 30000,
      status: 'active'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleAddAsset = () => {
    console.log('Adding new asset')
    alert('Add asset functionality')
  }

  const handleViewAsset = (id: number) => {
    console.log('Viewing asset:', id)
    alert('Asset details')
  }

  const totalValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0)
  const totalDepreciation = assets.reduce((sum, asset) => sum + asset.depreciation, 0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Building2 className="h-8 w-8 text-purple-600" />
                Asset Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage company assets
              </p>
            </div>
          </div>
          <Button onClick={handleAddAsset} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Asset
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Assets</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{assets.length}</p>
                </div>
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalValue / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Depreciation</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalDepreciation / 100000).toFixed(1)}L</p>
                </div>
                <Calendar className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Book Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{((totalValue - totalDepreciation) / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assets List */}
        <Card>
          <CardHeader>
            <CardTitle>Company Assets</CardTitle>
            <CardDescription>
              Complete list of company assets with current values
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assets.map((asset) => (
                <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{asset.name}</h3>
                      <Badge variant="default">
                        {asset.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Category: {asset.category}</span>
                      <span>Purchase Date: {asset.purchaseDate}</span>
                      <span>Purchase Price: ₹{asset.purchasePrice.toLocaleString()}</span>
                      <span>Current Value: ₹{asset.currentValue.toLocaleString()}</span>
                      <span>Depreciation: ₹{asset.depreciation.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewAsset(asset.id)}
                    >
                      View Details
                    </Button>
                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building2, DollarSign, Calendar, Plus } from 'lucide-react'

export default function AssetManagementPage() {
  const router = useRouter()
  const [assets] = useState([
    {
      id: 1,
      name: 'Office Building',
      category: 'Real Estate',
      purchaseDate: '2020-01-15',
      purchasePrice: 5000000,
      currentValue: 6000000,
      depreciation: 500000,
      status: 'active'
    },
    {
      id: 2,
      name: 'Laptop - Dell XPS',
      category: 'IT Equipment',
      purchaseDate: '2023-06-10',
      purchasePrice: 80000,
      currentValue: 60000,
      depreciation: 20000,
      status: 'active'
    },
    {
      id: 3,
      name: 'Office Furniture Set',
      category: 'Furniture',
      purchaseDate: '2022-03-20',
      purchasePrice: 150000,
      currentValue: 120000,
      depreciation: 30000,
      status: 'active'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleAddAsset = () => {
    console.log('Adding new asset')
    alert('Add asset functionality')
  }

  const handleViewAsset = (id: number) => {
    console.log('Viewing asset:', id)
    alert('Asset details')
  }

  const totalValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0)
  const totalDepreciation = assets.reduce((sum, asset) => sum + asset.depreciation, 0)

  
  const handleEdit = () => {
    console.log('Edit clicked');
    // TODO: Implement Edit functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Building2 className="h-8 w-8 text-purple-600" />
                Asset Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage company assets
              </p>
            </div>
          </div>
          <Button onClick={handleAddAsset} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Asset
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Assets</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{assets.length}</p>
                </div>
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalValue / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Depreciation</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalDepreciation / 100000).toFixed(1)}L</p>
                </div>
                <Calendar className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Book Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{((totalValue - totalDepreciation) / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assets List */}
        <Card>
          <CardHeader>
            <CardTitle>Company Assets</CardTitle>
            <CardDescription>
              Complete list of company assets with current values
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assets.map((asset) => (
                <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{asset.name}</h3>
                      <Badge variant="default">
                        {asset.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Category: {asset.category}</span>
                      <span>Purchase Date: {asset.purchaseDate}</span>
                      <span>Purchase Price: ₹{asset.purchasePrice.toLocaleString()}</span>
                      <span>Current Value: ₹{asset.currentValue.toLocaleString()}</span>
                      <span>Depreciation: ₹{asset.depreciation.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewAsset(asset.id)}
                    >
                      View Details
                    </Button>
                    <Buttonvariant="outline" size="sm" onClick={handleEdit}>
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
