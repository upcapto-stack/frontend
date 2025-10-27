'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  Package,
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  DollarSign,
  MapPin,
  Tag,
  Hash,
  Wrench,
  Shield,
  Archive,
  Calendar,
  Phone,
  Mail,
  History,
  Star,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export default function AssetTransfer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [isCreatingTransfer, setIsCreatingTransfer] = useState(false);

  const transfers = [
    {
      id: 'TRF-001',
      assetId: 'AST-001',
      assetName: 'Dell Laptop - XPS 13',
      from: 'IT Department',
      to: 'HR Department',
      type: 'Department Transfer',
      reason: 'Employee relocation',
      requestedBy: 'John Doe',
      approvedBy: 'Mike Johnson',
      status: 'Completed',
      requestDate: '2024-01-15',
      transferDate: '2024-01-16',
      notes: 'Laptop transferred due to employee moving to HR department'
    },
    {
      id: 'TRF-002',
      assetId: 'AST-002',
      assetName: 'Office Chair - Ergonomic',
      from: 'HR Department',
      to: 'Finance Department',
      type: 'Location Transfer',
      reason: 'Office reorganization',
      requestedBy: 'Jane Smith',
      approvedBy: 'Alice Brown',
      status: 'Pending',
      requestDate: '2024-01-20',
      transferDate: null,
      notes: 'Chair needed for new employee in Finance department'
    },
    {
      id: 'TRF-003',
      assetId: 'AST-003',
      assetName: 'Printer - HP LaserJet',
      from: 'Finance Department',
      to: 'Operations Department',
      type: 'Department Transfer',
      reason: 'Equipment reallocation',
      requestedBy: 'Bob Wilson',
      approvedBy: 'Mike Johnson',
      status: 'In Progress',
      requestDate: '2024-01-18',
      transferDate: null,
      notes: 'Printer transfer in progress'
    }
  ];

  const statuses = ['All', 'Pending', 'In Progress', 'Completed', 'Cancelled'];
  const types = ['All', 'Department Transfer', 'Location Transfer', 'Employee Transfer', 'Maintenance Transfer'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">In Progress</Badge>;
      case 'Cancelled':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Cancelled</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = transfer.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transfer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transfer.assetId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || transfer.status === selectedStatus;
    const matchesType = selectedType === 'all' || transfer.type === selectedType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Transfer</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Transfer assets between locations or departments
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingTransfer(true)}>
              <TrendingUp className="mr-2 h-4 w-4" />
              New Transfer
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search transfers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statuses.map((status) => (
                <option key={status} value={status === 'All' ? 'all' : status}>{status}</option>
              ))}
            </select>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {types.map((type) => (
                <option key={type} value={type === 'All' ? 'all' : type}>{type}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Transfers List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Asset Transfers ({filteredTransfers.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredTransfers.map((transfer) => (
              <div key={transfer.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{transfer.assetName}</h4>
                        {getStatusBadge(transfer.status)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Transfer ID</p>
                          <p className="font-medium">{transfer.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Asset ID</p>
                          <p className="font-medium">{transfer.assetId}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Type</p>
                          <p className="font-medium">{transfer.type}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">From</p>
                          <p className="font-medium">{transfer.from}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">To</p>
                          <p className="font-medium">{transfer.to}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Requested By</p>
                          <p className="font-medium">{transfer.requestedBy}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          <strong>Reason:</strong> {transfer.reason}
                        </p>
                        <p className="text-sm text-gray-500">
                          Requested: {transfer.requestDate} | 
                          {transfer.transferDate ? ` Transferred: ${transfer.transferDate}` : ' Pending transfer'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Create Transfer Modal */}
        {isCreatingTransfer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create New Transfer</h3>
                <Button variant="outline" onClick={() => setIsCreatingTransfer(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Asset *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select asset</option>
                      <option value="AST-001">AST-001 - Dell Laptop - XPS 13</option>
                      <option value="AST-002">AST-002 - Office Chair - Ergonomic</option>
                      <option value="AST-003">AST-003 - Printer - HP LaserJet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Transfer Type *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select type</option>
                      <option value="Department Transfer">Department Transfer</option>
                      <option value="Location Transfer">Location Transfer</option>
                      <option value="Employee Transfer">Employee Transfer</option>
                      <option value="Maintenance Transfer">Maintenance Transfer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">From *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select from location</option>
                      <option value="IT Department">IT Department</option>
                      <option value="HR Department">HR Department</option>
                      <option value="Finance Department">Finance Department</option>
                      <option value="Operations Department">Operations Department</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">To *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select to location</option>
                      <option value="IT Department">IT Department</option>
                      <option value="HR Department">HR Department</option>
                      <option value="Finance Department">Finance Department</option>
                      <option value="Operations Department">Operations Department</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Requested By *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter requester name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Transfer Date</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Reason *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter transfer reason"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Notes</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter additional notes"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingTransfer(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Transfer
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>New Transfer</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Package className="h-6 w-6" />
              <span>Bulk Transfer</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <FileText className="h-6 w-6" />
              <span>Transfer Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Export Data</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
