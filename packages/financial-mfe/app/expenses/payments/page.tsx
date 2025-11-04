'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BackButton from '@/components/ui/back-button';
import { 
  Search,
  Filter,
  Download,
  CreditCard,
  Building2,
  DollarSign,
  Smartphone,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  Eye,
  Calendar,
  TrendingUp,
  BarChart3
} from 'lucide-react';

interface Payment {
  id: string;
  paymentId: string;
  amount: string;
  status: 'paid' | 'pending' | 'failed';
  date: string;
  method: string;
  vendor: string;
  description: string;
  reference?: string;
}

interface PaymentStats {
  totalPayments: number;
  paidPayments: number;
  pendingPayments: number;
  failedPayments: number;
}

interface PaymentMethodBreakdown {
  method: string;
  amount: string;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

export default function PaymentTracking() {
  const [stats] = useState<PaymentStats>({
    totalPayments: 156,
    paidPayments: 142,
    pendingPayments: 12,
    failedPayments: 2
  });

  const [payments] = useState<Payment[]>([
    {
      id: '1',
      paymentId: 'PAY-2024-001',
      amount: '₹17,700',
      status: 'paid',
      date: '2024-01-15',
      method: 'Company Credit Card',
      vendor: 'ABC Office Supplies',
      description: 'Office supplies purchase',
      reference: 'TXN-123456789'
    },
    {
      id: '2',
      paymentId: 'PAY-2024-002',
      amount: '₹8,500',
      status: 'pending',
      date: '2024-01-16',
      method: 'Bank Transfer',
      vendor: 'Quick Travel Services',
      description: 'Travel expenses',
      reference: 'TXN-987654321'
    },
    {
      id: '3',
      paymentId: 'PAY-2024-003',
      amount: '₹25,000',
      status: 'failed',
      date: '2024-01-14',
      method: 'UPI Payment',
      vendor: 'XYZ Equipment Company',
      description: 'Equipment purchase',
      reference: 'TXN-456789123'
    },
    {
      id: '4',
      paymentId: 'PAY-2024-004',
      amount: '₹12,000',
      status: 'paid',
      date: '2024-01-13',
      method: 'Company Credit Card',
      vendor: 'Tech Solutions Inc',
      description: 'Software license renewal',
      reference: 'TXN-789123456'
    },
    {
      id: '5',
      paymentId: 'PAY-2024-005',
      amount: '₹5,500',
      status: 'paid',
      date: '2024-01-12',
      method: 'Cash',
      vendor: 'Local Office Supplies',
      description: 'Stationery items',
      reference: 'CASH-001'
    }
  ]);

  const [paymentMethodBreakdown] = useState<PaymentMethodBreakdown[]>([
    {
      method: 'Company Credit Card',
      amount: '₹1,25,000',
      percentage: 45,
      icon: <CreditCard className="h-4 w-4" />,
      color: 'bg-blue-500'
    },
    {
      method: 'Bank Transfer',
      amount: '₹85,000',
      percentage: 31,
      icon: <Building2 className="h-4 w-4" />,
      color: 'bg-green-500'
    },
    {
      method: 'UPI Payment',
      amount: '₹35,000',
      percentage: 13,
      icon: <Smartphone className="h-4 w-4" />,
      color: 'bg-purple-500'
    },
    {
      method: 'Cash',
      amount: '₹15,000',
      percentage: 5,
      icon: <DollarSign className="h-4 w-4" />,
      color: 'bg-yellow-500'
    },
    {
      method: 'Cheque',
      amount: '₹12,000',
      percentage: 4,
      icon: <FileText className="h-4 w-4" />,
      color: 'bg-gray-500'
    },
    {
      method: 'Personal Card',
      amount: '₹8,000',
      percentage: 3,
      icon: <CreditCard className="h-4 w-4" />,
      color: 'bg-indigo-500'
    }
  ]);

  const [filters, setFilters] = useState({
    status: 'All',
    method: 'All',
    dateFrom: '',
    dateTo: '',
    amountFrom: '',
    amountTo: '',
    vendor: 'All Vendors'
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'Company Credit Card':
      case 'Personal Card':
        return <CreditCard className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
      case 'Bank Transfer':
        return <Building2 className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'UPI Payment':
        return <Smartphone className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
      case 'Cash':
        return <DollarSign className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      case 'Cheque':
        return <FileText className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
      default:
        return <CreditCard className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesStatus = filters.status === 'All' || payment.status === filters.status;
    const matchesMethod = filters.method === 'All' || payment.method === filters.method;
    const matchesVendor = filters.vendor === 'All Vendors' || payment.vendor.includes(filters.vendor);
    
    return matchesStatus && matchesMethod && matchesVendor;
  });

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRetryPayment = (paymentId: string) => {
    console.log('Retrying payment:', paymentId);
    alert('Retrying payment...');
  };

  const handleProcessPayment = (paymentId: string) => {
    console.log('Processing payment:', paymentId);
    alert('Processing payment...');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/expenses" label="Back to Expenses" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-green-600 dark:text-green-400" />
                  Payment Tracking
                </h1>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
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
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Track and manage expense payments
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Payments</p>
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
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Paid</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{stats.paidPayments}</p>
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
        </div>

        {/* Payment Method Breakdown */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Payment Method Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {paymentMethodBreakdown.map((method, idx) => (
                <div key={idx} className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {method.icon}
                      <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{method.method}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">{method.amount}</span>
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{method.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="All">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <select
                value={filters.method}
                onChange={(e) => handleFilterChange('method', e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="All">All Methods</option>
                <option value="Company Credit Card">Company Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="UPI Payment">UPI Payment</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
              </select>
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                placeholder="From Date"
                className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Payments Table */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">
              Payments ({filteredPayments.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Payment ID</th>
                    <th className="text-left py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Vendor</th>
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
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{payment.date}</span>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{payment.vendor}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{payment.description}</span>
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
                            <span className="text-xs capitalize">{payment.status}</span>
                          </span>
                        </Badge>
                      </td>
                      <td className="py-3 px-2 sm:px-4">
                        <div className="flex items-center justify-end gap-1 sm:gap-2">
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
                          {payment.status === 'pending' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleProcessPayment(payment.id)}
                              className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <Clock className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => console.log('View payment:', payment.id)}
                            className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Eye className="h-4 w-4 text-gray-600 dark:text-gray-400" />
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