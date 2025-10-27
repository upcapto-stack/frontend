'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Pill, 
  Search, 
  Filter,
  Eye,
  Edit,
  Trash2,
  Plus,
  AlertTriangle,
  CheckCircle,
  Package,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

export default function MedicationInventory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterStock, setFilterStock] = useState('all');

  const inventoryStats = [
    { title: 'Total Medications', value: '500', color: 'text-blue-600' },
    { title: 'In Stock', value: '450', color: 'text-green-600' },
    { title: 'Low Stock', value: '25', color: 'text-yellow-600' },
    { title: 'Out of Stock', value: '25', color: 'text-red-600' }
  ];

  const medications = [
    {
      id: 1,
      name: 'Lisinopril',
      genericName: 'Lisinopril',
      manufacturer: 'ABC Pharma',
      category: 'Cardiovascular',
      stock: 150,
      minStock: 50,
      maxStock: 300,
      expiryDate: '2024-12-31',
      price: 50,
      status: 'in_stock',
      description: 'ACE inhibitor for hypertension'
    },
    {
      id: 2,
      name: 'Metformin',
      genericName: 'Metformin',
      manufacturer: 'XYZ Pharma',
      category: 'Diabetes',
      stock: 75,
      minStock: 100,
      maxStock: 500,
      expiryDate: '2024-10-31',
      price: 30,
      status: 'low_stock',
      description: 'Biguanide for type 2 diabetes'
    },
    {
      id: 3,
      name: 'Amlodipine',
      genericName: 'Amlodipine',
      manufacturer: 'DEF Pharma',
      category: 'Cardiovascular',
      stock: 0,
      minStock: 50,
      maxStock: 200,
      expiryDate: '2024-08-31',
      price: 40,
      status: 'out_of_stock',
      description: 'Calcium channel blocker'
    },
    {
      id: 4,
      name: 'Omeprazole',
      genericName: 'Omeprazole',
      manufacturer: 'GHI Pharma',
      category: 'Gastrointestinal',
      stock: 200,
      minStock: 100,
      maxStock: 400,
      expiryDate: '2024-11-30',
      price: 25,
      status: 'in_stock',
      description: 'Proton pump inhibitor'
    },
    {
      id: 5,
      name: 'Atorvastatin',
      genericName: 'Atorvastatin',
      manufacturer: 'JKL Pharma',
      category: 'Cardiovascular',
      stock: 50,
      minStock: 75,
      maxStock: 250,
      expiryDate: '2024-09-30',
      price: 60,
      status: 'low_stock',
      description: 'HMG-CoA reductase inhibitor'
    }
  ];

  const filteredMedications = medications.filter(medication => {
    const matchesSearch = medication.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medication.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medication.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || medication.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || medication.status === filterStatus;
    const matchesStock = filterStock === 'all' || 
                        (filterStock === 'in_stock' && medication.status === 'in_stock') ||
                        (filterStock === 'low_stock' && medication.status === 'low_stock') ||
                        (filterStock === 'out_of_stock' && medication.status === 'out_of_stock');
    return matchesSearch && matchesCategory && matchesStatus && matchesStock;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">In Stock</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Out of Stock</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStockIcon = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'low_stock':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'out_of_stock':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStockLevel = (current: number, min: number, max: number) => {
    if (current === 0) return { level: 0, color: 'bg-red-500' };
    if (current <= min) return { level: (current / min) * 100, color: 'bg-yellow-500' };
    if (current >= max * 0.9) return { level: 100, color: 'bg-blue-500' };
    return { level: (current / max) * 100, color: 'bg-green-500' };
  };

  const categories = ['all', 'Cardiovascular', 'Diabetes', 'Gastrointestinal', 'Neurological', 'Respiratory'];
  const statuses = ['all', 'in_stock', 'low_stock', 'out_of_stock'];
  const stockLevels = ['all', 'in_stock', 'low_stock', 'out_of_stock'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Medication Inventory</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage medication stock and inventory
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline">
              <Package className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Medication
            </Button>
          </div>
        </div>

        {/* Inventory Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {inventoryStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Pill className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Search and Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search medications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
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
                    {status === 'all' ? 'All Status' : status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
              <select
                value={filterStock}
                onChange={(e) => setFilterStock(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {stockLevels.map((level) => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Stock Levels' : level.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Medications Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Medications</h3>
            <Button variant="outline" size="sm">Export</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Medication</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Generic Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Manufacturer</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Stock</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Expiry</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMedications.map((medication) => {
                  const stockLevel = getStockLevel(medication.stock, medication.minStock, medication.maxStock);
                  return (
                    <tr key={medication.id} className="border-b border-gray-200 dark:border-gray-700">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <Pill className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="font-medium">{medication.name}</p>
                            <p className="text-sm text-gray-500">{medication.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">{medication.genericName}</td>
                      <td className="py-3 px-4">{medication.manufacturer}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          {getStockIcon(medication.status)}
                          <div>
                            <p className="text-sm font-medium">{medication.stock}</p>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                              <div
                                className={`h-2 rounded-full ${stockLevel.color}`}
                                style={{ width: `${Math.min(stockLevel.level, 100)}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{medication.expiryDate}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">₹{medication.price}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(medication.status)}</td>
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
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Stock Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Low Stock Alerts</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Metformin - Low Stock
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    Current: 75, Minimum: 100
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Atorvastatin - Low Stock
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    Current: 50, Minimum: 75
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Out of Stock</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800 dark:text-red-200">
                    Amlodipine - Out of Stock
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-300">
                    Current: 0, Minimum: 50
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
