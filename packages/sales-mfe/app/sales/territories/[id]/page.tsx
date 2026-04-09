'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Edit,
  MapPin,
  Users,
  DollarSign,
  Target,
  Loader2,
  Map,
  User
} from 'lucide-react'

interface Territory {
  id: string
  name: string
  code: string
  region: string
  status: string
  manager: string
  assignedSalesReps: string[]
  totalCustomers: number
  totalRevenue: number
  targetRevenue: number
  description: string
  states: string[]
  notes?: string
}

export default function TerritoryViewPage() {
  const router = useRouter()
  const params = useParams()
  const territoryId = params?.id as string
  const [territory, setTerritory] = useState<Territory | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTerritory = async () => {
      try {
        const response = await fetchWithBrowserAuth(`/api/territories/${territoryId}`)
        const result = await response.json()
        
        if (result.success) {
          setTerritory(result.data)
        }
      } catch (error) {
        console.error('Error fetching territory:', error)
      } finally {
        setLoading(false)
      }
    }

    if (territoryId) {
      fetchTerritory()
    }
  }, [territoryId])

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      Active: 'bg-green-100 text-green-800',
      Pending: 'bg-yellow-100 text-yellow-800',
      Inactive: 'bg-gray-100 text-gray-800',
      Draft: 'bg-blue-100 text-blue-800'
    }
    return styles[status] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        </div>
      </AdminLayout>
    )
  }

  if (!territory) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#6B7280] mb-4">Territory not found</p>
            <Button onClick={() => router.push('/sales/territories')}>Back to Territories</Button>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const revenueAchievement = territory.targetRevenue > 0
    ? Math.round((territory.totalRevenue / territory.targetRevenue) * 100)
    : 0

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold text-[#111827]">{territory.name}</h1>
              <p className="text-sm text-[#6B7280]">Territory Details</p>
            </div>
          </div>
          <Button 
            variant="outline"
            onClick={() => router.push(`/sales/territories/${territoryId}/edit`)}
            className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Territory
          </Button>
        </div>

        <div className="p-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Territory Information */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                    <Map className="h-5 w-5 mr-2" />
                    Territory Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Territory Name</p>
                      <p className="text-base font-medium text-[#111827]">{territory.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Code</p>
                      <p className="text-base font-medium text-[#111827]">{territory.code}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Region</p>
                      <p className="text-base font-medium text-[#111827]">{territory.region}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Status</p>
                      <Badge className={getStatusBadge(territory.status)}>{territory.status}</Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Description</p>
                    <p className="text-base text-[#111827]">{territory.description}</p>
                  </div>
                  {territory.states && territory.states.length > 0 && (
                    <div>
                      <p className="text-sm text-[#6B7280] mb-2">States Covered</p>
                      <div className="flex flex-wrap gap-2">
                        {territory.states.map((state, index) => (
                          <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700">
                            <MapPin className="h-3 w-3 mr-1" />
                            {state}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Team Information */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Team Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Territory Manager</p>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-[#6B7280]" />
                      <p className="text-base font-medium text-[#111827]">{territory.manager}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-2">Assigned Sales Representatives</p>
                    <div className="space-y-2">
                      {territory.assignedSalesReps.map((rep, index) => (
                        <div key={index} className="flex items-center space-x-2 p-2 bg-[#F9FAFB] rounded-lg">
                          <User className="h-4 w-4 text-[#6B7280]" />
                          <p className="text-sm text-[#111827]">{rep}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Total Customers</p>
                      <p className="text-2xl font-bold text-[#111827]">{territory.totalCustomers}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Revenue Achievement</p>
                      <p className="text-2xl font-bold text-blue-600">{revenueAchievement}%</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-2">Revenue Progress</p>
                    <div className="w-full bg-[#E5E7EB] rounded-full h-4">
                      <div 
                        className={`h-4 rounded-full ${
                          revenueAchievement >= 100 ? 'bg-green-600' :
                          revenueAchievement >= 80 ? 'bg-yellow-600' : 'bg-red-600'
                        }`}
                        style={{ width: `${Math.min(revenueAchievement, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                      <span className="text-[#6B7280]">
                        ₹{(territory.totalRevenue / 1000000).toFixed(1)}M
                      </span>
                      <span className="text-[#6B7280]">
                        Target: ₹{(territory.targetRevenue / 1000000).toFixed(1)}M
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Revenue</p>
                    <p className="text-xl font-bold text-[#111827]">₹{(territory.totalRevenue / 1000000).toFixed(1)}M</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Target Revenue</p>
                    <p className="text-base font-semibold text-blue-600">₹{(territory.targetRevenue / 1000000).toFixed(1)}M</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Remaining Target</p>
                    <p className="text-base font-semibold text-yellow-600">
                      ₹{((territory.targetRevenue - territory.totalRevenue) / 1000000).toFixed(1)}M
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <p className="text-sm text-[#6B7280] mb-1">Sales Team Size</p>
                    <p className="text-2xl font-bold text-purple-600">{territory.assignedSalesReps.length}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              {territory.notes && (
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardHeader className="border-b border-[#E5E7EB]">
                    <CardTitle className="text-lg font-semibold text-[#111827]">Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-sm text-[#111827]">{territory.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

