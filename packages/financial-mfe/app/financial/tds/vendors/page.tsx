'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  Upload, 
  Download, 
  Filter,
  MoreHorizontal,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  Building,
  FileText,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  X,
  Check,
  AlertCircle
} from 'lucide-react';

interface Vendor {
  id: string;
  name: string;
  pan: string;
  status: 'active' | 'pending' | 'invalid' | 'duplicate';
  tdsEntries: number;
  lastPayment: string;
  totalTDSAmount: number;
  verificationStatus: 'verified' | 'pending' | 'failed';
  contact: string;
  email: string;
  address: string;
  gstNumber?: string;
  vendorType: 'individual' | 'company' | 'huf' | 'partnership';
  createdAt: string;
  lastVerified?: string;
}

interface VendorStats {
  totalVendors: number;
  activeVendors: number;
  pendingVerification: number;
  verifiedPANs: number;
  duplicatePANs: number;
}

const VendorPANManagement = () => {
  const [stats, setStats] = useState<VendorStats>({
    totalVendors: 1250,
    activeVendors: 1180,
    pendingVerification: 45,
    verifiedPANs: 1135,
    duplicatePANs: 12
  });

  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: '1',
      name: 'ABC Construction Ltd.',
      pan: 'ABCDE1234F',
      status: 'active',
      tdsEntries: 25,
      lastPayment: '2024-01-15',
      totalTDSAmount: 125000,
      verificationStatus: 'verified',
      contact: '+91-9876543210',
      email: 'abc@company.com',
      address: '123, Business Park, Mumbai-400001',
      gstNumber: '27ABCDE1234F1Z5',
      vendorType: 'company',
      createdAt: '2024-01-01',
      lastVerified: '2024-01-15'
    },
    {
      id: '2',
      name: 'XYZ Builders Private Ltd.',
      pan: 'XYZAB5678G',
      status: 'pending',
      tdsEntries: 15,
      lastPayment: '2024-01-10',
      totalTDSAmount: 75000,
      verificationStatus: 'pending',
      contact: '+91-9876543210',
      email: 'xyz@builders.com',
      address: '456, Industrial Area, Delhi-110001',
      vendorType: 'company',
      createdAt: '2024-01-05'
    },
    {
      id: '3',
      name: 'DEF Contractors & Associates',
      pan: 'DEFGH9012H',
      status: 'invalid',
      tdsEntries: 8,
      lastPayment: '2023-12-20',
      totalTDSAmount: 40000,
      verificationStatus: 'failed',
      contact: '+91-9876543210',
      email: 'def@contractors.com',
      address: '789, Construction Zone, Bangalore-560001',
      vendorType: 'partnership',
      createdAt: '2023-12-15'
    },
    {
      id: '4',
      name: 'GHI Services Limited',
      pan: 'GHIJK3456M',
      status: 'active',
      tdsEntries: 32,
      lastPayment: '2024-01-12',
      totalTDSAmount: 160000,
      verificationStatus: 'verified',
      contact: '+91-9876543210',
      email: 'ghi@services.com',
      address: '321, Service Center, Chennai-600001',
      gstNumber: '33GHIJK3456M2Z8',
      vendorType: 'company',
      createdAt: '2023-11-20',
      lastVerified: '2024-01-12'
    },
    {
      id: '5',
      name: 'JKL Professional Services',
      pan: 'JKLOP7890N',
      status: 'active',
      tdsEntries: 18,
      lastPayment: '2024-01-08',
      totalTDSAmount: 90000,
      verificationStatus: 'verified',
      contact: '+91-9876543210',
      email: 'jkl@professional.com',
      address: '654, Professional Hub, Pune-411001',
      vendorType: 'individual',
      createdAt: '2023-10-15',
      lastVerified: '2024-01-08'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [panStatusFilter, setPanStatusFilter] = useState('all');
  const [vendorTypeFilter, setVendorTypeFilter] = useState('all');
  const [tdsSectionFilter, setTdsSectionFilter] = useState('all');
  const [dateRangeFilter, setDateRangeFilter] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'invalid': return 'bg-red-100 text-red-800';
      case 'duplicate': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'invalid': return <AlertTriangle className="h-4 w-4" />;
      case 'duplicate': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getVerificationStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.pan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.contact.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || vendor.status === statusFilter;
    const matchesPANStatus = panStatusFilter === 'all' || vendor.verificationStatus === panStatusFilter;
    const matchesVendorType = vendorTypeFilter === 'all' || vendor.vendorType === vendorTypeFilter;
    
    return matchesSearch && matchesStatus && matchesPANStatus && matchesVendorType;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">👥 Vendor PAN Management Dashboard</h1>
            <p className="text-gray-600 mt-2">Comprehensive vendor PAN tracking and verification system</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Bulk Upload
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Vendor
            </Button>
          </div>
        </div>
      </div>

      {/* Vendor Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Vendors</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalVendors.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Vendors</p>
                <p className="text-2xl font-bold text-green-600">{stats.activeVendors.toLocaleString()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Verification</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingVerification}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Verified PANs</p>
                <p className="text-2xl font-bold text-green-600">{stats.verifiedPANs.toLocaleString()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Duplicate PANs</p>
                <p className="text-2xl font-bold text-red-600">{stats.duplicatePANs}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>🔍 Quick Search & Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <Input 
                  placeholder="Enter Vendor Name, PAN, or Contact..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Advanced
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <label className="text-sm font-medium">Status:</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="invalid">Invalid</option>
                  <option value="duplicate">Duplicate</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">PAN Status:</label>
                <select 
                  value={panStatusFilter}
                  onChange={(e) => setPanStatusFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="verified">Verified</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Vendor Type:</label>
                <select 
                  value={vendorTypeFilter}
                  onChange={(e) => setVendorTypeFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="individual">Individual</option>
                  <option value="company">Company</option>
                  <option value="huf">HUF</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">TDS Section:</label>
                <select 
                  value={tdsSectionFilter}
                  onChange={(e) => setTdsSectionFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="194C">194C</option>
                  <option value="194J">194J</option>
                  <option value="194I">194I</option>
                  <option value="194A">194A</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Date Range:</label>
                <select 
                  value={dateRangeFilter}
                  onChange={(e) => setDateRangeFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="thisMonth">This Month</option>
                  <option value="lastMonth">Last Month</option>
                  <option value="thisQuarter">This Quarter</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">Apply Filters</Button>
              <Button variant="outline" size="sm">Clear All</Button>
              <Button variant="outline" size="sm">Export Filtered</Button>
              <Button variant="outline" size="sm">Bulk Actions</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vendor List */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Vendor List with PAN Details</CardTitle>
          <CardDescription>Complete vendor information with PAN verification status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Vendor Name</th>
                  <th className="text-left py-3">PAN</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">TDS Entries</th>
                  <th className="text-left py-3">Last Payment</th>
                  <th className="text-left py-3">Total TDS</th>
                  <th className="text-left py-3">Verification</th>
                  <th className="text-left py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="border-b hover:bg-gray-50">
                    <td className="py-3">
                      <div>
                        <div className="font-medium">{vendor.name}</div>
                        <div className="text-sm text-gray-500">{vendor.contact}</div>
                        <div className="text-sm text-gray-500">{vendor.email}</div>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="font-mono text-sm">{vendor.pan}</div>
                      <div className="text-xs text-gray-500 capitalize">{vendor.vendorType}</div>
                    </td>
                    <td className="py-3">
                      <Badge className={getStatusColor(vendor.status)}>
                        {getStatusIcon(vendor.status)}
                        <span className="ml-1 capitalize">{vendor.status}</span>
                      </Badge>
                    </td>
                    <td className="py-3">
                      <div className="text-sm">{vendor.tdsEntries} entries</div>
                    </td>
                    <td className="py-3">
                      <div className="text-sm">{vendor.lastPayment}</div>
                    </td>
                    <td className="py-3">
                      <div className="text-sm font-medium">{formatCurrency(vendor.totalTDSAmount)}</div>
                    </td>
                    <td className="py-3">
                      <Badge className={getVerificationStatusColor(vendor.verificationStatus)}>
                        {vendor.verificationStatus === 'verified' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {vendor.verificationStatus === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                        {vendor.verificationStatus === 'failed' && <AlertTriangle className="h-3 w-3 mr-1" />}
                        <span className="capitalize">{vendor.verificationStatus}</span>
                      </Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" size="sm">Load More</Button>
            <Button variant="outline" size="sm">Export All</Button>
            <Button variant="outline" size="sm">Bulk Edit</Button>
            <Button variant="outline" size="sm">Bulk PAN Verification</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorPANManagement;
