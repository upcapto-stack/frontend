'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Plus, 
  Search, 
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  Calendar,
  FileText
} from 'lucide-react';

export default function GoodsReceipt() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState('');
  const [receiptDate, setReceiptDate] = useState('');
  const [receivedBy, setReceivedBy] = useState('');
  const [condition, setCondition] = useState('');
  const [notes, setNotes] = useState('');

  const receipts = [
    {
      id: 'GR-001',
      poNumber: 'PO-001',
      vendor: 'ABC Corporation',
      date: '2024-01-15',
      receivedBy: 'John Doe',
      status: 'completed',
      items: 5,
      value: 25000,
      condition: 'Good'
    },
    {
      id: 'GR-002',
      poNumber: 'PO-002',
      vendor: 'XYZ Limited',
      date: '2024-01-14',
      receivedBy: 'Jane Smith',
      status: 'pending',
      items: 3,
      value: 15000,
      condition: 'Good'
    },
    {
      id: 'GR-003',
      poNumber: 'PO-003',
      vendor: 'DEF Industries',
      date: '2024-01-13',
      receivedBy: 'Bob Wilson',
      status: 'completed',
      items: 8,
      value: 30000,
      condition: 'Good'
    },
    {
      id: 'GR-004',
      poNumber: 'PO-004',
      vendor: 'GHI Company',
      date: '2024-01-12',
      receivedBy: 'Alice Brown',
      status: 'partial',
      items: 2,
      value: 10000,
      condition: 'Damaged'
    },
    {
      id: 'GR-005',
      poNumber: 'PO-005',
      vendor: 'JKL Corporation',
      date: '2024-01-11',
      receivedBy: 'Mike Johnson',
      status: 'pending',
      items: 6,
      value: 20000,
      condition: 'Good'
    }
  ];

  const purchaseOrders = [
    'PO-001 - ABC Corporation (₹25,000)',
    'PO-002 - XYZ Limited (₹15,000)',
    'PO-003 - DEF Industries (₹30,000)',
    'PO-004 - GHI Company (₹10,000)',
    'PO-005 - JKL Corporation (₹20,000)'
  ];

  const users = [
    'John Doe',
    'Jane Smith',
    'Bob Wilson',
    'Alice Brown',
    'Mike Johnson'
  ];

  const conditions = [
    'Good',
    'Damaged',
    'Partial',
    'Missing Items',
    'Wrong Items'
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'partial':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Partial</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case 'Good':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Good</Badge>;
      case 'Damaged':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Damaged</Badge>;
      case 'Partial':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Partial</Badge>;
      default:
        return <Badge variant="outline">{condition}</Badge>;
    }
  };

  const handleReceiveGoods = () => {
    if (selectedOrder && receiptDate && receivedBy && condition) {
        order: selectedOrder,
        date: receiptDate,
        receivedBy,
        condition,
        notes
      });
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || receipt.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Goods Receipt</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Receive and track delivered goods
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Receive Goods
          </Button>
        </div>

        {/* Receipt Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Receipts</p>
                <p className="text-2xl font-bold text-blue-600">800</p>
              </div>
              <Package className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Receipt</p>
                <p className="text-2xl font-bold text-yellow-600">50</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-green-600">700</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Partial Receipt</p>
                <p className="text-2xl font-bold text-orange-600">50</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </Card>
        </div>

        {/* Receive Goods Form */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Plus className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Receive Goods</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Purchase Order
              </label>
              <select
                value={selectedOrder}
                onChange={(e) => setSelectedOrder(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select purchase order</option>
                {purchaseOrders.map((order) => (
                  <option key={order} value={order}>{order}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Receipt Date
              </label>
              <Input
                type="date"
                value={receiptDate}
                onChange={(e) => setReceiptDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Received By
              </label>
              <select
                value={receivedBy}
                onChange={(e) => setReceivedBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select received by</option>
                {users.map((user) => (
                  <option key={user} value={user}>{user}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select condition</option>
                {conditions.map((cond) => (
                  <option key={cond} value={cond}>{cond}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Notes
              </label>
              <Input
                placeholder="Enter notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center justify-end mt-4">
            <Button onClick={handleReceiveGoods}>
              <Package className="mr-2 h-4 w-4" />
              Receive Goods
            </Button>
          </div>
        </Card>

        {/* Search & Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Search & Filters</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search receipts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="partial">Partial</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Receipts Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Goods Receipts</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredReceipts.length} receipts found
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Receipt ID</th>
                  <th className="text-left py-3 px-4 font-medium">PO Number</th>
                  <th className="text-left py-3 px-4 font-medium">Vendor</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Received By</th>
                  <th className="text-left py-3 px-4 font-medium">Items</th>
                  <th className="text-left py-3 px-4 font-medium">Value</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Condition</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReceipts.map((receipt) => (
                  <tr key={receipt.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <span className="font-medium text-blue-600 dark:text-blue-400">{receipt.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{receipt.poNumber}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4 text-gray-400" />
                        <span>{receipt.vendor}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{receipt.date}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span>{receipt.receivedBy}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span>{receipt.items}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span>₹{receipt.value.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(receipt.status)}
                    </td>
                    <td className="py-3 px-4">
                      {getConditionBadge(receipt.condition)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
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
      </div>
    </AdminLayout>
  );
}
