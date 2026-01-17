'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Badge } from '@/components/ui/badge'
import { Building2, ArrowLeft, Users, DollarSign, Calendar, Globe, Mail, Phone, BarChart3, Activity, CheckCircle, AlertCircle, Clock, Eye, TrendingUp } from 'lucide-react'
import Link from 'next/link'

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
        // TODO: Replace with actual API call using service layer
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const demoCompany: Company = {
          id: resolvedParams.companyId,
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
        
        setCompany(demoCompany)
      } catch (error) {
        console.error('Error fetching company:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCompany()
  }, [resolvedParams.companyId])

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

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading company details...</p>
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
            <Building2 className="mx-auto h-12 w-12 text-gray-200" />
            <h3 className="mt-2 text-sm font-medium text-white">Company not found</h3>
            <p className="mt-1 text-sm text-gray-200">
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
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {company.name}
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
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
          <p className="text-gray-200 mt-2">
            Platform Admin - READ-ONLY Overview. Company management is tenant-operational.
          </p>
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
                <p className="text-xl sm:text-2xl font-semibold text-white">{company.users}</p>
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
                <p className="text-xl sm:text-2xl font-semibold text-white">${company.revenue.toLocaleString()}</p>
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
                  {getStatusIcon(company.status)}
                  <span className={`text-sm font-medium ${getStatusColor(company.status).split(' ')[0]}`}>
                    {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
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
                  {new Date(company.lastActive).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Company Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 lg:mb-8">
          {/* Basic Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-4">
              Basic Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-200">Company Name</Label>
                <p className="mt-1 text-sm text-white">{company.name}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Domain</Label>
                <p className="mt-1 text-sm text-white">{company.domain}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Status</Label>
                <div className="mt-1">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(company.status)}`}>
                    {getStatusIcon(company.status)}
                    <span className="ml-1">{company.status.charAt(0).toUpperCase() + company.status.slice(1)}</span>
                  </span>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Plan</Label>
                <p className="mt-1 text-sm text-white capitalize">{company.plan}</p>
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
                <p className="mt-1 text-sm text-white">{company.email}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Phone</Label>
                <p className="mt-1 text-sm text-white">{company.phone}</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-200">Address</Label>
                <p className="mt-1 text-sm text-white">{company.address}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-200">City</Label>
                  <p className="mt-1 text-sm text-white">{company.city}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-200">Country</Label>
                  <p className="mt-1 text-sm text-white">{company.country}</p>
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
          <p className="text-sm text-white">{company.description}</p>
        </div>
      </div>
    </AdminLayout>
  )
}
