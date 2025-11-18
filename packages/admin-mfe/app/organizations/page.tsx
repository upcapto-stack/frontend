'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Search, Building2, Edit, Trash2, Users, Settings, Eye, Filter, User } from 'lucide-react'

export default function OrganizationsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [organizations, setOrganizations] = useState([
    {
      id: '1',
      name: 'Lenstrack Optical',
      code: 'LTO',
      type: 'Retail',
      status: 'active',
      employees: 156,
      stores: 12,
      createdAt: '2024-01-15',
      plan: 'Enterprise'
    },
    {
      id: '2',
      name: 'Eyekra Tech',
      code: 'ETH',
      type: 'E-commerce',
      status: 'active',
      employees: 45,
      stores: 0,
      createdAt: '2024-02-10',
      plan: 'Pro'
    },
    {
      id: '3',
      name: 'Watt Living',
      code: 'WTL',
      type: 'Retail',
      status: 'active',
      employees: 89,
      stores: 8,
      createdAt: '2024-03-05',
      plan: 'Business'
    }
  ])

  const filteredOrgs = organizations.filter(org =>
    org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.code.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Button handlers
  const handleAddOrganization = () => {
    router.push('/organizations/new')
  }

  const handleViewOrganization = (orgId: string) => {
    router.push(`/organizations/${orgId}`)
  }

  const handleEditOrganization = (orgId: string) => {
    router.push(`/organizations/${orgId}/edit`)
  }

  const handleDeleteOrganization = (orgId: string, orgName: string) => {
    if (confirm(`Are you sure you want to delete organization "${orgName}"?`)) {
      setOrganizations(prev => prev.filter(org => org.id !== orgId))
      alert('Organization deleted successfully!')
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <Building2 className="h-8 w-8 mr-3 text-blue-600" />
                Organizations
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                Manage your business units and organizations
              </p>
            </div>
            <Button 
              onClick={handleAddOrganization}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Organization
            </Button>
          </div>
        </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200 dark:border-gray-700 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">Total Organizations</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{organizations.length}</p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-200">Total Employees</p>
              <p className="text-2xl font-bold text-white mt-1">
                {organizations.reduce((sum, org) => sum + org.employees, 0)}
              </p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Users className="h-6 w-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-200">Total Stores</p>
              <p className="text-2xl font-bold text-white mt-1">
                {organizations.reduce((sum, org) => sum + org.stores, 0)}
              </p>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Building2 className="h-6 w-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-200">Active</p>
              <p className="text-2xl font-bold text-white mt-1">
                {organizations.filter(org => org.status === 'active').length}
              </p>
            </div>
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <Settings className="h-6 w-6 text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 p-6 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input
              type="text"
              placeholder="Search organizations..."
              className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/20 text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select className="px-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white">
            <option>All Types</option>
            <option>Retail</option>
            <option>E-commerce</option>
            <option>Hybrid</option>
          </select>
          <select className="px-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white">
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      {/* Organizations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrgs.map((org) => (
          <div
            key={org.id}
            className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-lg transition-shadow p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Building2 className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {org.name}
                  </h3>
                  <p className="text-sm text-gray-200">{org.code}</p>
                </div>
              </div>
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs font-medium rounded-full">
                {org.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-200">Type</span>
                <span className="text-sm font-medium text-white">{org.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-200">Plan</span>
                <span className="text-sm font-medium text-white">{org.plan}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-200">Employees</span>
                <span className="text-sm font-medium text-white">{org.employees}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-200">Stores</span>
                <span className="text-sm font-medium text-white">{org.stores}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/20">
              <span className="text-xs text-gray-200">
                Created: {new Date(org.createdAt).toLocaleDateString()}
              </span>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </AdminLayout>
  )
}

