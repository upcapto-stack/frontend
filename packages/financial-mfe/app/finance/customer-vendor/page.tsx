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

import type { Customer } from '@etelios/shared/api/customers';

/**
 * Finance-extended customer view: shares canonical fields, adds the
 * `balance` and `lastTransaction` strings the AR/AP tables need.
 */
interface FinancialCustomer extends Customer {
  balance: string;
  lastTransaction: string;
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

  const [customers] = useState<FinancialCustomer[]>([
    {
      id: '1',
      customerId: 'CUST-001',
      fullName: 'Raj Kumar',
      phone: '+91-9876543210',
      email: 'raj@email.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      balance: '₹15,000',
      lastTransaction: '2024-01-15',
      status: 'active'
    },
    {
      id: '2',
      customerId: 'CUST-002',
      fullName: 'Priya Sharma',
      phone: '+91-9876543211',
      email: 'priya@email.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      balance: '₹25,000',
      lastTransaction: '2024-01-14',
      status: 'active'
    },
    {
      id: '3',
      customerId: 'CUST-003',
      fullName: 'Amit Singh',
      phone: '+91-9876543212',
      email: 'amit@email.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      balance: '₹35,000',
      lastTransaction: '2024-01-13',
      status: 'active'
    },
    {
      id: '4',
      customerId: 'CUST-004',
      fullName: 'Sarah Kumar',
      phone: '+91-9876543213',
      email: 'sarah@email.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      balance: '₹5,000',
      lastTransaction: '2024-01-12',
      status: 'active'
    },
    {
      id: '5',
      customerId: 'CUST-005',
      fullName: 'Mike Raj',
      phone: '+91-9876543214',
      email: 'mike@email.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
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
    customer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.email ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.customerId ?? '').toLowerCase().includes(searchTerm.toLowerCase())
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
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Customer & Vendor Management</h1>
              <p className="text-gray-600 mt-1">Manage customers and vendors with financial integration</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCustomers.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">
              {stats.activeCustomers} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
            <Building2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVendors.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">
              {stats.activeVendors} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Balance</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹155,000</div>
            <p className="text-xs text-gray-600 mt-1">
              Accounts Receivable
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendor Balance</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹105,000</div>
            <p className="text-xs text-gray-600 mt-1">
              Accounts Payable
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search customers or vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Customers Section */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Customers ({filteredCustomers.length})</span>
            </CardTitle>
            <Button onClick={() => setShowAddCustomer(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Contact</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Balance</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Last Transaction</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900 font-medium">{customer.customerId}</td>
                    <td className="py-3 px-4 text-gray-900">{customer.fullName}</td>
                    <td className="py-3 px-4 text-gray-900">
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span>{customer.phone}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span>{customer.email}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right text-gray-900 font-medium">{customer.balance}</td>
                    <td className="py-3 px-4 text-gray-900">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span>{customer.lastTransaction}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge className={getStatusColor(customer.status ?? '')}>
                        <span className="flex items-center space-x-1">
                          {getStatusIcon(customer.status ?? '')}
                          <span className="capitalize">{customer.status}</span>
                        </span>
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Vendors Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="h-5 w-5" />
              <span>Vendors ({filteredVendors.length})</span>
            </CardTitle>
            <Button onClick={() => setShowAddVendor(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Vendor
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Vendor ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Contact</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Balance</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Last Transaction</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900 font-medium">{vendor.vendorId}</td>
                    <td className="py-3 px-4 text-gray-900">{vendor.name}</td>
                    <td className="py-3 px-4 text-gray-900">
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span>{vendor.phone}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-900">
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span>{vendor.email}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right text-gray-900 font-medium">{vendor.balance}</td>
                    <td className="py-3 px-4 text-gray-900">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span>{vendor.lastTransaction}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge className={getStatusColor(vendor.status)}>
                        <span className="flex items-center space-x-1">
                          {getStatusIcon(vendor.status)}
                          <span className="capitalize">{vendor.status}</span>
                        </span>
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerVendorIntegration;