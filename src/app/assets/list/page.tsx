'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package,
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
  TrendingUp,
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
  Archive
} from 'lucide-react';

export default function AssetList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const assets = [
    {
      id: 'AST-001',
      name: 'Dell Laptop - XPS 13',
      category: 'IT Equipment',
      subcategory: 'Laptop',
      brand: 'Dell',
      model: 'XPS 13',
      serialNumber: 'DLXPS13001',
      status: 'Active',
      condition: 'Good',
      location: 'IT Department',
      department: 'IT',
      assignedTo: 'John Doe',
      purchaseDate: '2024-01-15',
      purchasePrice: 75000,
      currentValue: 60000,
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-04-10',
      warrantyExpiry: '2025-01-15',
      tags: ['laptop', 'development', 'portable']
    },
    {
      id: 'AST-002',
      name: 'Office Chair - Ergonomic',
      category: 'Furniture',
      subcategory: 'Chair',
      brand: 'Herman Miller',
      model: 'Aeron',
      serialNumber: 'HMAERON001',
      status: 'Active',
      condition: 'Excellent',
      location: 'HR Department',
      department: 'HR',
      assignedTo: 'Jane Smith',
      purchaseDate: '2024-01-10',
      purchasePrice: 15000,
      currentValue: 12000,
      lastMaintenance: '2024-01-05',
      nextMaintenance: '2024-07-05',
      warrantyExpiry: '2025-01-10',
      tags: ['chair', 'ergonomic', 'office']
    },
    {
      id: 'AST-003',
      name: 'Printer - HP LaserJet',
      category: 'Office Equipment',
      subcategory: 'Printer',
      brand: 'HP',
      model: 'LaserJet Pro',
      serialNumber: 'HPLJPRO001',
      status: 'Maintenance',
      condition: 'Fair',
      location: 'Finance Department',
      department: 'Finance',
      assignedTo: 'Bob Wilson',
      purchaseDate: '2024-01-05',
      purchasePrice: 25000,
      currentValue: 18000,
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-02-15',
      warrantyExpiry: '2025-01-05',
      tags: ['printer', 'office', 'laser']
    },
    {
      id: 'AST-004',
      name: 'Server - Dell PowerEdge',
      category: 'IT Equipment',
      subcategory: 'Server',
      brand: 'Dell',
      model: 'PowerEdge R740',
      serialNumber: 'DLPE740001',
      status: 'Active',
      condition: 'Excellent',
      location: 'Server Room',
      department: 'IT',
      assignedTo: 'Alice Brown',
      purchaseDate: '2024-01-12',
      purchasePrice: 150000,
      currentValue: 120000,
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-04-12',
      warrantyExpiry: '2025-01-12',
      tags: ['server', 'infrastructure', 'critical']
    },
    {
      id: 'AST-005',
      name: 'Desk - Executive',
      category: 'Furniture',
      subcategory: 'Desk',
      brand: 'Steelcase',
      model: 'Executive',
      serialNumber: 'SCEXEC001',
      status: 'Active',
      condition: 'Good',
      location: 'CEO Office',
      department: 'Executive',
      assignedTo: 'Mike Johnson',
      purchaseDate: '2024-01-08',
      purchasePrice: 35000,
      currentValue: 28000,
      lastMaintenance: '2024-01-08',
      nextMaintenance: '2024-07-08',
      warrantyExpiry: '2025-01-08',
      tags: ['desk', 'executive', 'office']
    }
  ];

  const categories = ['All', 'IT Equipment', 'Furniture', 'Office Equipment', 'Vehicles', 'Machinery', 'Tools', 'Other'];
  const statuses = ['All', 'Active', 'Inactive', 'Maintenance', 'Retired'];
  const locations = ['All', 'Head Office', 'Branch Office', 'Warehouse', 'Factory', 'Remote Location'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Maintenance</Badge>;
      case 'Retired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Retired</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case 'Excellent':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>;
      case 'Good':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Good</Badge>;
      case 'Fair':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Fair</Badge>;
      case 'Poor':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Poor</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{condition}</Badge>;
    }
  };

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || asset.status === selectedStatus;
    const matchesLocation = selectedLocation === 'all' || asset.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesLocation;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset List</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage and track all assets
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Bulk Upload
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Package className="mr-2 h-4 w-4" />
              Add Asset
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
                  placeholder="Search assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((category) => (
                <option key={category} value={category === 'All' ? 'all' : category}>{category}</option>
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
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {locations.map((location) => (
                <option key={location} value={location === 'All' ? 'all' : location}>{location}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Assets Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Assets ({filteredAssets.length})</h3>
            <div className="flex items-center space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Name</option>
                <option value="category">Category</option>
                <option value="status">Status</option>
                <option value="location">Location</option>
                <option value="purchaseDate">Purchase Date</option>
                <option value="value">Value</option>
              </select>
              <Button
                variant="outline"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Asset</th>
                  <th className="text-left py-3 px-4 font-medium">Category</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Condition</th>
                  <th className="text-left py-3 px-4 font-medium">Location</th>
                  <th className="text-left py-3 px-4 font-medium">Assigned To</th>
                  <th className="text-left py-3 px-4 font-medium">Value</th>
                  <th className="text-left py-3 px-4 font-medium">Next Maintenance</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((asset) => (
                  <tr key={asset.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">{asset.name}</p>
                          <p className="text-sm text-gray-500">{asset.id}</p>
                          <p className="text-xs text-gray-400">{asset.serialNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <span className="text-sm font-medium">{asset.category}</span>
                        <p className="text-xs text-gray-500">{asset.subcategory}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(asset.status)}
                    </td>
                    <td className="py-3 px-4">
                      {getConditionBadge(asset.condition)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <div>
                          <span className="text-sm">{asset.location}</span>
                          <p className="text-xs text-gray-500">{asset.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{asset.assignedTo}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <div>
                          <span className="font-medium">₹{asset.currentValue.toLocaleString()}</span>
                          <p className="text-xs text-gray-500">Purchased: ₹{asset.purchasePrice.toLocaleString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{asset.nextMaintenance}</span>
                      </div>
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
                          <Wrench className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing 1 to {filteredAssets.length} of {filteredAssets.length} assets
          </p>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-blue-500 text-white">
              1
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
