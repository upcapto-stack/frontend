'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building, MapPin, Phone, Mail, Users, DollarSign, Edit, Calendar, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default function StoreViewPage() {
  const router = useRouter()
  const params = useParams()
  const storeId = params?.id as string
  const [store, setStore] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const fetchStore = async () => {
      setLoading(true)
      try {
        const { apiUtils } = await import('@etelios/shared')
        const response = (await apiUtils.get(`/api/hr/stores/${storeId}`)) as { data: unknown }
        setStore(response.data)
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

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this store? This action cannot be undone.')) {
      return
    }

    setDeleting(true)
    try {
      const { apiUtils } = await import('@etelios/shared')
      await apiUtils.delete(`/api/hr/stores/${storeId}`)
      alert('Store deleted successfully!')
      router.push('/stores')
    } catch (error: any) {
      console.error('Error deleting store:', error)
      alert(error?.response?.data?.message || error?.message || 'Failed to delete store. Please try again.')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading store details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 mb-4">Store not found</p>
            <Link href="/stores">
              <Button>Back to Stores</Button>
            </Link>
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
          <div className="flex items-center justify-between mb-4">
            <Link href="/stores">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Stores
              </Button>
            </Link>
            <div className="flex gap-2">
              <Link href={`/stores/${storeId}/edit`}>
                <Button className="flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Edit Store
                </Button>
              </Link>
              <Button 
                variant="destructive" 
                className="flex items-center gap-2"
                onClick={handleDelete}
                disabled={deleting}
              >
                <Trash2 className="h-4 w-4" />
                {deleting ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Store Details</h1>
        </div>

        {/* Store Info Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Building className="h-8 w-8 text-blue-600" />
                <div>
                  <CardTitle className="text-2xl">{store.name || store.storeName}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge>{store.code || store.storeCode}</Badge>
                    {store.status && (
                      <Badge className={store.status === 'Active' || store.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {store.status}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Address Section */}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  Address
                </h3>
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  {store.address && (
                    <div className="space-y-2 text-gray-700 dark:text-gray-300">
                      {typeof store.address === 'string' ? (
                        <p>{store.address}</p>
                      ) : (
                        <>
                          <p>{store.address.street}</p>
                          <p>{store.address.city}, {store.address.state}</p>
                          <p>{store.address.country || 'India'} - {store.address.zipCode}</p>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Section */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {store.contact?.phone && (
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <Phone className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                        <p className="font-medium">{store.contact.phone}</p>
                      </div>
                    </div>
                  )}
                  {store.contact?.email && (
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                        <p className="font-medium break-all">{store.contact.email}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Location Coordinates */}
              {store.coordinates && (store.coordinates.latitude || store.coordinates.longitude) && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    Location Coordinates
                  </h3>
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Latitude</p>
                        <p className="font-mono font-semibold">{store.coordinates.latitude}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Longitude</p>
                        <p className="font-mono font-semibold">{store.coordinates.longitude}</p>
                      </div>
                    </div>
                    {store.geofenceRadius && (
                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Geofence Radius</p>
                        <p className="font-semibold">{store.geofenceRadius} meters</p>
                      </div>
                    )}
                    {store.googleMapsUrl && (
                      <div className="mt-3">
                        <a 
                          href={store.googleMapsUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 text-sm underline"
                        >
                          View on Google Maps →
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Statistics */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Statistics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-5 w-5 text-purple-600" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Employees</p>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{store.employees || store.employeeCount || 0}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Revenue</p>
                    </div>
                    <p className="text-2xl font-bold text-green-600">
                      {store.revenue ? `₹${(store.revenue / 100000).toFixed(1)}L` : '₹0'}
                    </p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">Created</p>
                    </div>
                    <p className="text-sm font-medium text-blue-600">
                      {store.createdAt ? new Date(store.createdAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
