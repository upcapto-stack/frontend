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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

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
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  XCircle,
  Printer
} from 'lucide-react';

interface Receipt {
  id: string;
  receiptNumber: string;
  customer: string;
  amount: string;
  status: 'issued' | 'pending' | 'cancelled';
  date: string;
  paymentMethod: string;
  reference: string;
  description: string;
}

interface ReceiptStats {
  totalReceipts: number;
  issuedReceipts: number;
  pendingReceipts: number;
  totalAmount: string;
}

const ReceiptManagement = () => {
  const [stats] = useState<ReceiptStats>({
    totalReceipts: 67,
    issuedReceipts: 58,
    pendingReceipts: 9,
    totalAmount: '₹6.2L'
  });

  const [receipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RCP-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'issued',
      date: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-123456789',
      description: 'Receipt for Software Development Services'
    },
    {
      id: '2',
      receiptNumber: 'RCP-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      date: '2024-01-16',
      paymentMethod: 'Credit Card',
      reference: 'TXN-987654321',
      description: 'Receipt for Consulting Services'
    },
    {
      id: '3',
      receiptNumber: 'RCP-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'issued',
      date: '2024-01-14',
      paymentMethod: 'UPI Payment',
      reference: 'TXN-456789123',
      description: 'Receipt for IT Infrastructure Setup'
    },
    {
      id: '4',
      receiptNumber: 'RCP-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'issued',
      date: '2024-01-13',
      paymentMethod: 'Cheque',
      reference: 'CHQ-001',
      description: 'Receipt for Marketing Services'
    },
    {
      id: '5',
      receiptNumber: 'RCP-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-789123456',
      description: 'Receipt for Website Development'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'issued':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReceipts = receipts.filter(receipt => {
    const matchesSearch = receipt.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         receipt.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || receipt.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || receipt.paymentMethod === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreateReceipt = () => {
    console.log('Creating new receipt');
  };

  const handleViewReceipt = (receiptId: string) => {
    console.log('Viewing receipt:', receiptId);
  };

  const handleEditReceipt = (receiptId: string) => {
    console.log('Editing receipt:', receiptId);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    console.log('Deleting receipt:', receiptId);
  };

  const handlePrintReceipt = (receiptId: string) => {
    console.log('Printing receipt:', receiptId);
  };

  
  const handleFilterclassNameh4w4mr2Filters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
              Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
              Filters functionality
  };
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
            <h1 className="text-3xl font-bold text-gray-900">🧾 Receipt Management</h1>
            <p className="text-gray-600 mt-2">Generate and manage payment receipts</p>
          </div>
        </div>
      </div>

      {/* Receipt Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Receipts</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReceipts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Issued Receipts</p>
                <p className="text-2xl font-bold text-green-600">{stats.issuedReceipts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReceipts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="issued">Issued</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Methods</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
              <option value="UPI Payment">UPI Payment</option>
              <option value="Cheque">Cheque</option>
            </select>
            <input
              type="date"
              placeholder="From Date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="date"
              placeholder="To Date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Receipt List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Receipt List</CardTitle>
          <div className="flex space-x-2">
            <Button onClick={handleCreateReceipt} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Receipt
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

            <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filters}>
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;

          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReceipts.map((receipt) => (
              <div key={receipt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(receipt.status)}
                      <h3 className="text-lg font-semibold text-gray-900">{receipt.receiptNumber}</h3>
                      <Badge className={getStatusColor(receipt.status)}>
                        {receipt.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.customer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{receipt.amount}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.date}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{receipt.paymentMethod}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Ref: {receipt.reference}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{receipt.description}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleViewReceipt(receipt.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleEditReceipt(receipt.id)}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePrintReceipt(receipt.id)}>
                      <Printer className="h-4 w-4 mr-1" />
                      Print
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50" onClick={() => handleDeleteReceipt(receipt.id)}>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceiptManagement;
