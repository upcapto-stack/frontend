'use client'

import React, { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Edit, 
  MoreVertical,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Store,
  ShoppingBag,
  TrendingUp,
  Award,
  FileText,
  Eye
} from 'lucide-react'

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  customerId: string
  type: string
  address: string
  city: string
  state: string
  pincode: string
  gstin?: string
  dob?: string
  gender?: string
  preferredStore?: string
  totalOrders: number
  lastPurchase: string
  lastPurchaseAmount: number
  loyaltyPoints: number
  lifetimeValue: number
  avgOrderValue: number
  totalSpent: number
  returnsCount: number
}

export default function CustomerProfilePage() {
  const router = useRouter()
  const params = useParams()
  const customerId = params?.id != null ? String(params.id) : ''
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'prescriptions' | 'activity'>('overview')

  const [customer] = useState<Customer>({
    id: customerId,
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj.kumar@example.com',
    customerId: 'CUST-2024-001',
    type: 'Individual',
    address: '123, Main Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    dob: '15/05/1990',
    gender: 'Male',
    preferredStore: 'Store #1',
    totalOrders: 15,
    lastPurchase: '₹5,230',
    lastPurchaseAmount: 5230,
    loyaltyPoints: 450,
    lifetimeValue: 78450,
    avgOrderValue: 5230,
    totalSpent: 78450,
    returnsCount: 2
  })

  const orders = [
    { id: '1234', date: '15/01/24', items: '2 items', amount: '₹5,230', status: 'Delivered' },
    { id: '1235', date: '10/01/24', items: '1 item', amount: '₹2,450', status: 'Pending' },
    { id: '1236', date: '05/01/24', items: '3 items', amount: '₹8,750', status: 'Delivered' }
  ]

  const prescriptions = [
    { id: 'RX1', date: '15/01/24', od: '-2.00', os: '-2.50', type: 'Glasses' },
    { id: 'RX2', date: '20/12/23', od: '-2.25', os: '-2.75', type: 'Contact' }
  ]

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
            <h1 className="text-xl font-semibold text-[#111827]">Customer Profile</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline"
              onClick={() => router.push(`/sales/customers/${customerId}/edit`)}
              className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <MoreVertical className="h-5 w-5 text-[#111827]" />
            </Button>
          </div>
        </div>

        {/* Customer Header Section */}
        <div className="bg-gradient-to-r from-[#2563EB] to-[#3B82F6] p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-start space-x-6">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-white border-4 border-white flex items-center justify-center">
                <User className="h-12 w-12 text-[#2563EB]" />
              </div>

              {/* Customer Info */}
              <div className="flex-1 text-white">
                <h2 className="text-2xl font-bold mb-2">{customer.name}</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 opacity-90" />
                    <span className="text-sm opacity-90">{customer.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 opacity-90" />
                    <span className="text-sm opacity-90">{customer.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 opacity-90" />
                    <span className="text-sm opacity-90">ID: {customer.customerId}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 opacity-90" />
                    <span className="text-sm opacity-90">Type: {customer.type}</span>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs opacity-90 mb-1">Total Orders</p>
                    <p className="text-2xl font-bold">{customer.totalOrders}</p>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs opacity-90 mb-1">Last Purchase</p>
                    <p className="text-xl font-bold">{customer.lastPurchase}</p>
                    <p className="text-xs opacity-75 mt-1">2 days ago</p>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs opacity-90 mb-1">Loyalty Points</p>
                    <p className="text-2xl font-bold">{customer.loyaltyPoints}</p>
                    <p className="text-xs opacity-75 mt-1">Points</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'orders'
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Orders
              </button>
              <button
                onClick={() => setActiveTab('prescriptions')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'prescriptions'
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Prescriptions
              </button>
              <button
                onClick={() => setActiveTab('activity')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'activity'
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Activity
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="max-w-7xl mx-auto p-6">
          {activeTab === 'overview' && (
            <>
              {/* Personal Information */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Address</p>
                      <p className="text-sm font-medium text-[#111827]">
                        {customer.address}, {customer.city}, {customer.state} - {customer.pincode}
                      </p>
                    </div>
                    {customer.gstin && (
                      <div>
                        <p className="text-sm text-[#6B7280] mb-1">GSTIN</p>
                        <p className="text-sm font-medium text-[#111827]">{customer.gstin}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Date of Birth</p>
                      <p className="text-sm font-medium text-[#111827]">{customer.dob}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Gender</p>
                      <p className="text-sm font-medium text-[#111827]">{customer.gender}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Preferred Store</p>
                      <p className="text-sm font-medium text-[#111827]">{customer.preferredStore}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Lifetime Value</p>
                    <p className="text-2xl font-bold text-[#111827]">₹{customer.lifetimeValue.toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Average Order Value</p>
                    <p className="text-2xl font-bold text-[#111827]">₹{customer.avgOrderValue.toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Total Spent</p>
                    <p className="text-2xl font-bold text-[#111827]">₹{customer.totalSpent.toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Returns Count</p>
                    <p className="text-2xl font-bold text-[#111827]">{customer.returnsCount}</p>
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardHeader className="border-b border-[#E5E7EB]">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Orders</CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">All</Button>
                    <Button variant="outline" size="sm">Pending</Button>
                    <Button variant="outline" size="sm">Completed</Button>
                    <Button variant="outline" size="sm">Cancelled</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">#</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Date</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Items</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Amount</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Status</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order, index) => (
                        <tr key={order.id} className="h-16 border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                          <td className="px-4 text-sm text-[#111827]">{order.id}</td>
                          <td className="px-4 text-sm text-[#111827]">{order.date}</td>
                          <td className="px-4 text-sm text-[#111827]">{order.items}</td>
                          <td className="px-4 text-sm font-medium text-[#111827]">{order.amount}</td>
                          <td className="px-4">
                            <Badge 
                              className={
                                order.status === 'Delivered' 
                                  ? 'bg-[#D1FAE5] text-[#065F46]' 
                                  : 'bg-[#FEF3C7] text-[#92400E]'
                              }
                            >
                              {order.status}
                            </Badge>
                          </td>
                          <td className="px-4">
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => router.push(`/sales/orders/${order.id}`)}
                              className="h-8 w-8"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'prescriptions' && (
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardHeader className="border-b border-[#E5E7EB]">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Prescriptions</CardTitle>
                  <Button 
                    onClick={() => router.push(`/sales/customers/${customerId}/prescriptions/new`)}
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                  >
                    ➕ Add New Prescription
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                      <tr>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">#</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Date</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">OD</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">OS</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Type</th>
                        <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {prescriptions.map((rx, index) => (
                        <tr key={rx.id} className="h-16 border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                          <td className="px-4 text-sm text-[#111827]">{rx.id}</td>
                          <td className="px-4 text-sm text-[#111827]">{rx.date}</td>
                          <td className="px-4 text-sm text-[#111827]">{rx.od}</td>
                          <td className="px-4 text-sm text-[#111827]">{rx.os}</td>
                          <td className="px-4 text-sm text-[#111827]">{rx.type}</td>
                          <td className="px-4">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'activity' && (
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Activity Timeline</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-[#111827]">Order #1234 created</p>
                      <p className="text-xs text-[#6B7280] mt-1">15/01/2024 10:30 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-[#111827]">Payment received ₹5,230</p>
                      <p className="text-xs text-[#6B7280] mt-1">15/01/2024 10:35 AM</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-[#111827]">Prescription RX1 added</p>
                      <p className="text-xs text-[#6B7280] mt-1">15/01/2024 11:00 AM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}











