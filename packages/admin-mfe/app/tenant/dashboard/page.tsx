'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Building2, Users, Settings, Shield, Palette, Globe, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, CheckCircle, AlertTriangle, User, Key, Info, Check, Settings as SettingsIcon, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Shield as ShieldIcon, Key as KeyIcon, Globe as GlobeIcon, RefreshCw as RefreshIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface TenantData {
  currentTenant: {
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    storage: number
    branding: {
      logo: string
      primaryColor: string
      secondaryColor: string
    }
  }
  allTenants: Array<{
    id: string
    name: string
    domain: string
    status: 'active' | 'inactive' | 'suspended'
    users: number
    createdAt: string
  }>
  tenantStats: {
    totalTenants: number
    activeTenants: number
    totalUsers: number
    totalStorage: number
  }
  recentActivities: Array<{
    id: string
    tenant: string
    action: string
    timestamp: string
    status: 'success' | 'warning' | 'error'
  }>
}

export default function TenantDashboard() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchTenantData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: TenantData = {
          currentTenant: {
            id: 'tenant-1',
            name: 'Optical Store A',
            domain: 'storea.etelios.com',
            status: 'active',
            users: 25,
            storage: 2.5,
            branding: {
              logo: '/logo-store-a.png',
              primaryColor: '#3B82F6',
              secondaryColor: '#1E40AF'
            }
          },
          allTenants: [
            { id: 'tenant-1', name: 'Optical Store A', domain: 'storea.etelios.com', status: 'active', users: 25, createdAt: '2024-01-01' },
            { id: 'tenant-2', name: 'Optical Store B', domain: 'storeb.etelios.com', status: 'active', users: 18, createdAt: '2024-01-15' },
            { id: 'tenant-3', name: 'Optical Store C', domain: 'storec.etelios.com', status: 'inactive', users: 12, createdAt: '2024-02-01' }
          ],
          tenantStats: {
            totalTenants: 3,
            activeTenants: 2,
            totalUsers: 55,
            totalStorage: 7.5
          },
          recentActivities: [
            { id: '1', tenant: 'Optical Store A', action: 'User created', timestamp: '2024-01-15 10:30', status: 'success' },
            { id: '2', tenant: 'Optical Store B', action: 'Branding updated', timestamp: '2024-01-15 09:45', status: 'success' },
            { id: '3', tenant: 'Optical Store C', action: 'Tenant suspended', timestamp: '2024-01-15 08:30', status: 'warning' }
          ]
        }
        setTenantData(mockData)
      } catch (error) {
        console.error('Error fetching tenant data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTenantData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenantData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load tenant data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Multi-Tenant Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage tenants, branding, and multi-company configurations
              </p>
            </div>
            <div className="flex gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Tenant
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}