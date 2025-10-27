'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRightLeft, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  Package,
  Truck
} from 'lucide-react';

export default function InventoryTransfers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const transfers = [
    {
      id: 1,
      transferNumber: 'TRF001',
      type: 'internal',
      fromLocation: 'Main Warehouse',
      toLocation: 'Branch Office - Mumbai',
      product: 'Laptop Dell XPS 13',
      sku: 'PROD001',
      quantity: 5,
      status: 'completed',
      requestedBy: 'John Smith',
      approvedBy: 'Sarah Johnson',
      requestedDate: '2024-01-15',
      completedDate: '2024-01-16',
      notes: 'Transfer for new branch setup'
    },
    {
      id: 2,
      transferNumber: 'TRF002',
      type: 'return',
      fromLocation: 'Customer Location',
      toLocation: 'Main Warehouse',
      product: 'Office Chair Ergonomic',
      sku: 'PROD002',
      quantity: 2,
      status: 'in_transit',
      requestedBy: 'Mike Chen',
      approvedBy: 'Lisa Brown',
      requestedDate: '2024-01-14',
      completedDate: null,
      notes: 'Customer return due to defect'
    },
    {
      id: 3,
      transferNumber: 'TRF003',
      type: 'internal',
      fromLocation: 'Branch Office - Delhi',
      toLocation: 'Main Warehouse',
      product: 'Wireless Mouse',
      sku: 'PROD003',
      quantity: 50,
      status: 'pending',
      requestedBy: 'David Wilson',
      approvedBy: null,
      requestedDate: '2024-01-13',
      completedDate: null,
      notes: 'Consolidation of excess stock'
    },
    {
      id: 4,
      transferNumber: 'TRF004',
      type: 'damage',
      fromLocation: 'Main Warehouse',
      toLocation: 'Damage Warehouse',
      product: 'Desk Lamp LED',
      sku: 'PROD004',
      quantity: 3,
      status: 'completed',
      requestedBy: 'Tom Anderson',
      approvedBy: 'Sarah Johnson',
      requestedDate: '2024-01-12',
      completedDate: '2024-01-12',
      notes: 'Damaged goods transfer'
    },
    {
      id: 5,
      transferNumber: 'TRF005',
      type: 'internal',
      fromLocation: 'Main Warehouse',
      toLocation: 'Branch Office - Bangalore',
      product: 'Monitor 24" 4K',
      sku: 'PROD005',
      quantity: 8,
      status: 'approved',
      requestedBy: 'Emily Davis',
      approvedBy: 'Mike Chen',
      requestedDate: '2024-01-11',
      completedDate: null,
      notes: 'Stock rebalancing for high demand'
    }
  ];

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = transfer.transferNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.fromLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.toLocation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || transfer.status === filterStatus;
    const matchesType = filterType === 'all' || transfer.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'in_transit':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">In Transit</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'internal':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Internal</Badge>;
      case 'return':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Return</Badge>;
      case 'damage':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Damage</Badge>;
      case 'external':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">External</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in_transit':
        return <Truck className="h-5 w-5 text-blue-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-purple-500" />;
      case 'rejected':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Transfers', value: '156', color: 'text-blue-600' },
    { title: 'Completed Today', value: '8', color: 'text-green-600' },
    { title: 'In Transit', value: '12', color: 'text-yellow-600' },
    { title: 'Pending Approval', value: '5', color: 'text-orange-600' }
  ];

  const statuses = ['all', 'completed', 'in_transit', 'pending', 'approved', 'rejected'];
  const types = ['all', 'internal', 'return', 'damage', 'external'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Transfers</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage stock transfers between locations
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Transfer
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <ArrowRightLeft className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search transfers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Transfers */}
        <div className="space-y-4">
          {filteredTransfers.map((transfer) => (
            <Card key={transfer.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(transfer.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{transfer.transferNumber}</h3>
                      {getStatusBadge(transfer.status)}
                      {getTypeBadge(transfer.type)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {transfer.product} (SKU: {transfer.sku})
                    </p>
                    <p className="text-sm text-gray-500">
                      From: {transfer.fromLocation} → To: {transfer.toLocation}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Quantity</p>
                    <p className="text-lg font-bold">{transfer.quantity}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Requested By</p>
                    <p className="text-sm font-medium">{transfer.requestedBy}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Requested Date</p>
                    <p className="text-sm font-medium">{transfer.requestedDate}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Completed Date</p>
                    <p className="text-sm font-medium">{transfer.completedDate || 'N/A'}</p>
                  </div>
                  <div className="flex space-x-2">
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
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Approved By</p>
                    <p className="text-sm">{transfer.approvedBy || 'Pending'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Notes</p>
                    <p className="text-sm">{transfer.notes}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Package className="h-4 w-4 mr-1" />
                      Track
                    </Button>
                    <Button variant="outline" size="sm">
                      <Truck className="h-4 w-4 mr-1" />
                      Logistics
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Transfer Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Transfer Types</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Internal Transfers</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">89</p>
                  <p className="text-xs text-gray-500">57.1%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Returns</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">34</p>
                  <p className="text-xs text-gray-500">21.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Damage Transfers</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">23</p>
                  <p className="text-xs text-gray-500">14.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">External Transfers</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">10</p>
                  <p className="text-xs text-gray-500">6.4%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Transfer TRF001 completed</p>
                  <p className="text-xs text-gray-500">5 Laptop Dell XPS 13 moved to Mumbai branch</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Truck className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Transfer TRF002 in transit</p>
                  <p className="text-xs text-gray-500">2 Office Chairs returning to warehouse</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Transfer TRF003 pending approval</p>
                  <p className="text-xs text-gray-500">50 Wireless Mice consolidation request</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Transfer TRF004 completed</p>
                  <p className="text-xs text-gray-500">3 Damaged Desk Lamps moved to damage warehouse</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}