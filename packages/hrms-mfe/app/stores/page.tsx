'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building, Plus, Edit, Eye, Trash2, Users, DollarSign, MapPin, Phone, Mail, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function StoreManagementPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    storeName: '',
    storeCode: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    manager: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const storeStats = [
    { title: 'Total Stores', value: '15', color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
    { title: 'Active Stores', value: '12', color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'Total Employees', value: '1,250', color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
    { title: 'Total Revenue', value: '₹2.5M', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' }
  ]

  const states = [
    'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 
    'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Kerala', 'Punjab'
  ]

  const managers = [
    'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.',
    'Sarah K.', 'David L.', 'Lisa P.', 'Tom H.', 'Emma W.'
  ]

  const stores = [
    {
      id: 'ST-001',
      name: 'Store A',
      code: 'ST001',
      address: '123 Main Street',
      city: 'Mumbai',
      manager: 'John Doe',
      employees: 150,
      status: 'Active',
      revenue: '₹500,000'
    },
    {
      id: 'ST-002',
      name: 'Store B',
      code: 'ST002',
      address: '456 Oak Avenue',
      city: 'Delhi',
      manager: 'Jane Smith',
      employees: 120,
      status: 'Active',
      revenue: '₹450,000'
    },
    {
      id: 'ST-003',
      name: 'Store C',
      code: 'ST003',
      address: '789 Pine Road',
      city: 'Bangalore',
      manager: 'Bob Wilson',
      employees: 100,
      status: 'Active',
      revenue: '₹400,000'
    },
    {
      id: 'ST-004',
      name: 'Store D',
      code: 'ST004',
      address: '321 Elm Street',
      city: 'Chennai',
      manager: 'Alice M.',
      employees: 80,
      status: 'Inactive',
      revenue: '₹300,000'
    },
    {
      id: 'ST-005',
      name: 'Store E',
      code: 'ST005',
      address: '654 Maple Avenue',
      city: 'Kolkata',
      manager: 'Mike R.',
      employees: 90,
      status: 'Active',
      revenue: '₹350,000'
    }
  ]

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.storeName) newErrors.storeName = 'Store name is required'
    if (!formData.storeCode) newErrors.storeCode = 'Store code is required'
    if (!formData.address) newErrors.address = 'Address is required'
    if (!formData.city) newErrors.city = 'City is required'
    if (!formData.state) newErrors.state = 'State is required'
    if (!formData.pincode) newErrors.pincode = 'Pincode is required'
    if (!formData.manager) newErrors.manager = 'Manager is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Store data:', formData)
      // Reset form
      setFormData({
        storeName: '',
        storeCode: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        manager: ''
      })
    } catch (error) {
      console.error('Error saving store:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Store Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage store locations and operations</p>
        </div>

        {/* Stores Content */}
        <Card>
          <CardHeader>
            <CardTitle>Stores</CardTitle>
            <CardDescription>View and manage all stores</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Store management functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}