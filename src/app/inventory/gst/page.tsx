'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Receipt, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  CheckCircle,
  AlertTriangle,
  Calculator,
  FileText,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

export default function InventoryGST() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRate, setFilterRate] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const gstData = [
    {
      id: 1,
      productName: 'Laptop Dell XPS 13',
      sku: 'PROD001',
      hsnCode: '8471',
      gstRate: 18,
      cgst: 9,
      sgst: 9,
      igst: 0,
      taxableValue: 100000,
      gstAmount: 18000,
      totalValue: 118000,
      status: 'active',
      category: 'Electronics',
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      productName: 'Office Chair Ergonomic',
      sku: 'PROD002',
      hsnCode: '9401',
      gstRate: 12,
      cgst: 6,
      sgst: 6,
      igst: 0,
      taxableValue: 40000,
      gstAmount: 4800,
      totalValue: 44800,
      status: 'active',
      category: 'Furniture',
      lastUpdated: '2024-01-14'
    },
    {
      id: 3,
      productName: 'Wireless Mouse',
      sku: 'PROD003',
      hsnCode: '8471',
      gstRate: 18,
      cgst: 9,
      sgst: 9,
      igst: 0,
      taxableValue: 2000,
      gstAmount: 360,
      totalValue: 2360,
      status: 'active',
      category: 'Electronics',
      lastUpdated: '2024-01-13'
    },
    {
      id: 4,
      productName: 'Desk Lamp LED',
      sku: 'PROD004',
      hsnCode: '9405',
      gstRate: 12,
      cgst: 6,
      sgst: 6,
      igst: 0,
      taxableValue: 3000,
      gstAmount: 360,
      totalValue: 3360,
      status: 'active',
      category: 'Furniture',
      lastUpdated: '2024-01-12'
    },
    {
      id: 5,
      productName: 'Monitor 24" 4K',
      sku: 'PROD005',
      hsnCode: '8528',
      gstRate: 18,
      cgst: 9,
      sgst: 9,
      igst: 0,
      taxableValue: 20000,
      gstAmount: 3600,
      totalValue: 23600,
      status: 'active',
      category: 'Electronics',
      lastUpdated: '2024-01-11'
    }
  ];

  const filteredData = gstData.filter(item => {
    const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.hsnCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRate = filterRate === 'all' || item.gstRate.toString() === filterRate;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesRate && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRateBadge = (rate: number) => {
    if (rate >= 18) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    if (rate >= 12) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    if (rate >= 5) return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
  };

  const stats = [
    { title: 'Total Products', value: '1,245', color: 'text-blue-600' },
    { title: 'Total GST Value', value: '₹2,45,000', color: 'text-green-600' },
    { title: '18% GST Items', value: '856', color: 'text-red-600' },
    { title: '12% GST Items', value: '389', color: 'text-yellow-600' }
  ];

  const gstRates = ['all', '0', '5', '12', '18', '28'];
  const statuses = ['all', 'active', 'inactive', 'pending'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">GST Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage GST rates and tax calculations for inventory
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import GST
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add GST Rate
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
                <Receipt className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search products, SKU, or HSN code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterRate}
                onChange={(e) => setFilterRate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {gstRates.map((rate) => (
                  <option key={rate} value={rate}>
                    {rate === 'all' ? 'All GST Rates' : `${rate}% GST`}
                  </option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* GST Data */}
        <div className="space-y-4">
          {filteredData.map((item) => (
            <Card key={item.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                    <Receipt className="h-6 w-6 text-gray-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{item.productName}</h3>
                      {getStatusBadge(item.status)}
                      <Badge className={getRateBadge(item.gstRate)}>
                        {item.gstRate}% GST
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      SKU: {item.sku} • HSN: {item.hsnCode} • Category: {item.category}
                    </p>
                    <p className="text-sm text-gray-500">
                      Last Updated: {item.lastUpdated}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Taxable Value</p>
                    <p className="text-lg font-bold">₹{item.taxableValue.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">GST Amount</p>
                    <p className="text-lg font-bold">₹{item.gstAmount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Value</p>
                    <p className="text-lg font-bold">₹{item.totalValue.toLocaleString()}</p>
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
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">CGST</p>
                    <p className="text-sm">{item.cgst}%</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">SGST</p>
                    <p className="text-sm">{item.sgst}%</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">IGST</p>
                    <p className="text-sm">{item.igst}%</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Calculator className="h-4 w-4 mr-1" />
                      Calculate
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-1" />
                      Invoice
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* GST Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">GST Rate Distribution</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">18% GST</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">856 items</p>
                  <p className="text-xs text-gray-500">68.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">12% GST</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">389 items</p>
                  <p className="text-xs text-gray-500">31.2%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">5% GST</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">12 items</p>
                  <p className="text-xs text-gray-500">1.0%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">0% GST</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">8 items</p>
                  <p className="text-xs text-gray-500">0.6%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">GST Calculations</h3>
              <Button variant="outline" size="sm">Calculate All</Button>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Total Taxable Value</p>
                    <p className="text-2xl font-bold text-blue-600">₹16,60,000</p>
                  </div>
                  <Calculator className="h-8 w-8 text-blue-500" />
                </div>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-800 dark:text-green-200">Total GST Amount</p>
                    <p className="text-2xl font-bold text-green-600">₹2,45,000</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-800 dark:text-purple-200">Total Invoice Value</p>
                    <p className="text-2xl font-bold text-purple-600">₹19,05,000</p>
                  </div>
                  <Receipt className="h-8 w-8 text-purple-500" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* GST Reports */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">GST Reports</h3>
            <Button variant="outline" size="sm">Generate All Reports</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">GSTR-1</p>
                  <p className="text-sm text-gray-500">Outward supplies</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Receipt className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">GSTR-2</p>
                  <p className="text-sm text-gray-500">Inward supplies</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calculator className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">GSTR-3B</p>
                  <p className="text-sm text-gray-500">Monthly return</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}