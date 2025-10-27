'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Plus, 
  Search, 
  Eye,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  User,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';

export default function VendorManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newVendor, setNewVendor] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: ''
  });

  const vendors = [
    {
      id: 1,
      name: 'ABC Corporation',
      contactPerson: 'John Smith',
      email: 'john@abc.com',
      phone: '+91 98765 43210',
      address: '123 Business Park, Mumbai, India',
      status: 'active',
      totalOrders: 150,
      totalValue: 1200000,
      rating: 4.8,
      lastOrder: '2024-01-15'
    },
    {
      id: 2,
      name: 'XYZ Limited',
      contactPerson: 'Jane Doe',
      email: 'jane@xyz.com',
      phone: '+91 98765 43211',
      address: '456 Industrial Area, Delhi, India',
      status: 'active',
      totalOrders: 100,
      totalValue: 800000,
      rating: 4.6,
      lastOrder: '2024-01-14'
    },
    {
      id: 3,
      name: 'DEF Industries',
      contactPerson: 'Bob Wilson',
      email: 'bob@def.com',
      phone: '+91 98765 43212',
      address: '789 Tech Hub, Bangalore, India',
      status: 'pending',
      totalOrders: 75,
      totalValue: 600000,
      rating: 4.4,
      lastOrder: '2024-01-13'
    },
    {
      id: 4,
      name: 'GHI Company',
      contactPerson: 'Alice Brown',
      email: 'alice@ghi.com',
      phone: '+91 98765 43213',
      address: '321 Corporate Center, Chennai, India',
      status: 'active',
      totalOrders: 50,
      totalValue: 400000,
      rating: 4.7,
      lastOrder: '2024-01-12'
    },
    {
      id: 5,
      name: 'JKL Corporation',
      contactPerson: 'Mike Johnson',
      email: 'mike@jkl.com',
      phone: '+91 98765 43214',
      address: '654 Business District, Pune, India',
      status: 'active',
      totalOrders: 40,
      totalValue: 300000,
      rating: 4.5,
      lastOrder: '2024-01-11'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleAddVendor = () => {
    if (newVendor.name && newVendor.contactPerson && newVendor.email && newVendor.phone) {
      setNewVendor({
        name: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: ''
      });
    }
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vendor.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Vendor Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage vendor information and relationships
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Vendor
          </Button>
        </div>

        {/* Vendor Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Vendors</p>
                <p className="text-2xl font-bold text-blue-600">150</p>
              </div>
              <Building className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Vendors</p>
                <p className="text-2xl font-bold text-green-600">120</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600">15</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Top Vendors</p>
                <p className="text-2xl font-bold text-purple-600">25</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-purple-500" />
            </div>
          </Card>
        </div>

        {/* Add Vendor Form */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Plus className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Add Vendor</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Vendor Name
              </label>
              <Input
                placeholder="Enter vendor name"
                value={newVendor.name}
                onChange={(e) => setNewVendor({...newVendor, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Contact Person
              </label>
              <Input
                placeholder="Enter contact person name"
                value={newVendor.contactPerson}
                onChange={(e) => setNewVendor({...newVendor, contactPerson: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter email address"
                value={newVendor.email}
                onChange={(e) => setNewVendor({...newVendor, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone
              </label>
              <Input
                placeholder="Enter phone number"
                value={newVendor.phone}
                onChange={(e) => setNewVendor({...newVendor, phone: e.target.value})}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Address
              </label>
              <Input
                placeholder="Enter address"
                value={newVendor.address}
                onChange={(e) => setNewVendor({...newVendor, address: e.target.value})}
              />
            </div>
          </div>
          <div className="flex items-center justify-end mt-4">
            <Button onClick={handleAddVendor}>
              <Plus className="mr-2 h-4 w-4" />
              Add Vendor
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
                  placeholder="Search vendors..."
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
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Vendors Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Vendors</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredVendors.length} vendors found
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Vendor Name</th>
                  <th className="text-left py-3 px-4 font-medium">Contact</th>
                  <th className="text-left py-3 px-4 font-medium">Email</th>
                  <th className="text-left py-3 px-4 font-medium">Phone</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Rating</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">{vendor.name}</p>
                          <p className="text-sm text-gray-500">{vendor.totalOrders} orders</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span>{vendor.contactPerson}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>{vendor.email}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{vendor.phone}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(vendor.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">★</span>
                        <span>{vendor.rating}</span>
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
