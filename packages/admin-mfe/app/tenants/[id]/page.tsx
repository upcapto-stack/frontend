'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Building2, ArrowLeft, Edit, Save, X, Users, DollarSign, Calendar, Globe, Mail, Phone, Settings, BarChart3, Activity, CheckCircle, AlertCircle, Clock, User, Info, Check, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Mail as MailIcon, Phone as PhoneIcon, Globe as GlobeIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

interface Tenant {
  id: string
  name: string
  domain: string
  email: string
  phone: string
  status: 'active' | 'inactive' | 'suspended'
  plan: 'basic' | 'premium' | 'enterprise'
  users: number
  createdAt: string
  lastActive: string
  revenue: number
  primaryColor: string
  secondaryColor: string
  description: string
  address: string
  city: string
  country: string
}

interface TenantDetailsPageProps {
  params: Promise<{ id: string }>
}

export default function TenantDetailsPage({ params }: TenantDetailsPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [tenant, setTenant] = useState<Tenant | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState<Partial<Tenant>>({})

  useEffect(() => {
    // Simulate API call
    const fetchTenant = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Demo tenant data
      const demoTenant: Tenant = {
        id: resolvedParams.id,
        name: 'Acme Corporation',
        domain: 'acme.etelios.com',
        email: 'admin@acme.com',
        phone: '+1 (555) 123-4567',
        status: 'active',
        plan: 'enterprise',
        users: 150,
        createdAt: '2024-01-15',
        lastActive: '2024-12-19',
        revenue: 25000,
        primaryColor: '#3B82F6',
        secondaryColor: '#1E40AF',
        description: 'Leading technology company specializing in innovative solutions.',
        address: '123 Business Street',
        city: 'New York',
        country: 'United States'
      }
      
      setTenant(demoTenant)
      setLoading(false)
    }

    fetchTenant()
  }, [resolvedParams.id])

  const handleEdit = () => {
    setEditData(tenant || {})
    setEditing(true)
  }

  const handleSave = () => {
    if (tenant) {
      setTenant({ ...tenant, ...editData })
      setEditing(false)
    }
  }

  const handleCancel = () => {
    setEditData({})
    setEditing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'suspended': return 'text-red-400 bg-red-100 dark:bg-red-900/20 dark:text-red-400'
      default: return 'text-gray-200 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />
      case 'inactive': return <Clock className="h-4 w-4" />
      case 'suspended': return <AlertCircle className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'basic': return 'text-blue-400 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400'
      case 'premium': return 'text-purple-400 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400'
      case 'enterprise': return 'text-orange-400 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400'
      default: return 'text-gray-200 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-200'
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading tenant details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!tenant) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Building2 className="mx-auto h-12 w-12 text-gray-200" />
            <h3 className="mt-2 text-sm font-medium text-white">Tenant not found</h3>
            <p className="mt-1 text-sm text-gray-200">
              The tenant you&apos;re looking for doesn&apos;t exist.
            </p>
            <div className="mt-6">
              <Button onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {tenant.name}
              </h1>
              <p className="text-gray-200 mt-2">
                Tenant Details & Management
              </p>
            </div>
            <div className="flex items-center space-x-3">
              {!editing ? (
                <Button onClick={handleEdit} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Tenant
                </Button>
              ) : (
                <div className="flex space-x-2">
                  <Button onClick={handleCancel} variant="outline">
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 lg:mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 sm:p-6 transition-colors">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-200">Total Users</p>
                <p className="text-xl sm:text-2xl font-semibold text-white">{tenant.users}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 sm:p-6 transition-colors">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-green-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-200">Revenue</p>
                <p className="text-xl sm:text-2xl font-semibold text-white">${tenant.revenue.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 sm:p-6 transition-colors">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-200">Status</p>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(tenant.status)}
                  <span className={`text-sm font-medium ${getStatusColor(tenant.status).split(' ')[0]}`}>
                    {tenant.status.charAt(0).toUpperCase() + tenant.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 sm:p-6 transition-colors">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-orange-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-200">Last Active</p>
                <p className="text-xl sm:text-2xl font-semibold text-white">
                  {new Date(tenant.lastActive).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tenant Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 lg:mb-8">
          {/* Basic Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-4">
              Basic Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-200">Company Name</Label>
                {editing ? (
                  <Input
                    value={editData.name || tenant.name}
                    onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                    className="mt-1 bg-white/20 border-white/30 text-white"
                  />
                ) : (
                  <p className="mt-1 text-sm text-white">{tenant.name}</p>
                )}
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Domain</Label>
                {editing ? (
                  <Input
                    value={editData.domain || tenant.domain}
                    onChange={(e) => setEditData(prev => ({ ...prev, domain: e.target.value }))}
                    className="mt-1 bg-white/20 border-white/30 text-white"
                  />
                ) : (
                  <p className="mt-1 text-sm text-white">{tenant.domain}</p>
                )}
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Status</Label>
                {editing ? (
                  <select
                    value={editData.status || tenant.status}
                    onChange={(e) => setEditData(prev => ({ ...prev, status: e.target.value as 'active' | 'inactive' | 'suspended' }))}
                    className="mt-1 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </select>
                ) : (
                  <div className="mt-1">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(tenant.status)}`}>
                      {getStatusIcon(tenant.status)}
                      <span className="ml-1">{tenant.status.charAt(0).toUpperCase() + tenant.status.slice(1)}</span>
                    </span>
                  </div>
                )}
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Plan</Label>
                {editing ? (
                  <select
                    value={editData.plan || tenant.plan}
                    onChange={(e) => setEditData(prev => ({ ...prev, plan: e.target.value as 'basic' | 'premium' | 'enterprise' }))}
                    className="mt-1 block w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
                  >
                    <option value="basic">Basic</option>
                    <option value="premium">Premium</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                ) : (
                  <div className="mt-1">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlanColor(tenant.plan)}`}>
                      {tenant.plan.charAt(0).toUpperCase() + tenant.plan.slice(1)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-200">Email</Label>
                {editing ? (
                  <Input
                    type="email"
                    value={editData.email || tenant.email}
                    onChange={(e) => setEditData(prev => ({ ...prev, email: e.target.value }))}
                    className="mt-1 bg-white/20 border-white/30 text-white"
                  />
                ) : (
                  <p className="mt-1 text-sm text-white">{tenant.email}</p>
                )}
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Phone</Label>
                {editing ? (
                  <Input
                    value={editData.phone || tenant.phone}
                    onChange={(e) => setEditData(prev => ({ ...prev, phone: e.target.value }))}
                    className="mt-1 bg-white/20 border-white/30 text-white"
                  />
                ) : (
                  <p className="mt-1 text-sm text-white">{tenant.phone}</p>
                )}
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Address</Label>
                {editing ? (
                  <Input
                    value={editData.address || tenant.address}
                    onChange={(e) => setEditData(prev => ({ ...prev, address: e.target.value }))}
                    className="mt-1 bg-white/20 border-white/30 text-white"
                  />
                ) : (
                  <p className="mt-1 text-sm text-white">{tenant.address}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-200">City</Label>
                  {editing ? (
                    <Input
                      value={editData.city || tenant.city}
                      onChange={(e) => setEditData(prev => ({ ...prev, city: e.target.value }))}
                      className="mt-1 bg-white/20 border-white/30 text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-white">{tenant.city}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-200">Country</Label>
                  {editing ? (
                    <Input
                      value={editData.country || tenant.country}
                      onChange={(e) => setEditData(prev => ({ ...prev, country: e.target.value }))}
                      className="mt-1 bg-white/20 border-white/30 text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-white">{tenant.country}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
          <h3 className="text-lg font-semibold text-white mb-4">
            Description
          </h3>
          {editing ? (
            <textarea
              value={editData.description || tenant.description}
              onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2 border border-white/30 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white/20 text-white"
            />
          ) : (
            <p className="text-sm text-white">{tenant.description}</p>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}