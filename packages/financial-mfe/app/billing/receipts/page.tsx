'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BackButton from '@/components/ui/back-button';
import { 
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

export default function ReceiptManagement() {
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
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'issued':
        return <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />;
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/financial" label="Back to Financial" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-green-600 dark:text-green-400" />
                  Receipt Management
                </h1>
              </div>
            </div>
            <Button 
              onClick={handleCreateReceipt}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              <span className="text-sm sm:text-base">Create Receipt</span>
            </Button>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Manage and track all receipts
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalReceipts}</p>
                </div>
                <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Issued</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{stats.issuedReceipts}</p>
                </div>
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pendingReceipts}</p>
                </div>
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAmount}</p>
                </div>
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search receipts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                />
              </div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="All">All Status</option>
                <option value="issued">Issued</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="All">All Methods</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
                <option value="UPI Payment">UPI Payment</option>
                <option value="Cheque">Cheque</option>
              </select>
              <Input
                type="date"
                placeholder="Date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Receipts Table */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">
                Receipts ({filteredReceipts.length})
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
                <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                  <Filter className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Filter</span>
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Receipt #</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Customer</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Amount</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Payment Method</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-right py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReceipts.map((receipt) => (
                    <tr key={receipt.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{receipt.receiptNumber}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{receipt.date}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{receipt.customer}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{receipt.reference}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">{receipt.amount}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{receipt.paymentMethod}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <Badge className={getStatusColor(receipt.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(receipt.status)}
                            <span className="text-xs sm:text-sm capitalize">{receipt.status}</span>
                          </span>
                        </Badge>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <div className="flex items-center justify-end gap-1 sm:gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewReceipt(receipt.id)}
                            className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Eye className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePrintReceipt(receipt.id)}
                            className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Printer className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditReceipt(receipt.id)}
                            className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Edit className="h-4 w-4 text-gray-600 dark:text-gray-400" />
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
    </div>
  );
}