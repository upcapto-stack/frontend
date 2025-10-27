'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Building,
  Calendar,
  User,
  Package,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Edit,
  Trash2,
  Download,
  Mail,
  Printer,
  RotateCcw
} from 'lucide-react';

export default function PurchaseDetails() {
  const [order] = useState({
    id: 'PO-001',
    date: '2024-01-15',
    status: 'pending',
    priority: 'high',
    vendor: 'ABC Corporation',
    contact: 'John Smith',
    phone: '+91 98765 43210',
    email: 'john@abc.com',
    address: '123 Business Park, Mumbai, India',
    items: [
      {
        id: 'ITM-001',
        name: 'Laptop Dell',
        description: 'Dell Inspiron 15 3000 Series',
        quantity: 2,
        unitPrice: 25000,
        total: 50000
      },
      {
        id: 'ITM-002',
        name: 'Mouse Wireless',
        description: 'Logitech Wireless Mouse',
        quantity: 5,
        unitPrice: 1500,
        total: 7500
      },
      {
        id: 'ITM-003',
        name: 'Keyboard Mechanical',
        description: 'Mechanical Gaming Keyboard',
        quantity: 3,
        unitPrice: 3500,
        total: 10500
      },
      {
        id: 'ITM-004',
        name: 'Monitor 24"',
        description: '24 inch LED Monitor',
        quantity: 1,
        unitPrice: 12000,
        total: 12000
      }
    ],
    subtotal: 80000,
    tax: 14400,
    shipping: 2000,
    total: 96400,
    requestedBy: 'John Doe',
    department: 'IT',
    expectedDelivery: '2024-01-25'
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const handleApprove = () => {
  };

  const handleReject = () => {
  };

  const handlePrint = () => {
  };

  const handleEmail = () => {
  };

  const handleEdit = () => {
  };

  const handleRefill = () => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Purchase Order Details</h1>
            <p className="text-gray-600 dark:text-gray-400">
              View and manage individual purchase order details
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit Order
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Order Header */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <ShoppingCart className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Order Header</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">PO Number:</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">{order.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{order.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Status:</span>
                  {getStatusBadge(order.status)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Priority:</span>
                  {getPriorityBadge(order.priority)}
                </div>
              </div>
            </div>
            <div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Vendor:</span>
                  <span>{order.vendor}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Contact:</span>
                  <span>{order.contact}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Phone:</span>
                  <span>{order.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Email:</span>
                  <span>{order.email}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Order Items */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Package className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Order Items</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Item</th>
                  <th className="text-left py-3 px-4 font-medium">Description</th>
                  <th className="text-left py-3 px-4 font-medium">Quantity</th>
                  <th className="text-left py-3 px-4 font-medium">Unit Price</th>
                  <th className="text-left py-3 px-4 font-medium">Total</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.id}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span>{item.quantity}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span>₹{item.unitPrice.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">₹{item.total.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Order Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <DollarSign className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Order Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{order.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18%):</span>
              <span>₹{order.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>₹{order.shipping.toLocaleString()}</span>
            </div>
            <hr className="border-gray-200 dark:border-gray-700" />
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>₹{order.total.toLocaleString()}</span>
            </div>
          </div>
        </Card>

        {/* Order Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Order Actions</h3>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>
            <Button onClick={handleReject} variant="outline" className="border-red-500 text-red-500 hover:bg-red-50">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button onClick={handlePrint} variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button onClick={handleEmail} variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Button>
            <Button onClick={handleEdit} variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button onClick={handleRefill} variant="outline">
              <RotateCcw className="mr-2 h-4 w-4" />
              Refill
            </Button>
          </div>
        </Card>

        {/* Order History */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold">Order History</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <ShoppingCart className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Purchase order created</p>
                <p className="text-xs text-gray-500">Today, 10:30 AM</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Order created by {order.requestedBy}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                <Clock className="h-4 w-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Order submitted for approval</p>
                <p className="text-xs text-gray-500">Today, 10:35 AM</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Waiting for manager approval</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Order approved</p>
                <p className="text-xs text-gray-500">Today, 11:00 AM</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Approved by Finance Manager</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
