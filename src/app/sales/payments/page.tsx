'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Send,
  Receipt
} from 'lucide-react';

export default function SalesPayments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterMethod, setFilterMethod] = useState('all');

  const payments = [
    {
      id: 1,
      paymentNumber: 'PAY-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      paymentDate: '2024-01-15',
      amount: 172000,
      method: 'Bank Transfer',
      status: 'completed',
      invoiceNumber: 'INV-001',
      transactionId: 'TXN123456789',
      notes: 'Payment received successfully'
    },
    {
      id: 2,
      paymentNumber: 'PAY-002',
      customerName: 'Emily Davis',
      customerEmail: 'emily.davis@email.com',
      customerPhone: '+1 (555) 234-5678',
      paymentDate: '2024-01-14',
      amount: 88500,
      method: 'Credit Card',
      status: 'pending',
      invoiceNumber: 'INV-002',
      transactionId: 'TXN987654321',
      notes: 'Payment processing'
    },
    {
      id: 3,
      paymentNumber: 'PAY-003',
      customerName: 'Mike Chen',
      customerEmail: 'mike.chen@email.com',
      customerPhone: '+1 (555) 345-6789',
      paymentDate: '2024-01-13',
      amount: 51100,
      method: 'Cash',
      status: 'completed',
      invoiceNumber: 'INV-003',
      transactionId: 'CASH001',
      notes: 'Cash payment received'
    },
    {
      id: 4,
      paymentNumber: 'PAY-004',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.johnson@email.com',
      customerPhone: '+1 (555) 456-7890',
      paymentDate: '2024-01-12',
      amount: 29500,
      method: 'Cheque',
      status: 'failed',
      invoiceNumber: 'INV-004',
      transactionId: 'CHQ001',
      notes: 'Cheque bounced'
    },
    {
      id: 5,
      paymentNumber: 'PAY-005',
      customerName: 'David Wilson',
      customerEmail: 'david.wilson@email.com',
      customerPhone: '+1 (555) 567-8901',
      paymentDate: '2024-01-11',
      amount: 131600,
      method: 'UPI',
      status: 'completed',
      invoiceNumber: 'INV-005',
      transactionId: 'UPI123456',
      notes: 'UPI payment successful'
    }
  ];

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.paymentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    const matchesMethod = filterMethod === 'all' || payment.method === filterMethod;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      case 'refunded':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Refunded</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'Bank Transfer':
        return <CreditCard className="h-5 w-5 text-blue-500" />;
      case 'Credit Card':
        return <CreditCard className="h-5 w-5 text-purple-500" />;
      case 'Cash':
        return <Receipt className="h-5 w-5 text-green-500" />;
      case 'Cheque':
        return <Receipt className="h-5 w-5 text-orange-500" />;
      case 'UPI':
        return <CreditCard className="h-5 w-5 text-cyan-500" />;
      default:
        return <CreditCard className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'failed':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'refunded':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Payments', value: '1,245', color: 'text-blue-600' },
    { title: 'Completed Payments', value: '1,180', color: 'text-green-600' },
    { title: 'Pending Payments', value: '45', color: 'text-yellow-600' },
    { title: 'Total Amount', value: '₹2,45,00,000', color: 'text-purple-600' }
  ];

  const statuses = ['all', 'completed', 'pending', 'failed', 'refunded'];
  const methods = ['all', 'Bank Transfer', 'Credit Card', 'Cash', 'Cheque', 'UPI'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Payment Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and manage customer payments
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Record Payment
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <CreditCard className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search payments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={filterMethod}
                onChange={(e) => setFilterMethod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {methods.map((method) => (
                  <option key={method} value={method}>
                    {method === 'all' ? 'All Methods' : method}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Payments */}
        <div className="space-y-4">
          {filteredPayments.map((payment) => (
            <Card key={payment.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(payment.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{payment.paymentNumber}</h3>
                      {getStatusBadge(payment.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Customer: {payment.customerName} • {payment.customerEmail}
                    </p>
                    <p className="text-sm text-gray-500">
                      Payment Date: {payment.paymentDate} • Invoice: {payment.invoiceNumber}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Amount</p>
                    <p className="text-lg font-bold">₹{payment.amount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Method</p>
                    <div className="flex items-center space-x-1">
                      {getMethodIcon(payment.method)}
                      <p className="text-sm font-medium">{payment.method}</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Transaction ID</p>
                    <p className="text-sm font-medium">{payment.transactionId}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Receipt className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Phone</p>
                    <p className="text-sm">{payment.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Notes</p>
                    <p className="text-sm">{payment.notes}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send className="h-4 w-4 mr-1" />
                      Receipt
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Payment Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Payment Methods</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Bank Transfer</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">456 payments</p>
                  <p className="text-xs text-gray-500">36.6%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">Credit Card</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">389 payments</p>
                  <p className="text-xs text-gray-500">31.2%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Cash</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">234 payments</p>
                  <p className="text-xs text-gray-500">18.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                  <span className="text-sm">UPI</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">123 payments</p>
                  <p className="text-xs text-gray-500">9.9%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Cheque</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">43 payments</p>
                  <p className="text-xs text-gray-500">3.5%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Payments</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">PAY-001 - John Smith</p>
                  <p className="text-xs text-gray-500">₹1,72,000 • Bank Transfer • Completed</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">PAY-002 - Emily Davis</p>
                  <p className="text-xs text-gray-500">₹88,500 • Credit Card • Pending</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">PAY-003 - Mike Chen</p>
                  <p className="text-xs text-gray-500">₹51,100 • Cash • Completed</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">PAY-004 - Sarah Johnson</p>
                  <p className="text-xs text-gray-500">₹29,500 • Cheque • Failed</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">PAY-005 - David Wilson</p>
                  <p className="text-xs text-gray-500">₹1,31,600 • UPI • Completed</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
