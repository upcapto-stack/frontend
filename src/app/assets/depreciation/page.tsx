'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingDown,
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
  Plus,
  Calculator,
  Percent
} from 'lucide-react';

export default function AssetDepreciation() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isCalculatingDepreciation, setIsCalculatingDepreciation] = useState(false);

  const depreciationRecords = [
    {
      id: 'DEP-001',
      assetId: 'AST-001',
      assetName: 'Dell Laptop - XPS 13',
      category: 'IT Equipment',
      purchasePrice: 75000,
      currentValue: 60000,
      depreciationAmount: 15000,
      depreciationRate: 20,
      method: 'Straight Line',
      usefulLife: '3 years',
      purchaseDate: '2024-01-15',
      lastCalculated: '2024-01-15',
      nextCalculation: '2024-02-15',
      status: 'Active',
      accumulatedDepreciation: 15000,
      remainingValue: 60000
    },
    {
      id: 'DEP-002',
      assetId: 'AST-002',
      assetName: 'Office Chair - Ergonomic',
      category: 'Furniture',
      purchasePrice: 15000,
      currentValue: 12000,
      depreciationAmount: 3000,
      depreciationRate: 20,
      method: 'Straight Line',
      usefulLife: '5 years',
      purchaseDate: '2024-01-10',
      lastCalculated: '2024-01-10',
      nextCalculation: '2024-02-10',
      status: 'Active',
      accumulatedDepreciation: 3000,
      remainingValue: 12000
    },
    {
      id: 'DEP-003',
      assetId: 'AST-003',
      assetName: 'Printer - HP LaserJet',
      category: 'Office Equipment',
      purchasePrice: 25000,
      currentValue: 18000,
      depreciationAmount: 7000,
      depreciationRate: 28,
      method: 'Declining Balance',
      usefulLife: '4 years',
      purchaseDate: '2024-01-05',
      lastCalculated: '2024-01-05',
      nextCalculation: '2024-02-05',
      status: 'Active',
      accumulatedDepreciation: 7000,
      remainingValue: 18000
    },
    {
      id: 'DEP-004',
      assetId: 'AST-004',
      assetName: 'Server - Dell PowerEdge',
      category: 'IT Equipment',
      purchasePrice: 150000,
      currentValue: 120000,
      depreciationAmount: 30000,
      depreciationRate: 20,
      method: 'Straight Line',
      usefulLife: '5 years',
      purchaseDate: '2024-01-12',
      lastCalculated: '2024-01-12',
      nextCalculation: '2024-02-12',
      status: 'Active',
      accumulatedDepreciation: 30000,
      remainingValue: 120000
    }
  ];

  const methods = ['All', 'Straight Line', 'Declining Balance', 'Sum of Years', 'Units of Production'];
  const statuses = ['All', 'Active', 'Completed', 'Suspended'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>;
      case 'Suspended':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Suspended</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const filteredRecords = depreciationRecords.filter(record => {
    const matchesSearch = record.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         record.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         record.assetId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = selectedMethod === 'all' || record.method === selectedMethod;
    const matchesStatus = selectedStatus === 'all' || record.status === selectedStatus;
    
    return matchesSearch && matchesMethod && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Depreciation</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and calculate asset depreciation
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCalculatingDepreciation(true)}>
              <Calculator className="mr-2 h-4 w-4" />
              Calculate Depreciation
            </Button>
          </div>
        </div>

        {/* Depreciation Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <TrendingDown className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Depreciation</p>
                <p className="text-2xl font-bold">₹55,000</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <DollarSign className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining Value</p>
                <p className="text-2xl font-bold">₹210,000</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Percent className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Rate</p>
                <p className="text-2xl font-bold">22%</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Package className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Assets</p>
                <p className="text-2xl font-bold">4</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search depreciation records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {methods.map((method) => (
                <option key={method} value={method === 'All' ? 'all' : method}>{method}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statuses.map((status) => (
                <option key={status} value={status === 'All' ? 'all' : status}>{status}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Depreciation Records */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Depreciation Records ({filteredRecords.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredRecords.map((record) => (
              <div key={record.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                      <TrendingDown className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{record.assetName}</h4>
                        {getStatusBadge(record.status)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Depreciation ID</p>
                          <p className="font-medium">{record.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Asset ID</p>
                          <p className="font-medium">{record.assetId}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Method</p>
                          <p className="font-medium">{record.method}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Useful Life</p>
                          <p className="font-medium">{record.usefulLife}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Purchase Price</p>
                          <p className="font-medium">₹{record.purchasePrice.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Current Value</p>
                          <p className="font-medium">₹{record.currentValue.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Depreciation Amount</p>
                          <p className="font-medium text-red-600">₹{record.depreciationAmount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Depreciation Rate</p>
                          <p className="font-medium">{record.depreciationRate}%</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          <strong>Category:</strong> {record.category} | 
                          <strong> Purchase Date:</strong> {record.purchaseDate} | 
                          <strong> Last Calculated:</strong> {record.lastCalculated}
                        </p>
                        <p className="text-sm text-gray-500">
                          Next Calculation: {record.nextCalculation} | 
                          Accumulated Depreciation: ₹{record.accumulatedDepreciation.toLocaleString()}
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
                      <Calculator className="h-4 w-4" />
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

        {/* Calculate Depreciation Modal */}
        {isCalculatingDepreciation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Calculate Depreciation</h3>
                <Button variant="outline" onClick={() => setIsCalculatingDepreciation(false)}>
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
                    <label className="block text-sm font-medium mb-2">Depreciation Method *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select method</option>
                      <option value="Straight Line">Straight Line</option>
                      <option value="Declining Balance">Declining Balance</option>
                      <option value="Sum of Years">Sum of Years</option>
                      <option value="Units of Production">Units of Production</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Useful Life *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 3 years, 5 years"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Depreciation Rate (%)</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter depreciation rate"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Purchase Price *</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter purchase price"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Salvage Value</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter salvage value"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Calculation Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCalculatingDepreciation(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Calculate Depreciation
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingDown className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Calculator className="h-6 w-6" />
              <span>Calculate Depreciation</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>Depreciation Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <FileText className="h-6 w-6" />
              <span>Depreciation Schedule</span>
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
