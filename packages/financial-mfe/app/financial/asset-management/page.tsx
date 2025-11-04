'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Building2, DollarSign, Calendar, Plus, Eye, Edit, RefreshCw } from 'lucide-react'

interface Asset {
  id: number
  name: string
  category: string
  purchaseDate: string
  purchasePrice: number
  currentValue: number
  depreciation: number
  status: 'active' | 'inactive' | 'disposed'
  description?: string
  location?: string
  serialNumber?: string
}

export default function AssetManagementPage() {
  const router = useRouter()
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: 1,
      name: 'Office Building',
      category: 'Real Estate',
      purchaseDate: '2020-01-15',
      purchasePrice: 5000000,
      currentValue: 6000000,
      depreciation: 500000,
      status: 'active',
      description: 'Main office building located in business district',
      location: 'Mumbai, Maharashtra',
      serialNumber: 'RE-001'
    },
    {
      id: 2,
      name: 'Laptop - Dell XPS',
      category: 'IT Equipment',
      purchaseDate: '2023-06-10',
      purchasePrice: 80000,
      currentValue: 60000,
      depreciation: 20000,
      status: 'active',
      description: 'High-performance laptop for development team',
      location: 'Office - IT Department',
      serialNumber: 'IT-045'
    },
    {
      id: 3,
      name: 'Office Furniture Set',
      category: 'Furniture',
      purchaseDate: '2022-03-20',
      purchasePrice: 150000,
      currentValue: 120000,
      depreciation: 30000,
      status: 'active',
      description: 'Modern office furniture including desks and chairs',
      location: 'Office - Main Floor',
      serialNumber: 'FURN-012'
    }
  ])

  // Dialog states
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)

  // Form data state
  const [formData, setFormData] = useState<Partial<Asset>>({
    name: '',
    category: '',
    purchaseDate: '',
    purchasePrice: 0,
    currentValue: 0,
    depreciation: 0,
    status: 'active',
    description: '',
    location: '',
    serialNumber: ''
  })

  const handleBack = () => {
    router.push('/financial')
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  const handleAddAsset = () => {
    setFormData({
      name: '',
      category: '',
      purchaseDate: '',
      purchasePrice: 0,
      currentValue: 0,
      depreciation: 0,
      status: 'active',
      description: '',
      location: '',
      serialNumber: ''
    })
    setShowAddDialog(true)
  }

  const handleViewAsset = (asset: Asset) => {
    setSelectedAsset(asset)
    setShowViewDialog(true)
  }

  const handleEditAsset = (asset: Asset) => {
    setSelectedAsset(asset)
    setFormData({
      name: asset.name,
      category: asset.category,
      purchaseDate: asset.purchaseDate,
      purchasePrice: asset.purchasePrice,
      currentValue: asset.currentValue,
      depreciation: asset.depreciation,
      status: asset.status,
      description: asset.description || '',
      location: asset.location || '',
      serialNumber: asset.serialNumber || ''
    })
    setShowEditDialog(true)
  }

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const newAsset: Asset = {
      id: Math.max(...assets.map(a => a.id), 0) + 1,
      name: formData.name || '',
      category: formData.category || '',
      purchaseDate: formData.purchaseDate || '',
      purchasePrice: formData.purchasePrice || 0,
      currentValue: formData.currentValue || 0,
      depreciation: formData.depreciation || 0,
      status: formData.status || 'active',
      description: formData.description,
      location: formData.location,
      serialNumber: formData.serialNumber
    }
    setAssets([...assets, newAsset])
    setShowAddDialog(false)
    setFormData({
      name: '',
      category: '',
      purchaseDate: '',
      purchasePrice: 0,
      currentValue: 0,
      depreciation: 0,
      status: 'active',
      description: '',
      location: '',
      serialNumber: ''
    })
  }

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedAsset) return
    
    const updatedAsset: Asset = {
      ...selectedAsset,
      ...formData
    }
    
    setAssets(assets.map(asset => 
      asset.id === selectedAsset.id ? updatedAsset : asset
    ))
    setShowEditDialog(false)
    setSelectedAsset(null)
    setFormData({
      name: '',
      category: '',
      purchaseDate: '',
      purchasePrice: 0,
      currentValue: 0,
      depreciation: 0,
      status: 'active',
      description: '',
      location: '',
      serialNumber: ''
    })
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
              className="flex items-center gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Building2 className="h-8 w-8 text-purple-600 dark:text-purple-500" />
                Asset Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage company assets
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleRefresh}
              className="flex items-center gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button 
              onClick={handleAddAsset} 
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white"
            >
              <Plus className="h-4 w-4" />
              Add Asset
            </Button>
          </div>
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
                <div key={asset.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{asset.name}</h3>
                      <Badge 
                        className={
                          asset.status === 'active' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : asset.status === 'inactive'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                        }
                      >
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
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewAsset(asset)}
                      className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditAsset(asset)}
                      className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-300"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Asset Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Plus className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              Add New Asset
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              Fill in the details to add a new company asset
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">Asset Name *</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Office Building"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-gray-700 dark:text-gray-300">Category *</Label>
                <Select 
                  value={formData.category || ''} 
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="Real Estate" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Real Estate</SelectItem>
                    <SelectItem value="IT Equipment" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">IT Equipment</SelectItem>
                    <SelectItem value="Furniture" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Furniture</SelectItem>
                    <SelectItem value="Vehicles" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Vehicles</SelectItem>
                    <SelectItem value="Machinery" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Machinery</SelectItem>
                    <SelectItem value="Electronics" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Electronics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="purchaseDate" className="text-gray-700 dark:text-gray-300">Purchase Date *</Label>
                <Input
                  id="purchaseDate"
                  type="date"
                  value={formData.purchaseDate || ''}
                  onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select 
                  value={formData.status || 'active'} 
                  onValueChange={(value: 'active' | 'inactive' | 'disposed') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                    <SelectItem value="disposed" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Disposed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="purchasePrice" className="text-gray-700 dark:text-gray-300">Purchase Price (₹) *</Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  value={formData.purchasePrice || ''}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="currentValue" className="text-gray-700 dark:text-gray-300">Current Value (₹) *</Label>
                <Input
                  id="currentValue"
                  type="number"
                  value={formData.currentValue || ''}
                  onChange={(e) => setFormData({ ...formData, currentValue: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="depreciation" className="text-gray-700 dark:text-gray-300">Depreciation (₹) *</Label>
                <Input
                  id="depreciation"
                  type="number"
                  value={formData.depreciation || ''}
                  onChange={(e) => setFormData({ ...formData, depreciation: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="serialNumber" className="text-gray-700 dark:text-gray-300">Serial Number</Label>
                <Input
                  id="serialNumber"
                  value={formData.serialNumber || ''}
                  onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                  placeholder="e.g., ASSET-001"
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="location" className="text-gray-700 dark:text-gray-300">Location</Label>
              <Input
                id="location"
                value={formData.location || ''}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Office - Main Floor"
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
              />
            </div>

            <div>
              <Label htmlFor="description" className="text-gray-700 dark:text-gray-300">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter asset description"
                rows={3}
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 resize-none"
              />
            </div>

            <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setShowAddDialog(false)}
                className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white"
              >
                Add Asset
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Asset Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Edit className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              Edit Asset
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              Update asset information
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitEdit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-name" className="text-gray-700 dark:text-gray-300">Asset Name *</Label>
                <Input
                  id="edit-name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Office Building"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-category" className="text-gray-700 dark:text-gray-300">Category *</Label>
                <Select 
                  value={formData.category || ''} 
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="Real Estate" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Real Estate</SelectItem>
                    <SelectItem value="IT Equipment" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">IT Equipment</SelectItem>
                    <SelectItem value="Furniture" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Furniture</SelectItem>
                    <SelectItem value="Vehicles" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Vehicles</SelectItem>
                    <SelectItem value="Machinery" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Machinery</SelectItem>
                    <SelectItem value="Electronics" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Electronics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-purchaseDate" className="text-gray-700 dark:text-gray-300">Purchase Date *</Label>
                <Input
                  id="edit-purchaseDate"
                  type="date"
                  value={formData.purchaseDate || ''}
                  onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-status" className="text-gray-700 dark:text-gray-300">Status *</Label>
                <Select 
                  value={formData.status || 'active'} 
                  onValueChange={(value: 'active' | 'inactive' | 'disposed') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <SelectItem value="active" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="inactive" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                    <SelectItem value="disposed" className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">Disposed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-purchasePrice" className="text-gray-700 dark:text-gray-300">Purchase Price (₹) *</Label>
                <Input
                  id="edit-purchasePrice"
                  type="number"
                  value={formData.purchasePrice || ''}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-currentValue" className="text-gray-700 dark:text-gray-300">Current Value (₹) *</Label>
                <Input
                  id="edit-currentValue"
                  type="number"
                  value={formData.currentValue || ''}
                  onChange={(e) => setFormData({ ...formData, currentValue: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-depreciation" className="text-gray-700 dark:text-gray-300">Depreciation (₹) *</Label>
                <Input
                  id="edit-depreciation"
                  type="number"
                  value={formData.depreciation || ''}
                  onChange={(e) => setFormData({ ...formData, depreciation: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                  required
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
              <div>
                <Label htmlFor="edit-serialNumber" className="text-gray-700 dark:text-gray-300">Serial Number</Label>
                <Input
                  id="edit-serialNumber"
                  value={formData.serialNumber || ''}
                  onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                  placeholder="e.g., ASSET-001"
                  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-location" className="text-gray-700 dark:text-gray-300">Location</Label>
              <Input
                id="edit-location"
                value={formData.location || ''}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Office - Main Floor"
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500"
              />
            </div>

            <div>
              <Label htmlFor="edit-description" className="text-gray-700 dark:text-gray-300">Description</Label>
              <Textarea
                id="edit-description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter asset description"
                rows={3}
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 resize-none"
              />
            </div>

            <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setShowEditDialog(false)}
                className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white"
              >
                Update Asset
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Asset Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white flex items-center gap-2">
              <Eye className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              Asset Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              View complete asset information
            </DialogDescription>
          </DialogHeader>
          {selectedAsset && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Asset Name</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">{selectedAsset.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">{selectedAsset.category}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</Label>
                  <div className="mt-1">
                    <Badge 
                      className={
                        selectedAsset.status === 'active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : selectedAsset.status === 'inactive'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                      }
                    >
                      {selectedAsset.status}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Purchase Date</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">{selectedAsset.purchaseDate}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Purchase Price</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">₹{selectedAsset.purchasePrice.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Current Value</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">₹{selectedAsset.currentValue.toLocaleString()}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Depreciation</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">₹{selectedAsset.depreciation.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Net Book Value</Label>
                  <p className="text-gray-900 dark:text-white font-semibold mt-1">
                    ₹{(selectedAsset.currentValue - selectedAsset.depreciation).toLocaleString()}
                  </p>
                </div>
              </div>
              {selectedAsset.serialNumber && (
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Serial Number</Label>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedAsset.serialNumber}</p>
                </div>
              )}
              {selectedAsset.location && (
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</Label>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedAsset.location}</p>
                </div>
              )}
              {selectedAsset.description && (
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Description</Label>
                  <p className="text-gray-900 dark:text-white mt-1">{selectedAsset.description}</p>
                </div>
              )}
            </div>
          )}
          <DialogFooter className="border-t border-gray-200 dark:border-gray-800 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowViewDialog(false)}
              className="border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}