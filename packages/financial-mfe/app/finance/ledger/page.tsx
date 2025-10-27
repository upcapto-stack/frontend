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
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📊 General Ledger</h1>
            <p className="text-gray-600 mt-2">Complete transaction ledger with double-entry bookkeeping</p>
          </div>
        </div>
      </div>

      {/* Ledger Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Debits</p>
                <p className="text-2xl font-bold text-red-600">{stats.totalDebits}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Credits</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalCredits}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Net Balance</p>
                <p className="text-2xl font-bold text-blue-600">{stats.netBalance}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Transactions</p>
                <p className="text-2xl font-bold text-gray-900">{stats.transactions}</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-full">
                <FileText className="h-6 w-6 text-gray-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Transaction Filters */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">🔍 Transaction Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
              <select
                value={filters.transactionType}
                onChange={(e) => handleFilterChange('transactionType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All Types">All Types</option>
                <option value="SALE">Sale</option>
                <option value="PURCHASE">Purchase</option>
                <option value="EXPENSE">Expense</option>
                <option value="PAYMENT">Payment</option>
                <option value="RECEIPT">Receipt</option>
                <option value="TRANSFER">Transfer</option>
                <option value="ADJUSTMENT">Adjustment</option>
                <option value="JOURNAL">Journal</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Head</label>
              <select
                value={filters.accountHead}
                onChange={(e) => handleFilterChange('accountHead', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All Accounts">All Accounts</option>
                <option value="CASH">Cash</option>
                <option value="BANK">Bank</option>
                <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                <option value="INVENTORY">Inventory</option>
                <option value="SALES">Sales</option>
                <option value="PURCHASES">Purchases</option>
                <option value="EXPENSES">Expenses</option>
                <option value="ASSETS">Assets</option>
                <option value="LIABILITIES">Liabilities</option>
                <option value="EQUITY">Equity</option>
                <option value="COST_OF_GOODS_SOLD">Cost of Goods Sold</option>
                <option value="OTHER_INCOME">Other Income</option>
                <option value="OTHER_EXPENSES">Other Expenses</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All Status">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount Range</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.amountMin}
                  onChange={(e) => handleFilterChange('amountMin', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.amountMax}
                  onChange={(e) => handleFilterChange('amountMax', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleApplyFilters} className="bg-blue-600 hover:bg-blue-700">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Ledger Entries Table */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Ledger Entries Table</CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Transaction ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Account Head</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Debit</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Credit</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Balance</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900">Status</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {ledgerEntries.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{entry.date}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 font-medium">{entry.transactionId}</td>
                    <td className="py-3 px-4">
                      <Badge className="bg-blue-100 text-blue-800">{entry.type}</Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">{entry.accountHead}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{entry.description}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-red-600">{entry.debit}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-green-600">{entry.credit}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-gray-900">{entry.balance}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        {getStatusIcon(entry.status)}
                        <Badge className={getStatusColor(entry.status)}>
                          {entry.status}
                        </Badge>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-center">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Load More Entries
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GeneralLedger;
