'use client'

import React, { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { salesMfeApiUrl } from '@/lib/sales-mfe-base-path'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  MoreVertical,
  FileText,
  Printer,
  Calendar,
  Phone
} from 'lucide-react'
import Link from 'next/link'

interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerPhone: string
  date: string
  items: string
  amount: number
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled'
}

export default function SalesOrdersListPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [dateFilter, setDateFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 20

  const { data: orders = [], isLoading, isError, error } = useQuery<Order[], Error>({
    queryKey: ['sales-orders'],
    queryFn: async () => {
      const res = await fetchWithBrowserAuth(salesMfeApiUrl('/api/sales/orders'))
      if (!res.ok) throw new Error(`Failed to load orders: ${res.status} ${res.statusText}`)
      const json = await res.json() as Record<string, unknown>
      if (json.success === false) {
        throw new Error(typeof json.message === 'string' ? json.message : 'Failed to load orders')
      }
      const payload: unknown = json.data ?? json
      if (Array.isArray(payload)) return payload as Order[]
      if (payload && typeof payload === 'object' && Array.isArray((payload as { orders?: unknown }).orders)) {
        return (payload as { orders: Order[] }).orders
      }
      throw new Error('Sales orders API returned unexpected payload shape.')
    },
  })

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerPhone.includes(searchTerm)
    
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedOrders = filteredOrders.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [statusFilter, dateFilter, searchTerm])

  const getStatusBadge = (status: Order['status']) => {
    const styles = {
      Pending: 'bg-[#FEF3C7] text-[#92400E]',
      Confirmed: 'bg-[#DBEAFE] text-[#1E40AF]',
      Shipped: 'bg-[#D1FAE5] text-[#065F46]',
      Delivered: 'bg-[#D1FAE5] text-[#065F46]',
      Cancelled: 'bg-[#FEE2E2] text-[#991B1B]'
    }
    
    const icons = {
      Pending: '🔴',
      Confirmed: '✓',
      Shipped: '🚚',
      Delivered: '✓',
      Cancelled: '✗'
    }

    return (
      <Badge className={`${styles[status]} px-3 py-1 rounded-full text-xs font-medium`}>
        {icons[status]} {status}
      </Badge>
    )
  }

  const handlePrintOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId)
    if (!order) return

    // Create print window
    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      alert('Please allow popups to print orders')
      return
    }

    // Create print-friendly HTML
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Sales Order #${order.orderNumber}</title>
          <style>
            @media print {
              @page {
                size: A4;
                margin: 10mm;
              }
              body { margin: 0; padding: 0; }
              .no-print { display: none !important; }
            }
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #000;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
              font-weight: bold;
            }
            .header p {
              margin: 5px 0;
              color: #666;
            }
            .info-section {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 30px;
              margin-bottom: 30px;
            }
            .info-box h3 {
              margin: 0 0 10px 0;
              font-size: 16px;
              border-bottom: 1px solid #ddd;
              padding-bottom: 5px;
            }
            .info-box p {
              margin: 5px 0;
              font-size: 14px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 10px;
              text-align: left;
            }
            th {
              background-color: #f5f5f5;
              font-weight: bold;
            }
            .summary {
              margin-top: 20px;
              margin-left: auto;
              width: 300px;
            }
            .summary-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .summary-row.total {
              border-top: 2px solid #000;
              border-bottom: 2px solid #000;
              font-weight: bold;
              font-size: 18px;
              margin-top: 10px;
              padding-top: 15px;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              font-size: 12px;
              color: #666;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>SALES ORDER</h1>
            <p>Order #${order.orderNumber}</p>
            <p>Date: ${order.date}</p>
          </div>

          <div class="info-section">
            <div class="info-box">
              <h3>ORDER DETAILS</h3>
              <p><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p><strong>Date:</strong> ${order.date}</p>
              <p><strong>Status:</strong> ${order.status}</p>
            </div>
            <div class="info-box">
              <h3>CUSTOMER DETAILS</h3>
              <p><strong>Name:</strong> ${order.customerName}</p>
              <p><strong>Phone:</strong> ${order.customerPhone}</p>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Description</th>
                <th>Quantity</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>${order.items}</td>
                <td>-</td>
                <td>₹${order.amount.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div class="summary">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span>₹${order.amount.toLocaleString()}</span>
            </div>
            <div class="summary-row">
              <span>Tax:</span>
              <span>₹0</span>
            </div>
            <div class="summary-row total">
              <span>Total:</span>
              <span>₹${order.amount.toLocaleString()}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for your business!</p>
            <p>This is a computer-generated document.</p>
          </div>

          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </body>
      </html>
    `

    printWindow.document.write(printContent)
    printWindow.document.close()
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Sales Orders</h1>
          </div>
          <Button 
            onClick={() => router.push('/sales/orders/create')}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-10 px-4 rounded-lg"
          >
            <Plus className="h-4 w-4 mr-2" />
            ➕ New Order
          </Button>
        </div>

        <div className="p-6">
          {/* Filters & Search Bar */}
          <Card className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardContent className="p-5">
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                  <Input
                    type="text"
                    placeholder="🔍 Search Orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option>All</option>
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="h-11 px-4 border-2 border-[#E5E7EB] rounded-lg bg-white"
                >
                  <option>All Dates</option>
                  <option>Today</option>
                  <option>This Week</option>
                  <option>This Month</option>
                </select>
              </div>
              
              {/* Status Pills */}
              <div className="flex items-center space-x-2 flex-wrap">
                <Button
                  variant={statusFilter === 'All' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('All')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'All'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  All
                </Button>
                <Button
                  variant={statusFilter === 'Pending' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Pending')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Pending'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Pending
                </Button>
                <Button
                  variant={statusFilter === 'Confirmed' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Confirmed')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Confirmed'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Confirmed
                </Button>
                <Button
                  variant={statusFilter === 'Shipped' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Shipped')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Shipped'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Shipped
                </Button>
                <Button
                  variant={statusFilter === 'Delivered' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Delivered')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Delivered'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Delivered
                </Button>
                <Button
                  variant={statusFilter === 'Cancelled' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('Cancelled')}
                  className={`h-9 px-4 rounded-full text-sm ${
                    statusFilter === 'Cancelled'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Cancelled
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
            {isLoading && (
              <div className="px-4 py-8 text-center text-sm text-[#6B7280]">
                Loading orders...
              </div>
            )}
            {isError && (
              <div className="px-4 py-8 text-center text-sm text-red-600">
                {error?.message ?? 'Failed to load orders.'}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F9FAFB] border-b-2 border-[#E5E7EB]">
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Order #</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Customer</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Date</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Items</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Amount</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Status</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrders.map((order) => (
                    <tr 
                      key={order.id} 
                      className="h-20 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <td className="px-4 text-sm font-medium text-[#111827]">{order.orderNumber}</td>
                      <td className="px-4">
                        <div>
                          <p className="text-sm font-medium text-[#111827]">{order.customerName}</p>
                          <p className="text-xs text-[#6B7280]">{order.customerPhone}</p>
                        </div>
                      </td>
                      <td className="px-4 text-sm text-[#111827]">{order.date}</td>
                      <td className="px-4 text-sm text-[#111827]">{order.items}</td>
                      <td className="px-4 text-sm font-semibold text-[#111827]">₹{order.amount.toLocaleString()}</td>
                      <td className="px-4">
                        {getStatusBadge(order.status)}
                      </td>
                      <td className="px-4">
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              router.push(`/sales/orders/${order.id}`)
                            }}
                            className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                            title="View Order"
                          >
                            <Eye className="h-4 w-4 text-[#6B7280]" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              handlePrintOrder(order.id)
                            }}
                            className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                            title="Print Order"
                          >
                            <Printer className="h-4 w-4 text-[#6B7280]" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              router.push(`/sales/orders/${order.id}/edit`)
                            }}
                            className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                            title="Edit Order"
                          >
                            <Edit className="h-4 w-4 text-[#6B7280]" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]"
                          >
                            <MoreVertical className="h-4 w-4 text-[#6B7280]" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between h-12 px-4 border-t border-[#E5E7EB] bg-[#F9FAFB]">
              <p className="text-sm text-[#6B7280]">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredOrders.length)} of {filteredOrders.length} orders
              </p>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                >
                  ← Previous
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1
                  return (
                    <Button 
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`h-10 w-10 rounded-md ${
                        currentPage === page
                          ? 'bg-[#2563EB] text-white'
                          : 'border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB]'
                      }`}
                    >
                      {page}
                    </Button>
                  )
                })}
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                >
                  Next →
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}


