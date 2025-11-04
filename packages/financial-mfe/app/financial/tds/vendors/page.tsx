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
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vendor PAN Management</CardTitle>
            <CardDescription>Comprehensive vendor PAN tracking and verification system</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Vendor PAN management content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default VendorPANManagement;