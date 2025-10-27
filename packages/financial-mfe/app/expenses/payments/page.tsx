'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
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

const PaymentTracking = () => {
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
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'Company Credit Card':
      case 'Personal Card':
        return <CreditCard className="h-4 w-4" />;
      case 'Bank Transfer':
        return <Building2 className="h-4 w-4" />;
      case 'UPI Payment':
        return <Smartphone className="h-4 w-4" />;
      case 'Cash':
        return <DollarSign className="h-4 w-4" />;
      case 'Cheque':
        return <FileText className="h-4 w-4" />;
      default:
        return <CreditCard className="h-4 w-4" />;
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
    // Handle retry payment logic here
  };

  const handleProcessPayment = (paymentId: string) => {
    console.log('Processing payment:', paymentId);
    // Handle process payment logic here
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
            <h1 className="text-3xl font-bold text-gray-900">💳 Payment Tracking</h1>
            <p className="text-gray-600 mt-2">Track and manage all payment transactions</p>
          </div>
        </div>
      </div>

      {/* Payment Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Payments</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPayments}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Paid Payments</p>
                <p className="text-2xl font-bold text-green-600">{stats.paidPayments}</p>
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
                <p className="text-sm font-medium text-gray-600">Pending Payments</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingPayments}</p>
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
                <p className="text-sm font-medium text-gray-600">Failed Payments</p>
                <p className="text-2xl font-bold text-red-600">{stats.failedPayments}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Payment Methods Breakdown */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💰 Payment Methods Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paymentMethodBreakdown.map((method, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-600">
                      {method.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{method.method}</p>
                      <p className="text-xs text-gray-500">{method.amount}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${method.color} h-2 rounded-full`}
                        style={{ width: `${method.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-8">{method.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Payments */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payments.slice(0, 3).map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(payment.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {payment.paymentId} - {payment.amount}
                      </p>
                      <p className="text-xs text-gray-500">
                        {payment.method} • {payment.vendor}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(payment.status)}>
                      {payment.status}
                    </Badge>
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Filters */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">🔍 Payment Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Method</label>
              <select
                value={filters.method}
                onChange={(e) => handleFilterChange('method', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All</option>
                <option value="Company Credit Card">Company Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="UPI Payment">UPI Payment</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
                <option value="Personal Card">Personal Card</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date From</label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date To</label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount From</label>
              <input
                type="number"
                value={filters.amountFrom}
                onChange={(e) => handleFilterChange('amountFrom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount To</label>
              <input
                type="number"
                value={filters.amountTo}
                onChange={(e) => handleFilterChange('amountTo', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="100000"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Payment History</CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <div key={payment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getStatusIcon(payment.status)}
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-sm font-semibold text-gray-900">{payment.paymentId}</h3>
                        <span className="text-sm font-medium text-gray-900">{payment.amount}</span>
                        <Badge className={getStatusColor(payment.status)}>
                          {payment.status.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{payment.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {getMethodIcon(payment.method)}
                          <span>{payment.method}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Building2 className="h-4 w-4" />
                          <span>{payment.vendor}</span>
                        </div>
                        {payment.reference && (
                          <div className="flex items-center space-x-1">
                            <FileText className="h-4 w-4" />
                            <span>{payment.reference}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{payment.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>
                    {payment.status === 'failed' && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-red-600 border-red-300 hover:bg-red-50"
                        onClick={() => handleRetryPayment(payment.paymentId)}
                      >
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Retry Payment
                      </Button>
                    )}
                    {payment.status === 'pending' && (
                      <Button 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={() => handleProcessPayment(payment.paymentId)}
                      >
                        <Clock className="h-4 w-4 mr-1" />
                        Process Payment
                      </Button>
                    )}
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

export default PaymentTracking;
