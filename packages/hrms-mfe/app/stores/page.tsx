'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building, Plus, Edit, Eye, Trash2, Users, DollarSign, MapPin, Phone, Mail, Calendar, Search } from 'lucide-react'
import Link from 'next/link'

// Helper function to format address (handles both string and object)
const formatAddress = (address: any): string => {
  if (!address) return 'N/A'
  if (typeof address === 'string') return address
  if (typeof address === 'object') {
    const parts = [
      address.street,
      address.city,
      address.state,
      address.zipCode
    ].filter(Boolean)
    return parts.length > 0 ? parts.join(', ') : 'N/A'
  }
  return 'N/A'
}

export default function StoreManagementPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [stores, setStores] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  
  // Filter states
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterCity, setFilterCity] = useState<string>('')
  const [filterState, setFilterState] = useState<string>('all')
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      zipCode: ''
    },
    contact: {
      phone: '',
      email: ''
    },
    googleMapsUrl: '',
    geofenceRadius: 100,
    coordinates: {
      latitude: 0,
      longitude: 0
    },
    store_type: 'retail',
    status: 'active'
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [coordinatesStatus, setCoordinatesStatus] = useState<'idle' | 'extracted' | 'error'>('idle')

  const states = [
    // States (A-Z)
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    // Union Territories (A-Z)
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry'
  ]

  // Extract coordinates from Google Maps URL
  const extractCoordinatesFromUrl = (url: string): { latitude: number; longitude: number } | null => {
    if (!url) return null

    try {
      // Pattern 1: /@latitude,longitude format
      // Example: https://www.google.com/maps/place/.../@28.6139,77.2090,17z/...
      const pattern1 = /@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match1 = url.match(pattern1)
      if (match1) {
        return {
          latitude: parseFloat(match1[1]),
          longitude: parseFloat(match1[2])
        }
      }

      // Pattern 2: ?q=latitude,longitude format
      // Example: https://www.google.com/maps?q=28.6139,77.2090
      const pattern2 = /[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match2 = url.match(pattern2)
      if (match2) {
        return {
          latitude: parseFloat(match2[1]),
          longitude: parseFloat(match2[2])
        }
      }

      // Pattern 3: /maps/@latitude,longitude format
      // Example: https://www.google.com/maps/@28.6139,77.2090,15z
      const pattern3 = /\/maps\/@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match3 = url.match(pattern3)
      if (match3) {
        return {
          latitude: parseFloat(match3[1]),
          longitude: parseFloat(match3[2])
        }
      }

      // Pattern 4: /place/.../@latitude,longitude
      const pattern4 = /\/place\/[^/]+\/@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match4 = url.match(pattern4)
      if (match4) {
        return {
          latitude: parseFloat(match4[1]),
          longitude: parseFloat(match4[2])
        }
      }

      return null
    } catch (error) {
      console.error('Error extracting coordinates:', error)
      return null
    }
  }

  // Handle Google Maps URL change
  const handleGoogleMapsUrlChange = (url: string) => {
    setFormData(prev => ({ ...prev, googleMapsUrl: url }))
    
    if (url) {
      const coordinates = extractCoordinatesFromUrl(url)
      if (coordinates) {
        setFormData(prev => ({
          ...prev,
          coordinates: coordinates
        }))
        setCoordinatesStatus('extracted')
        // Clear any previous error for coordinates
        if (errors.coordinates) {
          setErrors(prev => ({ ...prev, coordinates: '' }))
        }
      } else {
        setCoordinatesStatus('error')
        setErrors(prev => ({ ...prev, googleMapsUrl: 'Invalid Google Maps URL. Please check the URL format.' }))
      }
    } else {
      setCoordinatesStatus('idle')
      setFormData(prev => ({
        ...prev,
        coordinates: { latitude: 0, longitude: 0 }
      }))
    }
  }

  const loadStores = useCallback(async () => {
    setLoading(true)
    try {
      const { apiUtils } = await import('@etelios/shared')
      const response = (await apiUtils.get('/api/hr/stores')) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success && result.data) {
        setStores(Array.isArray(result.data) ? result.data : [])
      }
    } catch (error) {
      console.error('Error loading stores:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadStores()
  }, [loadStores])

  // Calculate stats from real data
  const totalStores = stores.length
  const activeStores = stores.filter(s => s.status === 'Active' || s.status === 'ACTIVE' || s.status === 'active').length
  const totalEmployees = stores.reduce((sum, s) => sum + (s.employees || s.employeeCount || 0), 0)
  const totalRevenue = stores.reduce((sum, s) => sum + (s.revenue || s.monthlyRevenue || 0), 0)
  
  // Format revenue
  const formatRevenue = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`
    return `₹${amount}`
  }

  const storeStats = [
    { title: 'Total Stores', value: totalStores.toString(), color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
    { title: 'Active Stores', value: activeStores.toString(), color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'Total Employees', value: totalEmployees.toString(), color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
    { title: 'Total Revenue', value: totalRevenue > 0 ? formatRevenue(totalRevenue) : '₹0', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' }
  ]

  const filteredStores = stores.filter(store => {
    const matchesSearch = (store.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (store.code || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (store.address?.city || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (store.address?.state || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    // Filter by status
    const matchesStatus = filterStatus === 'all' || 
                         (store.status || '').toLowerCase() === filterStatus.toLowerCase()
    
    // Filter by store type
    const matchesType = filterType === 'all' || 
                       (store.store_type || '').toLowerCase() === filterType.toLowerCase()
    
    // Filter by city
    const matchesCity = !filterCity || 
                       (store.address?.city || '').toLowerCase().includes(filterCity.toLowerCase())
    
    // Filter by state
    const matchesState = filterState === 'all' || 
                        (store.address?.state || '').toLowerCase() === filterState.toLowerCase()
    
    return matchesSearch && matchesStatus && matchesType && matchesCity && matchesState
  })
  
  // Get unique cities and states from stores for filter options
  const uniqueCities = Array.from(new Set(stores.map(store => store.address?.city).filter(Boolean)))
  const uniqueStates = Array.from(new Set(stores.map(store => store.address?.state).filter(Boolean)))

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  // Phone number validation (simple - no auto-formatting)
  const handlePhoneChange = (value: string) => {
    // Just store whatever user types, validate on submit
    setFormData(prev => ({
      ...prev,
      contact: { ...prev.contact, phone: value }
    }))
    
    // Clear error when typing
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Required fields (as per backend documentation)
    if (!formData.name) {
      newErrors.name = 'Store name is required'
    } else if (formData.name.length < 2 || formData.name.length > 100) {
      newErrors.name = 'Store name must be 2-100 characters'
    }
    
    if (!formData.code) newErrors.code = 'Store code is required'
    if (!formData.address.street) newErrors.street = 'Street address is required'
    if (!formData.address.city) newErrors.city = 'City is required'
    
    // Store code validation (2-20 chars, uppercase alphanumeric)
    if (formData.code) {
      if (formData.code.length < 2 || formData.code.length > 20) {
        newErrors.code = 'Store code must be 2-20 characters'
      } else if (!/^[A-Z0-9-_]+$/i.test(formData.code)) {
        newErrors.code = 'Store code must be alphanumeric (letters, numbers, hyphens, underscores only)'
      }
    }
    
    // Address field max length validations
    if (formData.address.street && formData.address.street.length > 200) {
      newErrors.street = 'Street address must not exceed 200 characters'
    }
    
    if (formData.address.city && formData.address.city.length > 100) {
      newErrors.city = 'City name must not exceed 100 characters'
    }
    
    if (formData.address.state && formData.address.state.length > 100) {
      newErrors.state = 'State name must not exceed 100 characters'
    }
    
    // Coordinate range validation
    if (formData.coordinates.latitude !== 0) {
      if (formData.coordinates.latitude < -90 || formData.coordinates.latitude > 90) {
        newErrors.coordinates = 'Latitude must be between -90 and 90'
      }
    }
    
    if (formData.coordinates.longitude !== 0) {
      if (formData.coordinates.longitude < -180 || formData.coordinates.longitude > 180) {
        newErrors.coordinates = 'Longitude must be between -180 and 180'
      }
    }
    
    // Geofence radius validation (10-1000 meters)
    if (formData.geofenceRadius < 10 || formData.geofenceRadius > 1000) {
      newErrors.geofenceRadius = 'Geofence radius must be between 10-1000 meters'
    }
    
    // Phone validation - accept 10 digits with optional +91 prefix
    if (formData.contact.phone) {
      const digitsOnly = formData.contact.phone.replace(/\D/g, '')
      const cleanDigits = digitsOnly.startsWith('91') && digitsOnly.length > 10 
        ? digitsOnly.slice(2) 
        : digitsOnly
      
      if (cleanDigits.length !== 10) {
        newErrors.phone = 'Phone number must be exactly 10 digits'
      }
    }
    
    // Email validation - only if provided
    if (formData.contact.email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact.email)) {
        newErrors.email = 'Invalid email format'
      } else if (formData.contact.email.length > 254) {
        newErrors.email = 'Email must not exceed 254 characters'
      }
    }
    
    // ZIP code validation (optional but must be 6 digits if provided)
    if (formData.address.zipCode && !/^\d{6}$/.test(formData.address.zipCode)) {
      newErrors.zipCode = 'ZIP code must be exactly 6 digits'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      console.error('❌ Validation failed! Errors:', errors)
      alert(`Validation failed:\n${Object.entries(errors).map(([field, msg]) => `- ${field}: ${msg}`).join('\n')}`)
      return
    }

    setIsLoading(true)
    try {
      const { apiUtils } = await import('@etelios/shared')
      
      // Prepare payload - exclude coordinates if not extracted from Google Maps
      let payload = { ...formData }

      // Format phone number to +91-XXXXXXXXXX before sending
      if (payload.contact.phone) {
        const digitsOnly = payload.contact.phone.replace(/\D/g, '')
        const cleanDigits = digitsOnly.startsWith('91') && digitsOnly.length > 10 
          ? digitsOnly.slice(2) 
          : digitsOnly
        payload.contact.phone = `+91-${cleanDigits}`
      }

      const body =
        formData.coordinates.latitude === 0 && formData.coordinates.longitude === 0
          ? (() => {
              const { coordinates: _omit, ...rest } = payload
              return rest
            })()
          : payload

      console.log('🚀 [Create Store] Sending payload to /api/hr/stores:', JSON.stringify(body, null, 2))

      const response = (await apiUtils.post('/api/hr/stores', body)) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
          // Refresh stores list
          const refreshResponse = (await apiUtils.get('/api/hr/stores')) as { data: unknown }
          if (refreshResponse.data) {
            setStores(Array.isArray(refreshResponse.data) ? refreshResponse.data : [])
          }
          // Reset form
          setFormData({
            name: '',
            code: '',
            address: {
              street: '',
              city: '',
              state: '',
              country: 'India',
              zipCode: ''
            },
            contact: {
              phone: '',
              email: ''
            },
            googleMapsUrl: '',
            geofenceRadius: 100,
            coordinates: {
              latitude: 0,
              longitude: 0
            },
            store_type: 'retail',
            status: 'active'
          })
          setCoordinatesStatus('idle')
          setShowForm(false)
          alert('Store created successfully!')
        } else {
          alert(result.message || 'Failed to create store')
        }
    } catch (error: any) {
      console.error('❌ Error creating store:', error)
      
      // Better error messages
      if (error.response?.data?.errors) {
        const backendErrors = error.response.data.errors
          .map((err: any) => `${err.field}: ${err.message}`)
          .join('\n')
        alert(`Backend validation failed:\n${backendErrors}`)
      } else if (error.response?.data?.message) {
        alert(`Error: ${error.response.data.message}`)
      } else {
        alert('Failed to create store. Please check console for details.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteStore = async (storeId: string) => {
    if (!confirm('Are you sure you want to delete this store? This action cannot be undone.')) {
      return
    }

    try {
      const { apiUtils } = await import('@etelios/shared')
      const response = (await apiUtils.delete(`/api/hr/stores/${storeId}`)) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        // Filter by _id (MongoDB field) or id (fallback)
        setStores(stores.filter(s => (s._id || s.id) !== storeId))
        alert('Store deleted successfully!')
        // Refresh the list to ensure sync
        void loadStores()
      }
    } catch (error: any) {
      console.error('Error deleting store:', error)
      alert(error?.response?.data?.message || error?.message || 'Failed to delete store. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Store Management</h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">Manage store locations and operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {storeStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className={`${stat.bgColor} p-4 rounded-lg`}>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stores Content */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Stores</CardTitle>
                <CardDescription>View and manage all stores</CardDescription>
              </div>
              <Button onClick={() => setShowForm(!showForm)} className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                {showForm ? 'Cancel' : 'Add Store'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Add Store Form */}
            {showForm && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Add New Store</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label>Store Name *</Label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Enter store name"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <Label>Store Code *</Label>
                        <Input
                          value={formData.code}
                          onChange={(e) => setFormData({...formData, code: e.target.value})}
                          placeholder="Enter store code"
                        />
                        {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code}</p>}
                      </div>
                    </div>
                    <div>
                      <Label>Street Address *</Label>
                      <Input
                        value={formData.address.street}
                        onChange={(e) => setFormData({
                          ...formData,
                          address: {...formData.address, street: e.target.value}
                        })}
                        placeholder="Enter street address"
                      />
                      {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street}</p>}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label>City *</Label>
                        <Input
                          value={formData.address.city}
                          onChange={(e) => setFormData({
                            ...formData,
                            address: {...formData.address, city: e.target.value}
                          })}
                          placeholder="Enter city"
                        />
                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <Label>State</Label>
                        <Select
                          value={formData.address.state}
                          onValueChange={(value) => setFormData({
                            ...formData,
                            address: {...formData.address, state: value}
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {states.map(state => (
                              <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                      </div>
                      <div>
                        <Label>Pincode</Label>
                        <Input
                          value={formData.address.zipCode}
                          onChange={(e) => setFormData({
                            ...formData,
                            address: {...formData.address, zipCode: e.target.value}
                          })}
                          placeholder="Enter pincode"
                        />
                        {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                      </div>
                    </div>

                    {/* Google Maps URL Section */}
                    <div className="border-t pt-4">
                      <div className="mb-2">
                        <Label className="text-lg font-semibold flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-blue-600" />
                          Location Coordinates
                        </Label>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Paste a Google Maps URL to automatically extract latitude and longitude
                        </p>
                      </div>
                      
                      <div>
                        <Label>Google Maps URL</Label>
                        <Input
                          value={formData.googleMapsUrl}
                          onChange={(e) => handleGoogleMapsUrlChange(e.target.value)}
                          placeholder="https://www.google.com/maps/@28.6139,77.2090,17z/..."
                          className={coordinatesStatus === 'error' ? 'border-red-500' : coordinatesStatus === 'extracted' ? 'border-green-500' : ''}
                        />
                        {errors.googleMapsUrl && (
                          <p className="text-red-500 text-sm mt-1">{errors.googleMapsUrl}</p>
                        )}
                        {coordinatesStatus === 'extracted' && (
                          <div className="mt-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
                            <p className="text-sm text-green-800 dark:text-green-200 font-medium mb-1">
                              ✓ Coordinates extracted successfully!
                            </p>
                            <div className="text-sm text-green-700 dark:text-green-300 space-y-1">
                              <p>Latitude: <span className="font-mono font-semibold">{formData.coordinates.latitude}</span></p>
                              <p>Longitude: <span className="font-mono font-semibold">{formData.coordinates.longitude}</span></p>
                            </div>
                          </div>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Example formats: Share location from Google Maps and paste the URL here
                        </p>
                      </div>

                      {/* Manual Coordinates - Hidden as backend auto-extracts from Google Maps URL
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        <div>
                          <Label>Latitude (Manual)</Label>
                          <Input
                            type="number"
                            step="any"
                            value={formData.coordinates.latitude || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              coordinates: {...formData.coordinates, latitude: parseFloat(e.target.value) || 0}
                            })}
                            placeholder="28.6139"
                            className="font-mono"
                          />
                        </div>
                        <div>
                          <Label>Longitude (Manual)</Label>
                          <Input
                            type="number"
                            step="any"
                            value={formData.coordinates.longitude || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              coordinates: {...formData.coordinates, longitude: parseFloat(e.target.value) || 0}
                            })}
                            placeholder="77.2090"
                            className="font-mono"
                          />
                        </div>
                      </div>
                      */}
                    </div>

                    {/* Store Type & Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label>Store Type *</Label>
                        <Select
                          value={formData.store_type}
                          onValueChange={(value) => setFormData({...formData, store_type: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select store type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="retail">Retail</SelectItem>
                            <SelectItem value="warehouse">Warehouse</SelectItem>
                            <SelectItem value="office">Office</SelectItem>
                            <SelectItem value="field">Field</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Status *</Label>
                        <Select
                          value={formData.status}
                          onValueChange={(value) => setFormData({...formData, status: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="maintenance">Maintenance</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Geofence Radius */}
                    <div>
                      <Label className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        Geofence Radius (meters)
                      </Label>
                      <Input
                        type="number"
                        min="10"
                        max="1000"
                        value={formData.geofenceRadius}
                        onChange={(e) => {
                          const value = parseInt(e.target.value) || 100
                          const clampedValue = Math.min(Math.max(value, 10), 1000)
                          setFormData({...formData, geofenceRadius: clampedValue})
                        }}
                        placeholder="100"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        📍 Employees can check-in only within this radius from store location (10-1000 meters)
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label>Phone</Label>
                        <Input
                          type="tel"
                          value={formData.contact.phone}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          placeholder="9876543210 or +91-9876543210"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Enter 10 digit mobile number
                        </p>
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={formData.contact.email}
                          onChange={(e) => setFormData({
                            ...formData,
                            contact: {...formData.contact, email: e.target.value}
                          })}
                          placeholder="Enter email"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? 'Creating...' : 'Create Store'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Search & Filters */}
            <div className="mb-6 space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search stores by name, code, city, or state..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Status Filter */}
                <div>
                  <Label className="text-xs text-gray-600 dark:text-gray-400 mb-1.5 block">Status</Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Store Type Filter */}
                <div>
                  <Label className="text-xs text-gray-600 dark:text-gray-400 mb-1.5 block">Store Type</Label>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="warehouse">Warehouse</SelectItem>
                      <SelectItem value="office">Office</SelectItem>
                      <SelectItem value="field">Field</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* State Filter */}
                <div>
                  <Label className="text-xs text-gray-600 dark:text-gray-400 mb-1.5 block">State</Label>
                  <Select value={filterState} onValueChange={setFilterState}>
                    <SelectTrigger>
                      <SelectValue placeholder="All States" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      {uniqueStates.sort().map((state: any) => (
                        <SelectItem key={state} value={state.toLowerCase()}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* City Filter */}
                <div>
                  <Label className="text-xs text-gray-600 dark:text-gray-400 mb-1.5 block">City</Label>
                  <Input
                    placeholder="Filter by city..."
                    value={filterCity}
                    onChange={(e) => setFilterCity(e.target.value)}
                  />
                </div>
              </div>

              {/* Active Filters Summary */}
              {(filterStatus !== 'all' || filterType !== 'all' || filterState !== 'all' || filterCity || searchTerm) && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Active Filters:</span>
                  {searchTerm && (
                    <Badge variant="secondary" className="gap-1">
                      Search: {searchTerm}
                      <button onClick={() => setSearchTerm('')} className="ml-1 hover:text-red-600">×</button>
                    </Badge>
                  )}
                  {filterStatus !== 'all' && (
                    <Badge variant="secondary" className="gap-1">
                      Status: {filterStatus}
                      <button onClick={() => setFilterStatus('all')} className="ml-1 hover:text-red-600">×</button>
                    </Badge>
                  )}
                  {filterType !== 'all' && (
                    <Badge variant="secondary" className="gap-1">
                      Type: {filterType}
                      <button onClick={() => setFilterType('all')} className="ml-1 hover:text-red-600">×</button>
                    </Badge>
                  )}
                  {filterState !== 'all' && (
                    <Badge variant="secondary" className="gap-1">
                      State: {filterState}
                      <button onClick={() => setFilterState('all')} className="ml-1 hover:text-red-600">×</button>
                    </Badge>
                  )}
                  {filterCity && (
                    <Badge variant="secondary" className="gap-1">
                      City: {filterCity}
                      <button onClick={() => setFilterCity('')} className="ml-1 hover:text-red-600">×</button>
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchTerm('')
                      setFilterStatus('all')
                      setFilterType('all')
                      setFilterState('all')
                      setFilterCity('')
                    }}
                    className="text-sm"
                  >
                    Clear All
                  </Button>
                </div>
              )}

              {/* Results Count */}
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Showing <span className="font-semibold">{filteredStores.length}</span> of <span className="font-semibold">{stores.length}</span> stores
              </div>
            </div>

            {/* Stores List */}
            {loading ? (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400">Loading stores...</p>
              </div>
            ) : filteredStores.length === 0 ? (
              <div className="text-center py-8">
                <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No stores found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredStores.map((store: any) => (
                  <Card key={store._id || store.id}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Building className="h-5 w-5 text-blue-600" />
                            <h3 className="text-lg font-semibold">{store.name || store.storeName}</h3>
                            <Badge>{store.code || store.storeCode}</Badge>
                            {store.status && (
                              <Badge className={store.status === 'Active' || store.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                {store.status}
                              </Badge>
                            )}
                          </div>
                          <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                            {store.address && (
                              <div className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span className="break-words">{formatAddress(store.address)}</span>
                              </div>
                            )}
                            {store.contact?.phone && (
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 flex-shrink-0" />
                                <span>{store.contact.phone}</span>
                              </div>
                            )}
                            {store.contact?.email && (
                              <div className="flex items-start gap-2">
                                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span className="break-all">{store.contact.email}</span>
                              </div>
                            )}
                            {store.employees && (
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 flex-shrink-0" />
                                <span>{store.employees} employees</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2">
                          <Link href={`/stores/${store.id}`}>
                            <Button variant="outline" size="sm" className="flex-1 md:flex-none w-full">
                              <Eye className="h-4 w-4 md:mr-1" />
                              <span className="hidden md:inline">View</span>
                            </Button>
                          </Link>
                          <Link href={`/stores/${store.id}/edit`}>
                            <Button variant="outline" size="sm" className="flex-1 md:flex-none w-full">
                              <Edit className="h-4 w-4 md:mr-1" />
                              <span className="hidden md:inline">Edit</span>
                            </Button>
                          </Link>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 md:flex-none" 
                            onClick={() => handleDeleteStore(store._id || store.id)}
                            title="Delete Store"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}