'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Badge } from '@/components/ui/badge'
import { Building2, ArrowLeft, Users, DollarSign, Calendar, Globe, Mail, Phone, BarChart3, Activity, CheckCircle, AlertCircle, Clock, Eye, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

interface Company {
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

interface CompanyOverviewPageProps {
  params: Promise<{ companyId: string }>
}

export default function CompanyOverviewPage({ params }: CompanyOverviewPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [company, setCompany] = useState<Company | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCompany = async () => {
      setLoading(true)
      try {
        // Fetch from API route which proxies to backend
        const response = await fetchWithBrowserAuth(`/api/tenants/${resolvedParams.companyId}`, {
          headers: { 'Content-Type': 'application/json' },
        })
        
        if (!response.ok) {
          throw new Error(`Failed to fetch company: ${response.status}`)
        }
        
        const result = await response.json()
        
        if (result.success && result.data) {
          // Map backend data to Company interface
          const backendCompany = result.data
          const mappedCompany: Company = {
            id: backendCompany.id || resolvedParams.companyId,
            name: backendCompany.name || 'Unknown Company',
            domain: backendCompany.domain || 'N/A',
            email: backendCompany.email || 'N/A',
            phone: backendCompany.phone || 'N/A',
            status: backendCompany.status || 'active',
            plan: backendCompany.plan || 'basic',
            users: backendCompany.users || 0,
            createdAt: backendCompany.createdAt || new Date().toISOString(),
            lastActive: backendCompany.lastActive || backendCompany.createdAt || new Date().toISOString(),
            revenue: backendCompany.revenue || 0,
            primaryColor: backendCompany.primaryColor || '#3B82F6',
            secondaryColor: backendCompany.secondaryColor || '#1E40AF',
            description: backendCompany.description || 'No description available.',
            address: backendCompany.address?.street || backendCompany.address || 'N/A',
            city: backendCompany.address?.city || 'N/A',
            country: backendCompany.address?.country || 'N/A'
          }
          
          setCompany(mappedCompany)
          console.log('✅ Company data loaded:', mappedCompany.name)
        } else {
          console.error('❌ Invalid API response:', result)
          setCompany(null)
        }
      } catch (error) {
        console.error('❌ Error fetching company:', error)
        setCompany(null)
      } finally {
        setLoading(false)
      }
    }

    fetchCompany()
  }, [resolvedParams.companyId])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-700 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive': return 'text-yellow-700 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'suspended': return 'text-red-700 bg-red-100 dark:bg-red-900/20 dark:text-red-400'
      default: return 'text-gray-700 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400'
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

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto"></div>
            <p className="mt-4 text-gray-700 dark:text-gray-300">Loading company details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!company) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Building2 className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">Company not found</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              The company you're looking for doesn't exist.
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
              onClick={() => router.push('/platform/companies')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Companies</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                {company.name}
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50 dark:text-yellow-300">
                READ-ONLY
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Link href={`/platform/companies/${company.id}/usage`}>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Usage
                </Button>
              </Link>
              <Link href={`/platform/companies/${company.id}/limits`}>
                <Button variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Limits
                </Button>
              </Link>
              <Link href={`/platform/companies/${company.id}/billing`}>
                <Button variant="outline" size="sm">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Billing
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Platform Admin - READ-ONLY Overview. Company management is tenant-operational.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 lg:mb-8">
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">{company.users}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Revenue</p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">${company.revenue.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</p>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(company.status)}
                  <span className={`text-sm font-medium ${getStatusColor(company.status).split(' ')[0]}`}>
                    {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Active</p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
                  {new Date(company.lastActive).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Company Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 lg:mb-8">
          {/* Basic Information */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-6 transition-colors">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Basic Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Company Name</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.name}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Domain</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.domain}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</Label>
                <div className="mt-1">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(company.status)}`}>
                    {getStatusIcon(company.status)}
                    <span className="ml-1">{company.status.charAt(0).toUpperCase() + company.status.slice(1)}</span>
                  </span>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Plan</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100 capitalize">{company.plan}</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-6 transition-colors">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Email</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.email}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Phone</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.phone}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Address</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.address}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">City</Label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.city}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Country</Label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{company.country}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-6 transition-colors">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Description
          </h3>
          <p className="text-sm text-gray-900 dark:text-gray-100">{company.description}</p>
        </div>
      </div>
    </AdminLayout>
  )
}
