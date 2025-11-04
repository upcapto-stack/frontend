'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Download, Printer, Calendar } from 'lucide-react'

export default function POSReportsPage() {
  const router = useRouter()
  const [startDate, setStartDate] = useState('2024-01-01')
  const [endDate, setEndDate] = useState('2024-01-15')
  const [selectedStore, setSelectedStore] = useState('all')

  // Mock data - in real app, fetch from API
  const reportData = {
    summary: {
      totalSales: 45230,
      totalTransactions: 42,
      avgTicket: 1077,
      cashSales: 20000,
      digitalSales: 25230,
    },
    topProducts: [
      { name: 'Ray-Ban RB3025', qty: 15, revenue: 70450, avgPrice: 4697 },
      { name: 'Oakley OO9208', qty: 12, revenue: 41040, avgPrice: 3420 },
      { name: 'Titan TT1234', qty: 10, revenue: 32150, avgPrice: 3215 },
    ],
    customerAnalytics: {
      newCustomers: 8,
      returningCustomers: 34,
      avgOrderValue: 1077,
      topCustomer: { name: 'Raj Kumar', total: 15450 },
    },
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">POS Reports</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Date Range Selector */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-[#6B7280]" />
                    <span className="text-sm font-medium text-[#111827]">Date Range:</span>
                  </div>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-40 h-10"
                  />
                  <span className="text-sm text-[#6B7280]">to</span>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-40 h-10"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-[#111827]">Presets:</span>
                  <Button variant="outline" size="sm" onClick={() => {
                    const today = new Date().toISOString().split('T')[0]
                    setStartDate(today)
                    setEndDate(today)
                  }}>
                    Today
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => {
                    const yesterday = new Date()
                    yesterday.setDate(yesterday.getDate() - 1)
                    const dateStr = yesterday.toISOString().split('T')[0]
                    setStartDate(dateStr)
                    setEndDate(dateStr)
                  }}>
                    Yesterday
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => {
                    const today = new Date()
                    const weekAgo = new Date()
                    weekAgo.setDate(today.getDate() - 7)
                    setStartDate(weekAgo.toISOString().split('T')[0])
                    setEndDate(today.toISOString().split('T')[0])
                  }}>
                    Last 7 Days
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => {
                    const today = new Date()
                    const monthAgo = new Date()
                    monthAgo.setDate(today.getDate() - 30)
                    setStartDate(monthAgo.toISOString().split('T')[0])
                    setEndDate(today.toISOString().split('T')[0])
                  }}>
                    Last 30 Days
                  </Button>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-[#111827]">Store:</span>
                    <select
                      value={selectedStore}
                      onChange={(e) => setSelectedStore(e.target.value)}
                      className="h-10 px-3 border border-[#E5E7EB] rounded-lg bg-white"
                    >
                      <option value="all">All Stores</option>
                      <option value="1">Store #1</option>
                      <option value="2">Store #2</option>
                    </select>
                  </div>
                  <Button className="bg-[#2563EB] text-white">
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardContent className="p-6">
                <p className="text-sm text-[#6B7280] mb-1">Total Sales</p>
                <p className="text-2xl font-bold text-[#111827]">₹{reportData.summary.totalSales.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardContent className="p-6">
                <p className="text-sm text-[#6B7280] mb-1">No. of Trans.</p>
                <p className="text-2xl font-bold text-[#111827]">{reportData.summary.totalTransactions}</p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardContent className="p-6">
                <p className="text-sm text-[#6B7280] mb-1">Avg Ticket</p>
                <p className="text-2xl font-bold text-[#111827]">₹{reportData.summary.avgTicket.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardContent className="p-6">
                <p className="text-sm text-[#6B7280] mb-1">Cash Sales</p>
                <p className="text-2xl font-bold text-[#111827]">₹{reportData.summary.cashSales.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardContent className="p-6">
                <p className="text-sm text-[#6B7280] mb-1">Digital Sales</p>
                <p className="text-2xl font-bold text-[#111827]">₹{reportData.summary.digitalSales.toLocaleString()}</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 bg-white border border-[#E5E7EB] rounded-lg">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Sales Trend</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-64 flex items-center justify-center bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
                  <p className="text-[#6B7280]">[Line Chart - Daily sales over period]</p>
                </div>
                <p className="text-sm text-[#6B7280] mt-4 text-center">Daily sales over period</p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Payment Methods</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-64 flex items-center justify-center bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
                  <p className="text-[#6B7280]">[Donut Chart]</p>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B7280]">Cash:</span>
                    <span className="font-medium">44%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B7280]">UPI:</span>
                    <span className="font-medium">33%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B7280]">Card:</span>
                    <span className="font-medium">23%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Products Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">Top Selling Products</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-[#111827]">#</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-[#111827]">Product Name</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-[#111827]">Qty Sold</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-[#111827]">Revenue</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-[#111827]">Avg Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.topProducts.map((product, index) => (
                      <tr key={index} className="border-b border-[#E5E7EB]">
                        <td className="py-3 px-4 text-sm text-[#111827]">{index + 1}</td>
                        <td className="py-3 px-4 text-sm font-medium text-[#111827]">{product.name}</td>
                        <td className="py-3 px-4 text-sm text-right text-[#111827]">{product.qty}</td>
                        <td className="py-3 px-4 text-sm text-right text-[#111827]">₹{product.revenue.toLocaleString()}</td>
                        <td className="py-3 px-4 text-sm text-right text-[#111827]">₹{product.avgPrice.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Customer Analytics */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">Customer Analytics</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">New Customers</p>
                  <p className="text-2xl font-bold text-[#111827]">{reportData.customerAnalytics.newCustomers}</p>
                </div>
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">Returning Customers</p>
                  <p className="text-2xl font-bold text-[#111827]">{reportData.customerAnalytics.returningCustomers}</p>
                </div>
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">Avg Order Value</p>
                  <p className="text-2xl font-bold text-[#111827]">₹{reportData.customerAnalytics.avgOrderValue.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <p className="text-sm text-[#6B7280] mb-1">Top Customer</p>
                  <p className="text-lg font-bold text-[#111827]">{reportData.customerAnalytics.topCustomer.name}</p>
                  <p className="text-sm text-[#6B7280]">₹{reportData.customerAnalytics.topCustomer.total.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}









