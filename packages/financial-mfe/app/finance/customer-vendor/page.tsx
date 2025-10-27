'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Users,
  Building2,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  Calendar,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface IntegrationStats {
  totalCustomers: number;
  totalVendors: number;
  activeCustomers: number;
  activeVendors: number;
}

interface Customer {
  id: string;
  customerId: string;
  name: string;
  phone: string;
  email: string;
  balance: string;
  lastTransaction: string;
  status: 'active' | 'inactive';
}

interface Vendor {
  id: string;
  vendorId: string;
  name: string;
  phone: string;
  email: string;
  balance: string;
  lastTransaction: string;
  status: 'active' | 'inactive';
}

const CustomerVendorIntegration = () => {
  const [stats] = useState<IntegrationStats>({
    totalCustomers: 1250,
    totalVendors: 450,
    activeCustomers: 1180,
    activeVendors: 420
  });

  const [customers] = useState<Customer[]>([
    {
      id: '1',
      customerId: 'CUST-001',
      name: 'Raj Kumar',
      phone: '+91-9876543210',
      email: 'raj@email.com',
      balance: '₹15,000',
      lastTransaction: '2024-01-15',
      status: 'active'
    },
    {
      id: '2',
      customerId: 'CUST-002',
      name: 'Priya Sharma',
      phone: '+91-9876543211',
      email: 'priya@email.com',
      balance: '₹25,000',
      lastTransaction: '2024-01-14',
      status: 'active'
    },
    {
      id: '3',
      customerId: 'CUST-003',
      name: 'Amit Singh',
      phone: '+91-9876543212',
      email: 'amit@email.com',
      balance: '₹35,000',
      lastTransaction: '2024-01-13',
      status: 'active'
    },
    {
      id: '4',
      customerId: 'CUST-004',
      name: 'Sarah Kumar',
      phone: '+91-9876543213',
      email: 'sarah@email.com',
      balance: '₹5,000',
      lastTransaction: '2024-01-12',
      status: 'active'
    },
    {
      id: '5',
      customerId: 'CUST-005',
      name: 'Mike Raj',
      phone: '+91-9876543214',
      email: 'mike@email.com',
      balance: '₹75,000',
      lastTransaction: '2024-01-11',
      status: 'active'
    }
  ]);

  const [vendors] = useState<Vendor[]>([
    {
      id: '1',
      vendorId: 'VEND-001',
      name: 'ABC Corp',
      phone: '+91-9876543220',
      email: 'abc@email.com',
      balance: '₹15,000',
      lastTransaction: '2024-01-15',
      status: 'active'
    },
    {
      id: '2',
      vendorId: 'VEND-002',
      name: 'XYZ Ltd',
      phone: '+91-9876543221',
      email: 'xyz@email.com',
      balance: '₹25,000',
      lastTransaction: '2024-01-14',
      status: 'active'
    },
    {
      id: '3',
      vendorId: 'VEND-003',
      name: 'DEF Inc',
      phone: '+91-9876543222',
      email: 'def@email.com',
      balance: '₹35,000',
      lastTransaction: '2024-01-13',
      status: 'active'
    },
    {
      id: '4',
      vendorId: 'VEND-004',
      name: 'GHI Co',
      phone: '+91-9876543223',
      email: 'ghi@email.com',
      balance: '₹10,000',
      lastTransaction: '2024-01-12',
      status: 'active'
    },
    {
      id: '5',
      vendorId: 'VEND-005',
      name: 'JKL Corp',
      phone: '+91-9876543224',
      email: 'jkl@email.com',
      balance: '₹20,000',
      lastTransaction: '2024-01-11',
      status: 'active'
    }
  ]);

  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'inactive':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.customerId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredVendors = vendors.filter(vendor => 
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.vendorId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">👥 Customer/Vendor Integration</h1>
            <p className="text-gray-600 mt-2">Manage customers and vendors with financial transactions</p>
          </div>
        </div>
      </div>

      {/* Integration Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Customers</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalCustomers}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Vendors</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalVendors}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Building2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Customers</p>
                <p className="text-2xl font-bold text-green-600">{stats.activeCustomers}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Vendors</p>
                <p className="text-2xl font-bold text-green-600">{stats.activeVendors}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers and vendors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="Customers">Customers</option>
                <option value="Vendors">Vendors</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Customer Management */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">👥 Customer Management</CardTitle>
            <Button onClick={() => setShowAddCustomer(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add New Customer
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredCustomers.map((customer) => (
                <div key={customer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(customer.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {customer.customerId} - {customer.name}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3" />
                          <span>{customer.phone}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Mail className="h-3 w-3" />
                          <span>{customer.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{customer.balance}</p>
                      <p className="text-xs text-gray-500">Last: {customer.lastTransaction}</p>
                    </div>
                    <Badge className={getStatusColor(customer.status)}>
                      {customer.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Vendor Management */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">🏢 Vendor Management</CardTitle>
            <Button onClick={() => setShowAddVendor(true)} className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Add New Vendor
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredVendors.map((vendor) => (
                <div key={vendor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(vendor.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {vendor.vendorId} - {vendor.name}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3" />
                          <span>{vendor.phone}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Mail className="h-3 w-3" />
                          <span>{vendor.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{vendor.balance}</p>
                      <p className="text-xs text-gray-500">Last: {vendor.lastTransaction}</p>
                    </div>
                    <Badge className={getStatusColor(vendor.status)}>
                      {vendor.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Customer Modal */}
      {showAddCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Customer</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddCustomer(false)}>
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Customer Name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Address"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddCustomer(false)}>
                  Cancel
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Customer
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Vendor Modal */}
      {showAddVendor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Vendor</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddVendor(false)}>
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Vendor Name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Address"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddVendor(false)}>
                  Cancel
                </Button>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Vendor
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerVendorIntegration;
