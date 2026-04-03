'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, MapPin, Save } from 'lucide-react'
import Link from 'next/link'

export default function StoreEditPage() {
  const router = useRouter()
  const params = useParams()
  const storeId = params?.id as string
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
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
    status: 'active',
    store_type: 'retail'
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [coordinatesStatus, setCoordinatesStatus] = useState<'idle' | 'extracted' | 'error'>('idle')

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Andaman and Nicobar Islands', 'Chandigarh', 
    'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
    'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
  ]

  useEffect(() => {
    const fetchStore = async () => {
      setLoading(true)
      try {
        const { apiUtils } = await import('@etelios/shared')
        const response = (await apiUtils.get(`/api/hr/stores/${storeId}`)) as { data: unknown }
        const store = response.data as Record<string, any>

        if (store) {
          setFormData({
            name: store.name || store.storeName || '',
            code: store.code || store.storeCode || '',
            address: {
              street: store.address?.street || '',
              city: store.address?.city || '',
              state: store.address?.state || '',
              country: store.address?.country || 'India',
              zipCode: store.address?.zipCode || ''
            },
            contact: {
              phone: store.contact?.phone || '',
              email: store.contact?.email || ''
            },
            googleMapsUrl: store.googleMapsUrl || '',
            geofenceRadius: store.geofenceRadius || 100,
            coordinates: {
              latitude: store.coordinates?.latitude || 0,
              longitude: store.coordinates?.longitude || 0
            },
            status: store.status?.toLowerCase() || 'active',
            store_type: store.store_type || 'retail'
          })
        }
      } catch (error) {
        console.error('Error loading store:', error)
        alert('Failed to load store details')
      } finally {
        setLoading(false)
      }
    }

    if (storeId) {
      fetchStore()
    }
  }, [storeId])

  const extractCoordinatesFromUrl = (url: string): { latitude: number; longitude: number } | null => {
    if (!url) return null

    try {
      const pattern1 = /@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match1 = url.match(pattern1)
      if (match1) {
        return {
          latitude: parseFloat(match1[1]),
          longitude: parseFloat(match1[2])
        }
      }

      const pattern2 = /[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match2 = url.match(pattern2)
      if (match2) {
        return {
          latitude: parseFloat(match2[1]),
          longitude: parseFloat(match2[2])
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

    setSaving(true)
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

      console.log('📤 [Edit Store] Sending payload:', JSON.stringify(body, null, 2))

      await apiUtils.put(`/api/hr/stores/${storeId}`, body)
      alert('Store updated successfully!')
      router.push(`/stores/${storeId}`)
    } catch (error: any) {
      console.error('❌ Error updating store:', error)
      
      // Better error messages
      if (error.response?.data?.errors) {
        const backendErrors = error.response.data.errors
          .map((err: any) => `${err.field}: ${err.message}`)
          .join('\n')
        alert(`Backend validation failed:\n${backendErrors}`)
      } else if (error.response?.data?.message) {
        alert(`Error: ${error.response.data.message}`)
      } else {
        alert('Failed to update store. Please check console for details.')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link href={`/stores/${storeId}`}>
            <Button variant="outline" className="flex items-center gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Store Details
            </Button>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Edit Store</h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">Update store information</p>
        </div>

        {/* Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle>Store Information</CardTitle>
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

              {/* Store Type & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Store Type *</Label>
                  <Select
                    value={formData.store_type}
                    onValueChange={(value) => setFormData({...formData, store_type: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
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
                      <SelectValue />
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
                </div>

                {/* Manual Coordinates - Hidden as backend auto-extracts from Google Maps URL */}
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
                    placeholder="store@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" disabled={saving} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Link href={`/stores/${storeId}`}>
                  <Button type="button" variant="outline">Cancel</Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
