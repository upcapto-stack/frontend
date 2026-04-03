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
  Printer,
  MoreVertical,
  User,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Calendar,
  Package,
  DollarSign,
  FileText
} from 'lucide-react'

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  discount: number
  total: number
  variant?: string
}

interface TimelineEvent {
  date: string
  time: string
  action: string
  status: 'completed' | 'pending'
}

export default function SalesOrderDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const orderId = params?.id != null ? String(params.id) : ''

  const [order] = useState({
    id: orderId,
    orderNumber: '1234',
    date: '15/01/2024',
    store: 'Store #1',
    salesPerson: 'John Doe',
    customer: {
      name: 'Raj Kumar',
      phone: '+91 98765 43210',
      email: 'raj@example.com',
      address: '123, Main Street, City, State'
    },
    paymentStatus: 'Paid',
    paidAmount: 9590,
    paymentMethod: 'UPI',
    transactionId: 'TXN123456',
    status: 'Delivered',
    items: [
      {
        id: '1',
        name: 'Ray-Ban RB3025',
        variant: 'Black, Medium',
        quantity: 1,
        price: 5230,
        discount: 523,
        total: 4707
      },
      {
        id: '2',
        name: 'Oakley OO9208',
        variant: 'Blue, Large',
        quantity: 1,
        price: 3420,
        discount: 0,
        total: 3420
      }
    ] as OrderItem[],
    subtotal: 8650,
    discount: 523,
    tax: 1463,
    grandTotal: 9590,
    timeline: [
      { date: '15/01/2024', time: '10:30 AM', action: 'Order Created', status: 'completed' as const },
      { date: '15/01/2024', time: '10:35 AM', action: 'Payment Received (UPI)', status: 'completed' as const },
      { date: '15/01/2024', time: '11:00 AM', action: 'Order Confirmed', status: 'completed' as const },
      { date: '16/01/2024', time: '02:00 PM', action: 'Order Shipped', status: 'completed' as const },
      { date: '17/01/2024', time: '11:00 AM', action: 'Order Delivered', status: 'completed' as const }
    ] as TimelineEvent[]
  })

  const statusSteps = [
    { label: 'Created', completed: true },
    { label: 'Confirm', completed: true },
    { label: 'Ship', completed: true },
    { label: 'Deliver', completed: true },
    { label: 'Paid', completed: true }
  ]

  const handlePrintOrder = () => {
    // Create print window
    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      alert('Please allow popups to print orders')
      return
    }

    // Create print-friendly HTML
    const itemsHtml = order.items.map((item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}<br><small>${item.variant || ''}</small></td>
        <td>${item.quantity}</td>
        <td>₹${item.price.toLocaleString()}</td>
        <td>₹${item.discount.toLocaleString()}</td>
        <td>₹${item.total.toLocaleString()}</td>
      </tr>
    `).join('')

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
              max-width: 900px;
              margin: 0 auto;
            }
            .header {
              text-align: center;
              border-bottom: 3px solid #000;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              margin: 0;
              font-size: 32px;
              font-weight: bold;
              color: #000;
            }
            .header p {
              margin: 5px 0;
              color: #666;
              font-size: 14px;
            }
            .info-section {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              margin-bottom: 30px;
            }
            .info-box h3 {
              margin: 0 0 15px 0;
              font-size: 18px;
              font-weight: bold;
              border-bottom: 2px solid #000;
              padding-bottom: 8px;
              text-transform: uppercase;
            }
            .info-box p {
              margin: 8px 0;
              font-size: 14px;
              line-height: 1.6;
            }
            .info-box strong {
              font-weight: 600;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
              font-size: 14px;
            }
            th, td {
              border: 1px solid #333;
              padding: 12px;
              text-align: left;
            }
            th {
              background-color: #f5f5f5;
              font-weight: bold;
              text-transform: uppercase;
            }
            td small {
              color: #666;
              font-size: 12px;
            }
            .summary {
              margin-top: 20px;
              margin-left: auto;
              width: 350px;
            }
            .summary-row {
              display: flex;
              justify-content: space-between;
              padding: 10px 0;
              border-bottom: 1px solid #ddd;
              font-size: 14px;
            }
            .summary-row.total {
              border-top: 2px solid #000;
              border-bottom: 2px solid #000;
              font-weight: bold;
              font-size: 20px;
              margin-top: 15px;
              padding-top: 15px;
              padding-bottom: 15px;
            }
            .footer {
              margin-top: 50px;
              text-align: center;
              font-size: 12px;
              color: #666;
              border-top: 1px solid #ddd;
              padding-top: 20px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>SALES ORDER</h1>
            <p>Order Number: #${order.orderNumber}</p>
            <p>Date: ${order.date} | Store: ${order.store}</p>
          </div>

          <div class="info-section">
            <div class="info-box">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p><strong>Order Date:</strong> ${order.date}</p>
              <p><strong>Store:</strong> ${order.store}</p>
              <p><strong>Sales Person:</strong> ${order.salesPerson}</p>
              <p><strong>Status:</strong> ${order.status}</p>
            </div>
            <div class="info-box">
              <h3>Customer Information</h3>
              <p><strong>Name:</strong> ${order.customer.name}</p>
              <p><strong>Phone:</strong> ${order.customer.phone}</p>
              <p><strong>Email:</strong> ${order.customer.email}</p>
              <p><strong>Address:</strong><br>${order.customer.address}</p>
            </div>
          </div>

          <div class="info-box" style="grid-column: 1 / -1;">
            <h3>Payment Information</h3>
            <p><strong>Payment Status:</strong> ${order.paymentStatus}</p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
            <p><strong>Paid Amount:</strong> ₹${order.paidAmount.toLocaleString()}</p>
            <p><strong>Transaction ID:</strong> ${order.transactionId}</p>
          </div>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="summary">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span>₹${order.subtotal.toLocaleString()}</span>
            </div>
            <div class="summary-row">
              <span>Discount:</span>
              <span>-₹${order.discount.toLocaleString()}</span>
            </div>
            <div class="summary-row">
              <span>Tax (GST):</span>
              <span>₹${order.tax.toLocaleString()}</span>
            </div>
            <div class="summary-row total">
              <span>Grand Total:</span>
              <span>₹${order.grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <div class="footer">
            <p><strong>Thank you for your business!</strong></p>
            <p>This is a computer-generated sales order document.</p>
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
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">Order #{order.orderNumber}</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline"
              onClick={() => router.push(`/sales/orders/${orderId}/edit`)}
              className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button 
              variant="outline"
              onClick={handlePrintOrder}
              className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <MoreVertical className="h-5 w-5 text-[#111827]" />
            </Button>
          </div>
        </div>

        {/* Order Status Bar */}
        <div className="bg-[#F9FAFB] border-b border-[#E5E7EB] py-4">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <Badge className="bg-[#D1FAE5] text-[#065F46] px-3 py-1 rounded-full">
                  Status: {order.status} ✓
                </Badge>
                <Badge className="bg-[#D1FAE5] text-[#065F46] px-3 py-1 rounded-full">
                  Payment: {order.paymentStatus} ✓
                </Badge>
              </div>
            </div>
            
            {/* Status Timeline */}
            <div className="flex items-center justify-between">
              {statusSteps.map((step, index) => (
                <React.Fragment key={step.label}>
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed 
                        ? 'bg-[#10B981] text-white' 
                        : 'bg-[#E5E7EB] text-[#6B7280]'
                    }`}>
                      {step.completed ? '✓' : index + 1}
                    </div>
                    <p className="text-xs text-[#6B7280] mt-2">{step.label}</p>
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${
                      step.completed ? 'bg-[#10B981]' : 'bg-[#E5E7EB]'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          {/* Order Information - 2 Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Order Details */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">ORDER DETAILS</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-[#6B7280]">Order Number:</p>
                  <p className="text-sm font-medium text-[#111827]">{order.orderNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Order Date:</p>
                  <p className="text-sm font-medium text-[#111827]">{order.date}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Store:</p>
                  <p className="text-sm font-medium text-[#111827]">{order.store}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Sales Person:</p>
                  <p className="text-sm font-medium text-[#111827]">{order.salesPerson}</p>
                </div>
              </CardContent>
            </Card>

            {/* Customer Info */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">CUSTOMER INFO</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-medium text-[#111827] mb-1">👤 {order.customer.name}</p>
                  <p className="text-sm text-[#6B7280]">📱 {order.customer.phone}</p>
                  <p className="text-sm text-[#6B7280]">✉️ {order.customer.email}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280] mb-1">📍 Address:</p>
                  <p className="text-sm text-[#111827]">{order.customer.address}</p>
                </div>
                <div className="flex space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push(`/sales/customers/${orderId}`)}
                    className="flex-1 h-9 border border-[#E5E7EB] rounded-lg"
                  >
                    View Profile
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push(`/sales/customers/${orderId}/orders`)}
                    className="flex-1 h-9 border border-[#E5E7EB] rounded-lg"
                  >
                    View Orders
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Info */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">PAYMENT INFO</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#6B7280]">Payment Status:</p>
                  <Badge className="bg-[#D1FAE5] text-[#065F46] mt-1">Paid ✓</Badge>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Paid Amount:</p>
                  <p className="text-sm font-medium text-[#111827] mt-1">₹{order.paidAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Payment Method:</p>
                  <p className="text-sm font-medium text-[#111827] mt-1">{order.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Transaction ID:</p>
                  <p className="text-sm font-medium text-[#111827] mt-1">{order.transactionId}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">ORDER ITEMS</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F9FAFB] border-b-2 border-[#E5E7EB]">
                    <tr>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Item</th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Product Name</th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Qty</th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Price</th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Discount</th>
                      <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, index) => (
                      <tr key={item.id} className="h-16 border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                        <td className="px-4 text-sm text-[#111827]">{index + 1}</td>
                        <td className="px-4">
                          <p className="text-sm font-medium text-[#111827]">{item.name}</p>
                          <p className="text-xs text-[#6B7280]">{item.variant}</p>
                        </td>
                        <td className="px-4 text-sm text-[#111827]">{item.quantity}</td>
                        <td className="px-4 text-sm text-[#111827]">₹{item.price.toLocaleString()}</td>
                        <td className="px-4 text-sm text-[#111827]">-₹{item.discount.toLocaleString()}</td>
                        <td className="px-4 text-sm font-medium text-[#111827]">₹{item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">ORDER SUMMARY</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3 max-w-md ml-auto">
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Subtotal:</span>
                  <span className="text-sm font-medium text-[#111827]">₹{order.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Discount:</span>
                  <span className="text-sm font-medium text-[#111827]">-₹{order.discount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6B7280]">Tax (GST):</span>
                  <span className="text-sm font-medium text-[#111827]">₹{order.tax.toLocaleString()}</span>
                </div>
                <div className="border-t-2 border-[#E5E7EB] pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-[#111827]">Grand Total:</span>
                    <span className="text-2xl font-bold text-[#2563EB]">₹{order.grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline / Activity Log */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">TIMELINE / ACTIVITY LOG</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {order.timeline.map((event, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <Calendar className="h-5 w-5 text-[#2563EB] mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-[#111827]">{event.date} {event.time} - {event.action}</p>
                    </div>
                    {event.status === 'completed' && (
                      <CheckCircle className="h-5 w-5 text-[#10B981]" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}



