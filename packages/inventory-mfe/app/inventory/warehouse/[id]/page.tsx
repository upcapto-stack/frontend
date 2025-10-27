'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { Package, MapPin, Calendar, Users, Edit, ArrowLeft, User, Info, Edit as EditIcon, User as UserIcon, Users as UsersIcon, Calendar as CalendarIcon, MapPin as MapPinIcon, Info as InfoIcon } from 'lucide-react'

interface WarehouseDetailPageProps {
  params: {
    id: string
  }
}

export default function WarehouseDetailPage({ params }: WarehouseDetailPageProps) {
  const router = useRouter()
  const { id } = params

  const handleEdit = () => {
    router.push(`/inventory/warehouse/${id}/edit`)
  }

  const handleBack = () => {
    router.push('/inventory/warehouse')
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleBack}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-black dark:text-white">Warehouse Details</h1>
              <p className="text-black dark:text-white">Warehouse ID: {id}</p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 text-white"
            onClick={handleEdit}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Warehouse
          </Button>
        </div>

        {/* Warehouse Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Basic Information</CardTitle>
              <CardDescription className="text-black dark:text-white">Warehouse details and specifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Package className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium text-black dark:text-white">Main Warehouse</p>
                  <p className="text-sm text-black dark:text-white">Central distribution center</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium text-black dark:text-white">Location</p>
                  <p className="text-sm text-black dark:text-white">123 Industrial Blvd, City, State 12345</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium text-black dark:text-white">Established</p>
                  <p className="text-sm text-black dark:text-white">January 15, 2020</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium text-black dark:text-white">Manager</p>
                  <p className="text-sm text-black dark:text-white">John Smith</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Capacity & Statistics</CardTitle>
              <CardDescription className="text-black dark:text-white">Warehouse capacity and current status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold text-black dark:text-white">10,000</p>
                  <p className="text-sm text-black dark:text-white">Total Capacity (sq ft)</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold text-black dark:text-white">7,500</p>
                  <p className="text-sm text-black dark:text-white">Used Capacity (sq ft)</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold text-black dark:text-white">75%</p>
                  <p className="text-sm text-black dark:text-white">Utilization Rate</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold text-black dark:text-white">2,500</p>
                  <p className="text-sm text-black dark:text-white">Available (sq ft)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Inventory Summary</CardTitle>
            <CardDescription className="text-black dark:text-white">Current inventory levels and categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium text-black dark:text-white">Electronics</h3>
                <p className="text-2xl font-bold text-black dark:text-white">1,234</p>
                <p className="text-sm text-black dark:text-white">items in stock</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium text-black dark:text-white">Clothing</h3>
                <p className="text-2xl font-bold text-black dark:text-white">856</p>
                <p className="text-sm text-black dark:text-white">items in stock</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium text-black dark:text-white">Accessories</h3>
                <p className="text-2xl font-bold text-black dark:text-white">432</p>
                <p className="text-sm text-black dark:text-white">items in stock</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}


