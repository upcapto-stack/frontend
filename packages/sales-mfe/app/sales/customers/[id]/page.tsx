'use client'

import React, { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ArrowLeft,
  Edit,
  MoreVertical,
  User,
  Phone,
  Mail,
  FileText,
} from 'lucide-react'
import { useCustomer } from '@etelios/shared/hooks/useCustomers'

export default function CustomerProfilePage() {
  const router = useRouter()
  const params = useParams()
  const customerId = params?.id != null ? String(params.id) : ''
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'prescriptions' | 'activity'>('overview')

  const { data: customer, isLoading, isError, error } = useCustomer(customerId)

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <p className="text-[#6B7280]">Loading customer...</p>
        </div>
      </AdminLayout>
    )
  }

  if (isError) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <p className="text-red-600">{error?.message ?? 'Failed to load customer.'}</p>
        </div>
      </AdminLayout>
    )
  }

  if (!customer) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <p className="text-[#6B7280]">Customer not found.</p>
        </div>
      </AdminLayout>
    )
  }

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
                <h2 className="text-2xl font-bold mb-2">{customer.fullName}</h2>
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
                    <span className="text-sm opacity-90">Type: {customer.customerType}</span>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs opacity-90 mb-1">Total Orders</p>
                    <p className="text-2xl font-bold">{customer.totalOrders ?? 0}</p>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs opacity-90 mb-1">Loyalty Points</p>
                    <p className="text-2xl font-bold">{customer.loyaltyPoints ?? 0}</p>
                    <p className="text-xs opacity-75 mt-1">Points</p>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs opacity-90 mb-1">Avg Order Value</p>
                    <p className="text-xl font-bold">
                      ₹{(customer.avgOrderValue ?? 0).toLocaleString()}
                    </p>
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
                        {customer.streetAddress}, {customer.city}, {customer.state} - {customer.pinCode}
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
                    <p className="text-2xl font-bold text-[#111827]">₹{(customer.lifetimeValue ?? 0).toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Total Orders</p>
                    <p className="text-2xl font-bold text-[#111827]">{customer.totalOrders ?? 0}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Total Spent</p>
                    <p className="text-2xl font-bold text-[#111827]">₹{(customer.totalSpent ?? 0).toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-[#6B7280] mb-2">Returns Count</p>
                    <p className="text-2xl font-bold text-[#111827]">{customer.returnsCount ?? 0}</p>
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
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-sm text-[#6B7280]">
                          {/* TODO: wire to orders-by-customer endpoint — confirm with Rudraksh */}
                          Orders will appear here once connected to backend.
                        </td>
                      </tr>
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
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-sm text-[#6B7280]">
                          {/* TODO: wire to prescriptions-by-customer endpoint */}
                          Prescriptions will appear here once connected to backend.
                        </td>
                      </tr>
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
                <p className="text-sm text-[#6B7280]">
                  {/* TODO: wire to customer activity endpoint */}
                  Activity will appear here once connected to backend.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
