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
  RefreshCw,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  XCircle,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  FileText,
  BarChart3
} from 'lucide-react';

interface LedgerStats {
  totalDebits: string;
  totalCredits: string;
  netBalance: string;
  transactions: number;
}

interface LedgerEntry {
  id: string;
  date: string;
  transactionId: string;
  type: string;
  accountHead: string;
  description: string;
  debit: string;
  credit: string;
  balance: string;
  status: 'completed' | 'pending' | 'failed';
}

const GeneralLedger = () => {
  const [stats] = useState<LedgerStats>({
    totalDebits: '₹45,200,000',
    totalCredits: '₹45,200,000',
    netBalance: '₹0',
    transactions: 1250
  });

  const [filters, setFilters] = useState({
    dateFrom: '2024-01-01',
    dateTo: '2024-12-31',
    transactionType: 'All Types',
    accountHead: 'All Accounts',
    status: 'All Status',
    amountMin: '0',
    amountMax: '1000000'
  });

  const [ledgerEntries] = useState<LedgerEntry[]>([
    {
      id: '1',
      date: '2024-01-15',
      transactionId: 'TXN-001',
      type: 'SALE',
      accountHead: 'SALES',
      description: 'Product Sale',
      debit: '₹0',
      credit: '₹50,000',
      balance: '₹50,000',
      status: 'completed'
    },
    {
      id: '2',
      date: '2024-01-15',
      transactionId: 'TXN-001',
      type: 'SALE',
      accountHead: 'CASH',
      description: 'Cash Received',
      debit: '₹50,000',
      credit: '₹0',
      balance: '₹50,000',
      status: 'completed'
    },
    {
      id: '3',
      date: '2024-01-14',
      transactionId: 'TXN-002',
      type: 'EXPENSE',
      accountHead: 'EXPENSES',
      description: 'Office Supplies',
      debit: '₹5,000',
      credit: '₹0',
      balance: '₹5,000',
      status: 'completed'
    },
    {
      id: '4',
      date: '2024-01-14',
      transactionId: 'TXN-002',
      type: 'EXPENSE',
      accountHead: 'CASH',
      description: 'Cash Paid',
      debit: '₹0',
      credit: '₹5,000',
      balance: '₹45,000',
      status: 'completed'
    },
    {
      id: '5',
      date: '2024-01-13',
      transactionId: 'TXN-003',
      type: 'PAYMENT',
      accountHead: 'ACCOUNTS_PAYABLE',
      description: 'Vendor Payment',
      debit: '₹25,000',
      credit: '₹0',
      balance: '₹25,000',
      status: 'completed'
    },
    {
      id: '6',
      date: '2024-01-13',
      transactionId: 'TXN-003',
      type: 'PAYMENT',
      accountHead: 'BANK',
      description: 'Bank Transfer',
      debit: '₹0',
      credit: '₹25,000',
      balance: '₹20,000',
      status: 'completed'
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', filters);
    // Handle filter application logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">General Ledger</h1>
            <p className="text-gray-600 mt-1">View and manage all ledger entries</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Debits</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.totalDebits}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.totalCredits}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.netBalance}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <FileText className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.transactions}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Date From</label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Date To</label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Type</label>
              <select
                value={filters.transactionType}
                onChange={(e) => handleFilterChange('transactionType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Types</option>
                <option>SALE</option>
                <option>EXPENSE</option>
                <option>PAYMENT</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Account Head</label>
              <select
                value={filters.accountHead}
                onChange={(e) => handleFilterChange('accountHead', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Accounts</option>
                <option>SALES</option>
                <option>CASH</option>
                <option>EXPENSES</option>
                <option>ACCOUNTS_PAYABLE</option>
                <option>BANK</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Status</option>
                <option>completed</option>
                <option>pending</option>
                <option>failed</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleApplyFilters} className="w-full">
                <Search className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ledger Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Ledger Entries</span>
            </CardTitle>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Transaction ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Account Head</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Debit</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Credit</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Balance</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {ledgerEntries.map((entry) => (
                  <tr key={entry.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900">{entry.date}</td>
                    <td className="py-3 px-4 text-gray-900">{entry.transactionId}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{entry.type}</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-900">{entry.accountHead}</td>
                    <td className="py-3 px-4 text-gray-900">{entry.description}</td>
                    <td className="py-3 px-4 text-right text-red-600 font-medium">{entry.debit}</td>
                    <td className="py-3 px-4 text-right text-green-600 font-medium">{entry.credit}</td>
                    <td className="py-3 px-4 text-right text-gray-900 font-medium">{entry.balance}</td>
                    <td className="py-3 px-4 text-center">
                      <Badge className={getStatusColor(entry.status)}>
                        <span className="flex items-center space-x-1">
                          {getStatusIcon(entry.status)}
                          <span className="capitalize">{entry.status}</span>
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

export default GeneralLedger;