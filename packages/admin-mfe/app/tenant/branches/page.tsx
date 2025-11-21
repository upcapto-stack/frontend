'use client'

import { useState, useEffect } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Building2, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  ArrowLeft, 
  MapPin, 
  Hash,
  FileText,
  Warehouse,
  Store,
  Navigation,
  ExternalLink,
  Percent
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Branch {
  id: string
  name: string
  code: string
  address: string
  latitude?: number
  longitude?: number
  googleMapsLink?: string
  gst: string
  gstPercentage?: number
  nature: 'STORE' | 'WAREHOUSE' | 'OFFICE'
  useAsWarehouse: boolean
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
  updatedAt: string
}

export default function BranchManagementPage() {
  const router = useRouter()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: '',
    latitude: '',
    longitude: '',
    googleMapsUrl: '', // For pasting Google Maps URL
    gst: '',
    gstPercentage: '',
    nature: 'STORE' as 'STORE' | 'WAREHOUSE' | 'OFFICE',
    useAsWarehouse: false,
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [branches, setBranches] = useState<Branch[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Fetch branches from API
  useEffect(() => {
    fetchBranches()
  }, [])

  const fetchBranches = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/branches?limit=1000')
      const result = await response.json()
      
      if (result.success && result.data) {
        setBranches(result.data)
      } else {
        console.error('Failed to fetch branches:', result.error)
      }
    } catch (error) {
      console.error('Error fetching branches:', error)
    } finally {
      setLoading(false)
    }
  }

  // Function to extract coordinates from Google Maps URL
  const extractCoordinatesFromUrl = (url: string): { lat: string; lng: string } | null => {
    if (!url || !url.trim()) return null

    try {
      // Pattern 1: https://www.google.com/maps?q=19.0760,72.8777
      const qParamMatch = url.match(/[?&]q=([^&]+)/)
      if (qParamMatch) {
        const coords = qParamMatch[1].split(',')
        if (coords.length >= 2) {
          const lat = parseFloat(coords[0].trim())
          const lng = parseFloat(coords[1].trim())
          if (!isNaN(lat) && !isNaN(lng)) {
            return { lat: lat.toString(), lng: lng.toString() }
          }
        }
      }

      // Pattern 2: https://www.google.com/maps/@19.0760,72.8777,15z
      const atMatch = url.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/)
      if (atMatch) {
        const lat = parseFloat(atMatch[1])
        const lng = parseFloat(atMatch[2])
        if (!isNaN(lat) && !isNaN(lng)) {
          return { lat: lat.toString(), lng: lng.toString() }
        }
      }

      // Pattern 3: https://maps.google.com/?ll=19.0760,72.8777
      const llMatch = url.match(/[?&]ll=([^&]+)/)
      if (llMatch) {
        const coords = llMatch[1].split(',')
        if (coords.length >= 2) {
          const lat = parseFloat(coords[0].trim())
          const lng = parseFloat(coords[1].trim())
          if (!isNaN(lat) && !isNaN(lng)) {
            return { lat: lat.toString(), lng: lng.toString() }
          }
        }
      }

      // Pattern 4: https://goo.gl/maps/... or short URLs - try to extract from query params
      const coordMatch = url.match(/(-?\d+\.?\d*),(-?\d+\.?\d*)/)
      if (coordMatch) {
        const lat = parseFloat(coordMatch[1])
        const lng = parseFloat(coordMatch[2])
        if (!isNaN(lat) && !isNaN(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
          return { lat: lat.toString(), lng: lng.toString() }
        }
      }

      return null
    } catch (error) {
      console.error('Error extracting coordinates:', error)
      return null
    }
  }

  const handleInputChange = (field: string, value: any) => {
    // Special handling for Google Maps URL
    if (field === 'googleMapsUrl') {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))

      // Try to extract coordinates from URL
      const coords = extractCoordinatesFromUrl(value)
      if (coords) {
        setFormData(prev => ({
          ...prev,
          googleMapsUrl: value,
          latitude: coords.lat,
          longitude: coords.lng
        }))
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Branch name is required'
    }
    if (!formData.code.trim()) {
      newErrors.code = 'Store code is required'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }
    if (!formData.gst.trim()) {
      newErrors.gst = 'GST number is required'
    } else if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gst)) {
      newErrors.gst = 'Invalid GST format (e.g., 27AABCU9603R1ZM)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) {
      return
    }

    try {
      setSubmitting(true)
      const url = editingBranch ? `/api/branches/${editingBranch.id}` : '/api/branches'
      const method = editingBranch ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (result.success) {
        // Refresh branches list
        await fetchBranches()
        
        // Reset form
        setFormData({
          name: '',
          code: '',
          address: '',
          latitude: '',
          longitude: '',
          googleMapsUrl: '',
          gst: '',
          gstPercentage: '',
          nature: 'STORE',
          useAsWarehouse: false,
          status: 'ACTIVE'
        })
        setEditingBranch(null)
        setErrors({})
        setIsDialogOpen(false)
      } else {
        alert(result.error || 'Failed to save branch')
      }
    } catch (error) {
      console.error('Error saving branch:', error)
      alert('An error occurred while saving the branch')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (branch: Branch) => {
    setEditingBranch(branch)
    setFormData({
      name: branch.name,
      code: branch.code,
      address: branch.address,
      latitude: branch.latitude?.toString() || '',
      longitude: branch.longitude?.toString() || '',
      googleMapsUrl: branch.googleMapsLink || (branch.latitude && branch.longitude 
        ? `https://www.google.com/maps?q=${branch.latitude},${branch.longitude}` 
        : ''),
      gst: branch.gst,
      gstPercentage: branch.gstPercentage?.toString() || '',
      nature: branch.nature,
      useAsWarehouse: branch.useAsWarehouse,
      status: branch.status
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this branch?')) {
      return
    }

    try {
      setLoading(true)
      const response = await fetch(`/api/branches/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (result.success) {
        // Refresh branches list
        await fetchBranches()
      } else {
        alert(result.error || 'Failed to delete branch')
      }
    } catch (error) {
      console.error('Error deleting branch:', error)
      alert('An error occurred while deleting the branch')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: '',
      code: '',
      address: '',
      latitude: '',
      longitude: '',
      gst: '',
      gstPercentage: '',
      nature: 'STORE',
      useAsWarehouse: false,
      status: 'ACTIVE'
    })
    setEditingBranch(null)
    setErrors({})
    setIsDialogOpen(false)
  }

  const getNatureIcon = (nature: string) => {
    switch (nature) {
      case 'STORE':
        return <Store className="w-4 h-4" />
      case 'WAREHOUSE':
        return <Warehouse className="w-4 h-4" />
      case 'OFFICE':
        return <Building2 className="w-4 h-4" />
      default:
        return <Building2 className="w-4 h-4" />
    }
  }

  const getNatureBadge = (nature: string) => {
    const colors = {
      STORE: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      WAREHOUSE: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      OFFICE: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
    }
    return (
      <Badge className={colors[nature as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>
        <span className="flex items-center gap-1">
          {getNatureIcon(nature)}
          {nature}
        </span>
      </Badge>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/tenant/settings">
                <Button 
                  variant="outline" 
                  className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-black dark:text-white flex items-center gap-2">
                  <Building2 className="w-8 h-8" />
                  Manage Branches
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Add and manage your stores, warehouses, and offices
                </p>
              </div>
            </div>
            <Button 
              className="bg-orange-400 hover:bg-orange-600 text-white"
              onClick={() => {
                setEditingBranch(null)
                setFormData({
                  name: '',
                  code: '',
                  address: '',
                  latitude: '',
                  longitude: '',
                  googleMapsUrl: '',
                  gst: '',
                  gstPercentage: '',
                  nature: 'STORE',
                  useAsWarehouse: false,
                  status: 'ACTIVE'
                })
                setErrors({})
                setIsDialogOpen(true)
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Branch
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Branches</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{branches.length}</p>
                  </div>
                  <Building2 className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Stores</p>
                    <p className="text-2xl font-bold text-black dark:text-white">
                      {branches.filter(b => b.nature === 'STORE').length}
                    </p>
                  </div>
                  <Store className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Warehouses</p>
                    <p className="text-2xl font-bold text-black dark:text-white">
                      {branches.filter(b => b.nature === 'WAREHOUSE').length}
                    </p>
                  </div>
                  <Warehouse className="w-8 h-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Offices</p>
                    <p className="text-2xl font-bold text-black dark:text-white">
                      {branches.filter(b => b.nature === 'OFFICE').length}
                    </p>
                  </div>
                  <Building2 className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Branches List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black dark:text-white">All Branches</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Manage your branches, stores, warehouses, and offices
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading && branches.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400">Loading branches...</p>
                </div>
              ) : (
              <div className="space-y-4">
                {branches.map((branch) => (
                  <div 
                    key={branch.id} 
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        {getNatureIcon(branch.nature)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-black dark:text-white">{branch.name}</h3>
                          {getNatureBadge(branch.nature)}
                          {branch.useAsWarehouse && (
                            <Badge variant="outline" className="text-xs">
                              Used as Warehouse
                            </Badge>
                          )}
                          <Badge className={branch.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {branch.status}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Hash className="w-3 h-3" />
                            {branch.code}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {branch.address}
                          </span>
                          {branch.latitude && branch.longitude && (
                            <a
                              href={`https://www.google.com/maps?q=${branch.latitude},${branch.longitude}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-blue-600 hover:text-blue-800 dark:text-blue-400"
                            >
                              <Navigation className="w-3 h-3" />
                              View on Google Maps
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          <span className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            GST: {branch.gst}
                            {branch.gstPercentage && ` (${branch.gstPercentage}%)`}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(branch)}
                        className="border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(branch.id)}
                        className="border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {branches.length === 0 && !loading && (
                  <div className="text-center py-12">
                    <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">No branches found. Add your first branch to get started.</p>
                  </div>
                )}
              </div>
              )}
            </CardContent>
          </Card>

          {/* Add/Edit Dialog */}
          {isDialogOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <CardHeader>
                  <CardTitle className="text-black dark:text-white">
                    {editingBranch ? 'Edit Branch' : 'Add New Branch'}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {editingBranch ? 'Update branch information' : 'Enter branch details below'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-black dark:text-white">
                        Branch Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="e.g., Mumbai Central Store"
                        className={errors.name ? 'border-red-500' : ''}
                      />
                      {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="code" className="text-black dark:text-white">
                        Store Code <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                        placeholder="e.g., ST001, WH001"
                        className={errors.code ? 'border-red-500' : ''}
                      />
                      {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-black dark:text-white">
                      Store Address <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Complete address with city, state, pincode"
                      className={errors.address ? 'border-red-500' : ''}
                    />
                    {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}
                    <p className="text-xs text-gray-500">Enter full address for attendance geolocation</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="googleMapsUrl" className="text-black dark:text-white">
                      Google Maps URL <span className="text-gray-500 text-xs">(Optional)</span>
                    </Label>
                    <Input
                      id="googleMapsUrl"
                      type="url"
                      value={formData.googleMapsUrl}
                      onChange={(e) => handleInputChange('googleMapsUrl', e.target.value)}
                      placeholder="Paste Google Maps URL here (e.g., https://maps.google.com/?q=19.0760,72.8777)"
                      className={errors.googleMapsUrl ? 'border-red-500' : ''}
                    />
                    {errors.googleMapsUrl && <p className="text-sm text-red-500">{errors.googleMapsUrl}</p>}
                    <p className="text-xs text-gray-500">
                      Paste Google Maps URL to auto-fetch latitude and longitude. 
                      Supported formats: maps.google.com, goo.gl/maps, etc.
                    </p>
                    {formData.googleMapsUrl && formData.latitude && formData.longitude && (
                      <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs text-green-700 dark:text-green-400 flex items-center gap-2">
                        <span>✓</span>
                        <span>Coordinates extracted: {formData.latitude}, {formData.longitude}</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="latitude" className="text-black dark:text-white">
                        Latitude <span className="text-gray-500 text-xs">(Optional)</span>
                      </Label>
                      <Input
                        id="latitude"
                        type="number"
                        step="any"
                        value={formData.latitude}
                        onChange={(e) => handleInputChange('latitude', e.target.value)}
                        placeholder="e.g., 19.0760"
                        className={errors.latitude ? 'border-red-500' : ''}
                      />
                      {errors.latitude && <p className="text-sm text-red-500">{errors.latitude}</p>}
                      <p className="text-xs text-gray-500">Auto-filled from Google Maps URL or enter manually</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="longitude" className="text-black dark:text-white">
                        Longitude <span className="text-gray-500 text-xs">(Optional)</span>
                      </Label>
                      <Input
                        id="longitude"
                        type="number"
                        step="any"
                        value={formData.longitude}
                        onChange={(e) => handleInputChange('longitude', e.target.value)}
                        placeholder="e.g., 72.8777"
                        className={errors.longitude ? 'border-red-500' : ''}
                      />
                      {errors.longitude && <p className="text-sm text-red-500">{errors.longitude}</p>}
                      <p className="text-xs text-gray-500">Auto-filled from Google Maps URL or enter manually</p>
                    </div>
                  </div>

                  {formData.latitude && formData.longitude && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <a
                        href={`https://www.google.com/maps?q=${formData.latitude},${formData.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 dark:text-blue-400"
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Preview on Google Maps</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gst" className="text-black dark:text-white">
                        GST Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="gst"
                        value={formData.gst}
                        onChange={(e) => handleInputChange('gst', e.target.value.toUpperCase())}
                        placeholder="e.g., 27AABCU9603R1ZM"
                        className={errors.gst ? 'border-red-500' : ''}
                        maxLength={15}
                      />
                      {errors.gst && <p className="text-sm text-red-500">{errors.gst}</p>}
                      <p className="text-xs text-gray-500">Format: 15 characters (e.g., 27AABCU9603R1ZM)</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gstPercentage" className="text-black dark:text-white">
                        GST Percentage <span className="text-gray-500 text-xs">(Optional)</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="gstPercentage"
                          type="number"
                          step="0.01"
                          min="0"
                          max="100"
                          value={formData.gstPercentage}
                          onChange={(e) => handleInputChange('gstPercentage', e.target.value)}
                          placeholder="e.g., 18"
                          className={errors.gstPercentage ? 'border-red-500' : ''}
                        />
                        <Percent className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                      {errors.gstPercentage && <p className="text-sm text-red-500">{errors.gstPercentage}</p>}
                      <p className="text-xs text-gray-500">GST percentage applicable (0-100%)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nature" className="text-black dark:text-white">
                        Branch Nature <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.nature}
                        onValueChange={(value: 'STORE' | 'WAREHOUSE' | 'OFFICE') => handleInputChange('nature', value)}
                      >
                        <SelectTrigger className={errors.nature ? 'border-red-500' : ''}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="STORE">
                            <span className="flex items-center gap-2">
                              <Store className="w-4 h-4" />
                              Store
                            </span>
                          </SelectItem>
                          <SelectItem value="WAREHOUSE">
                            <span className="flex items-center gap-2">
                              <Warehouse className="w-4 h-4" />
                              Warehouse
                            </span>
                          </SelectItem>
                          <SelectItem value="OFFICE">
                            <span className="flex items-center gap-2">
                              <Building2 className="w-4 h-4" />
                              Office
                            </span>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status" className="text-black dark:text-white">
                        Status <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.status}
                        onValueChange={(value: 'ACTIVE' | 'INACTIVE') => handleInputChange('status', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ACTIVE">Active</SelectItem>
                          <SelectItem value="INACTIVE">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Checkbox
                      id="useAsWarehouse"
                      checked={formData.useAsWarehouse}
                      onCheckedChange={(checked) => handleInputChange('useAsWarehouse', checked)}
                    />
                    <Label 
                      htmlFor="useAsWarehouse" 
                      className="text-sm text-black dark:text-white cursor-pointer flex-1"
                    >
                      Use branch as warehouse (for stock transfer)
                      <span className="block text-xs text-gray-600 dark:text-gray-400 mt-1">
                        For companies with fewer stores, admin can completely manage assigned stores. 
                        This allows the branch to function as both a store/office and warehouse for stock transfer purposes.
                      </span>
                    </Label>
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="bg-orange-400 hover:bg-orange-600 text-white"
                      onClick={handleSubmit}
                      disabled={submitting}
                    >
                      {submitting ? 'Saving...' : editingBranch ? 'Update Branch' : 'Add Branch'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

