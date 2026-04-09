'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Gift, Edit, DollarSign, Users, Building, Calendar, Loader2 } from 'lucide-react'
import { getAuthHeaders } from '@/lib/api-auth'

export default function ViewBenefitPage() {
  const params = useParams()
  const benefitId = params?.id as string
  const [benefit, setBenefit] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBenefit = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/benefits?id=${benefitId}`, {
          headers: getAuthHeaders(),
          credentials: 'include',
        })
        const data = await response.json()
        
        if (data.success && data.data) {
          setBenefit(Array.isArray(data.data) ? data.data[0] : data.data)
        }
      } catch (error) {
        console.error('Error fetching benefit:', error)
      } finally {
        setLoading(false)
      }
    }

    if (benefitId) {
      fetchBenefit()
    }
  }, [benefitId])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Expired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Expired</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Mandatory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Mandatory</Badge>
      case 'Optional':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Optional</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{type}</Badge>
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 pt-4">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading benefit details...</span>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (!benefit) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 pt-4">
          <div className="text-center py-12">
            <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-300">Benefit not found</p>
            <Link href="/benefits/list" className="mt-4 inline-block">
              <Button variant="outline">Back to List</Button>
            </Link>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Link href="/benefits/list">
                <Button variant="ghost" size="sm" className="p-2">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  {benefit.name}
                </h1>
              </div>
            </div>
            <Link href={`/benefits/edit/${benefit.id}`}>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </Link>
          </div>
        </div>

        {/* Benefit Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Benefit Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</Label>
                  <p className="text-base font-semibold text-gray-900 dark:text-white mt-1">{benefit.name}</p>
                </div>
                {benefit.description && (
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Description</Label>
                    <p className="text-base text-gray-700 dark:text-gray-300 mt-1">{benefit.description}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</Label>
                    <div className="mt-1">
                      <Badge variant="outline" className="border-gray-300 dark:border-gray-600">
                        {benefit.category}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Type</Label>
                    <div className="mt-1">
                      {getTypeBadge(benefit.type)}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</Label>
                    <div className="mt-1">
                      {getStatusBadge(benefit.status)}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Cost</Label>
                    <div className="flex items-center gap-1 mt-1">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <p className="text-base font-semibold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Info */}
          <div className="space-y-6">
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Additional Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {benefit.provider && (
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Building className="h-4 w-4" />
                      Provider
                    </Label>
                    <p className="text-base text-gray-900 dark:text-white mt-1">{benefit.provider}</p>
                  </div>
                )}
                {benefit.coverage && (
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Coverage</Label>
                    <p className="text-base text-gray-900 dark:text-white mt-1">{benefit.coverage}</p>
                  </div>
                )}
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Enrollment
                  </Label>
                  <p className="text-base font-semibold text-gray-900 dark:text-white mt-1">{benefit.enrollment || 0} employees</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Utilization</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${Math.min(benefit.utilization || 0, 100)}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.utilization || 0}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

