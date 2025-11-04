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
  CreditCard,
  Building2,
  Smartphone,
  DollarSign,
  FileText,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

interface Payment {
  id: string;
  paymentId: string;
  invoiceNumber: string;
  customer: string;
  amount: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  method: string;
  date: string;
  reference: string;
  description: string;
}

interface PaymentStats {
  totalPayments: number;
  completedPayments: number;
  pendingPayments: number;
  failedPayments: number;
  totalAmount: string;
}

interface PaymentMethodBreakdown {
  method: string;
  amount: string;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

export default function PaymentManagement() {
  const [stats] = useState<PaymentStats>({
    totalPayments: 89,
    completedPayments: 75,
    pendingPayments: 10,
    failedPayments: 4,
    totalAmount: '₹8.5L'
  });

  const [payments] = useState<Payment[]>([
    {
      id: '1',
      paymentId: 'PAY-2024-001',
      invoiceNumber: 'INV-2024-001',
      customer: 'ABC Corporation',
      amount: '₹1,25,000',
      status: 'completed',
      method: 'Bank Transfer',
      date: '2024-01-15',
      reference: 'TXN-123456789',
      description: 'Payment for Software Development Services'
    },
    {
      id: '2',
      paymentId: 'PAY-2024-002',
      invoiceNumber: 'INV-2024-002',
      customer: 'XYZ Industries',
      amount: '₹85,000',
      status: 'pending',
      method: 'Credit Card',
      date: '2024-01-16',
      reference: 'TXN-987654321',
      description: 'Payment for Consulting Services'
    },
    {
      id: '3',
      paymentId: 'PAY-2024-003',
      invoiceNumber: 'INV-2024-003',
      customer: 'Tech Solutions Ltd',
      amount: '₹2,50,000',
      status: 'failed',
      method: 'UPI Payment',
      date: '2024-01-14',
      reference: 'TXN-456789123',
      description: 'Payment for IT Infrastructure Setup'
    },
    {
      id: '4',
      paymentId: 'PAY-2024-004',
      invoiceNumber: 'INV-2024-004',
      customer: 'Global Enterprises',
      amount: '₹45,000',
      status: 'completed',
      method: 'Cheque',
      date: '2024-01-13',
      reference: 'CHQ-001',
      description: 'Payment for Marketing Services'
    },
    {
      id: '5',
      paymentId: 'PAY-2024-005',
      invoiceNumber: 'INV-2024-005',
      customer: 'Startup Inc',
      amount: '₹15,000',
      status: 'refunded',
      method: 'Bank Transfer',
      date: '2024-01-12',
      reference: 'TXN-789123456',
      description: 'Refund for Website Development'
    }
  ]);

  const [paymentMethodBreakdown] = useState<PaymentMethodBreakdown[]>([
    {
      method: 'Bank Transfer',
      amount: '₹4,25,000',
      percentage: 50,
      icon: <Building2 className="h-4 w-4" />,
      color: 'bg-blue-500'
    },
    {
      method: 'Credit Card',
      amount: '₹2,55,000',
      percentage: 30,
      icon: <CreditCard className="h-4 w-4" />,
      color: 'bg-green-500'
    },
    {
      method: 'UPI Payment',
      amount: '₹1,27,500',
      percentage: 15,
      icon: <Smartphone className="h-4 w-4" />,
      color: 'bg-purple-500'
    },
    {
      method: 'Cheque',
      amount: '₹42,500',
      percentage: 5,
      icon: <FileText className="h-4 w-4" />,
      color: 'bg-yellow-500'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'refunded':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />;
      case 'refunded':
        return <DollarSign className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
      default:
        return null;
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'Bank Transfer':
        return <Building2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
      case 'Credit Card':
        return <CreditCard className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'UPI Payment':
        return <Smartphone className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
      case 'Cheque':
        return <FileText className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      default:
        return <CreditCard className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.paymentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || payment.status === selectedStatus;
    const matchesMethod = selectedMethod === 'All' || payment.method === selectedMethod;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleCreatePayment = () => {
    console.log('Creating new payment');
  };

  const handleViewPayment = (paymentId: string) => {
    console.log('Viewing payment:', paymentId);
  };

  const handleEditPayment = (paymentId: string) => {
    console.log('Editing payment:', paymentId);
  };

  const handleDeletePayment = (paymentId: string) => {
    console.log('Deleting payment:', paymentId);
  };

  const handleRetryPayment = (paymentId: string) => {
    console.log('Retrying payment:', paymentId);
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
                  <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-blue-600 dark:text-blue-400" />
                  Payment Management
                </h1>
              </div>
            </div>
            <Button 
              onClick={handleCreatePayment}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              <span className="text-sm sm:text-base">Create Payment</span>
            </Button>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Manage and track all payment transactions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalPayments}</p>
                </div>
                <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{stats.completedPayments}</p>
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
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pendingPayments}</p>
                </div>
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Failed</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-red-600 dark:text-red-400">{stats.failedPayments}</p>
                </div>
                <XCircle className="h-5 w-5 sm:h-6 sm:w-6 text-red-600 dark:text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200 col-span-2 lg:col-span-1">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAmount}</p>
                </div>
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Method Breakdown */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Payment Method Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {paymentMethodBreakdown.map((method, idx) => (
                <div key={idx} className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {method.icon}
                      <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{method.method}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">{method.amount}</span>
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{method.percentage}%</span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div
                      className={`${method.color} h-2 rounded-full`}
                      style={{ width: `${method.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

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
                  placeholder="Search payments..."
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
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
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

        {/* Payments Table */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">
                Payments ({filteredPayments.length})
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
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Payment ID</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Customer</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Amount</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Method</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-right py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{payment.paymentId}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{payment.invoiceNumber}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{payment.customer}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">{payment.amount}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <div className="flex items-center gap-1">
                          {getMethodIcon(payment.method)}
                          <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{payment.method}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <Badge className={getStatusColor(payment.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(payment.status)}
                            <span className="text-xs sm:text-sm capitalize">{payment.status}</span>
                          </span>
                        </Badge>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <div className="flex items-center justify-end gap-1 sm:gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewPayment(payment.id)}
                            className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Eye className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </Button>
                          {payment.status === 'failed' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRetryPayment(payment.id)}
                              className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <RefreshCw className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditPayment(payment.id)}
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