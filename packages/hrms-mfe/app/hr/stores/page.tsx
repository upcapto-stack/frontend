'use client'

import React, { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Users,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle
} from 'lucide-react'

// Store Management Page Component
export default function StoreManagementPage() {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock data for demonstration
  const mockStores = [
    {
      id: '1',
      name: 'Mumbai Central Store',
      address: '123, MG Road, Fort',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 22 1234 5678',
      email: 'mumbai@company.com',
      status: 'ACTIVE',
      employeeCount: 15,
      manager: 'Ramesh Gupta',
      openingDate: '2020-01-15',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Delhi NCR Store',
      address: '456, CP Market, Connaught Place',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      phone: '+91 11 2345 6789',
      email: 'delhi@company.com',
      status: 'ACTIVE',
      employeeCount: 12,
      manager: 'Kavita Singh',
      openingDate: '2021-03-01',
      lastUpdated: '2024-01-14'
    },
    {
      id: '3',
      name: 'Bangalore Central Store',
      address: '789, Brigade Road, MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      phone: '+91 80 3456 7890',
      email: 'bangalore@company.com',
      status: 'ACTIVE',
      employeeCount: 18,
      manager: 'Suresh Kumar',
      openingDate: '2019-06-15',
      lastUpdated: '2024-01-13'
    },
    {
      id: '4',
      name: 'Chennai Express Store',
      address: '321, Anna Salai, T. Nagar',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600017',
      phone: '+91 44 4567 8901',
      email: 'chennai@company.com',
      status: 'INACTIVE',
      employeeCount: 0,
      manager: 'Amit Patel',
      openingDate: '2022-01-10',
      lastUpdated: '2024-01-10'
    }
  ]

  useEffect(() => {
    setStores(mockStores)
  }, [])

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

  const handleViewStore = (store: any) => {
    console.log('View store:', store)
  }

  const handleEditStore = (store: any) => {
    console.log('Edit store:', store)
  }

  const handleDeleteStore = (store: any) => {
    if (confirm('Are you sure you want to delete this store?')) {
      setStores(stores.filter(s => s.id !== store.id))
    }
  }

  const handleManageEmployees = (store: any) => {
    console.log('Manage employees for store:', store)
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Store Management</h1>
              <p className="text-gray-200 mt-1">Manage your store locations and operations</p>
            </div>
            <div className="flex gap-2">
            </div>
          </div>
          
          {/* Stores Content */}
          <Card>
            <CardHeader>
              <CardTitle>Stores</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Store management functionality coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}