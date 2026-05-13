'use client'

import React, { useState } from 'react'
import { useHrStoresQuery } from '@/core/hooks'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Users,
  Search,
  Eye,
  CheckCircle,
  XCircle,
} from 'lucide-react'
import { getAuthHeaders } from '@/lib/api-auth'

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

type StoreRow = {
  id: string
  name: string
  city: string
  state: string
  status: string
  [key: string]: unknown
}

// HR view of stores — read-only. Store CRUD lives at /tenant-admin/stores in shell.
export default function StoreManagementPage() {
  const { data: storesData = [], isPending: loading } = useHrStoresQuery()
  const stores = storesData as StoreRow[]
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.state.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || store.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'INACTIVE': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: XCircle }
    }
  }

  const handleViewStore = async (store: any) => {
    try {
      const response = await fetch(`/api/hr/stores/${store.id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success && result.data) {
          // Open store details modal or navigate to detail page
          alert(`Store: ${result.data.name || store.name}\nCode: ${result.data.code || store.code}\nStatus: ${result.data.status || store.status}`)
        }
      }
    } catch (error) {
      console.error('Error viewing store:', error)
      alert('Failed to load store details')
    }
  }


  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Stores (HR View)</h1>
              <p className="text-gray-200 mt-1">Staff and headcount per store</p>
            </div>
          </div>

          {/* Info note — CRUD moved */}
          <div className="rounded-md border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 p-3 text-sm text-blue-800 dark:text-blue-300">
            To create or manage stores, visit Store Management in your admin dashboard.
          </div>

          {/* Search and Filter */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search stores by name, city, or state..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="all">All Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Stores List */}
              {loading ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 dark:text-gray-400">Loading stores...</p>
                </div>
              ) : filteredStores.length === 0 ? (
                <div className="text-center py-8">
                  <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No stores found</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredStores.map((store: any) => {
                    const statusBadge = getStatusBadge(store.status)
                    const StatusIcon = statusBadge.icon
                    return (
                      <Card key={store._id || store.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">{store.name || store.storeName}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{store.code || store.storeCode}</p>
                              </div>
                            </div>
                            <Badge className={statusBadge.bg}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {store.status}
                            </Badge>
                          </div>

                          <div className="space-y-2 mb-4">
                            {store.address && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <MapPin className="h-4 w-4" />
                                <span>{formatAddress(store.address)}</span>
                              </div>
                            )}
                            {(store.city || store.state) && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <MapPin className="h-4 w-4" />
                                <span>{[store.city, store.state].filter(Boolean).join(', ')}</span>
                              </div>
                            )}
                            {store.phone && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <Phone className="h-4 w-4" />
                                <span>{store.phone}</span>
                              </div>
                            )}
                            {store.email && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <Mail className="h-4 w-4" />
                                <span>{store.email}</span>
                              </div>
                            )}
                            {store.employees && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <Users className="h-4 w-4" />
                                <span>{store.employees} employees</span>
                              </div>
                            )}
                          </div>

                          <div className="flex gap-2 pt-4 border-t">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewStore(store)}
                              className="flex-1"
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}