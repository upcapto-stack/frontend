'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload
} from 'lucide-react';

export default function GeneralLedger() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAccount, setFilterAccount] = useState('all');
  const [filterDate, setFilterDate] = useState('');

  const ledgerAccounts = [
    {
      id: 1,
      accountCode: '1001',
      accountName: 'Cash in Hand',
      accountType: 'Asset',
      balance: 50000,
      debit: 75000,
      credit: 25000,
      status: 'active'
    },
    {
      id: 2,
      accountCode: '1002',
      accountName: 'Bank Account - HDFC',
      accountType: 'Asset',
      balance: 250000,
      debit: 300000,
      credit: 50000,
      status: 'active'
    },
    {
      id: 3,
      accountCode: '2001',
      accountName: 'Accounts Payable',
      accountType: 'Liability',
      balance: 150000,
      debit: 50000,
      credit: 200000,
      status: 'active'
    },
    {
      id: 4,
      accountCode: '3001',
      accountName: 'Sales Revenue',
      accountType: 'Revenue',
      balance: 500000,
      debit: 0,
      credit: 500000,
      status: 'active'
    },
    {
      id: 5,
      accountCode: '4001',
      accountName: 'Office Rent',
      accountType: 'Expense',
      balance: 25000,
      debit: 25000,
      credit: 0,
      status: 'active'
    }
  ];

  const transactions = [
    {
      id: 1,
      date: '2024-01-15',
      account: 'Cash in Hand',
      description: 'Cash received from customer',
      debit: 10000,
      credit: 0,
      balance: 60000,
      reference: 'INV-001'
    },
    {
      id: 2,
      date: '2024-01-15',
      account: 'Bank Account - HDFC',
      description: 'Payment to supplier',
      debit: 0,
      credit: 15000,
      balance: 235000,
      reference: 'PO-002'
    },
    {
      id: 3,
      date: '2024-01-14',
      account: 'Sales Revenue',
      description: 'Product sales',
      debit: 0,
      credit: 25000,
      balance: 525000,
      reference: 'INV-003'
    },
    {
      id: 4,
      date: '2024-01-14',
      account: 'Office Rent',
      description: 'Monthly rent payment',
      debit: 25000,
      credit: 0,
      balance: 50000,
      reference: 'RENT-001'
    }
  ];

  const filteredAccounts = ledgerAccounts.filter(account => {
    const matchesSearch = account.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         account.accountCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterAccount === 'all' || account.accountType === filterAccount;
    return matchesSearch && matchesType;
  });

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'Asset':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Liability':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Revenue':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Expense':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const stats = [
    { title: 'Total Assets', value: '₹3,00,000', color: 'text-green-600' },
    { title: 'Total Liabilities', value: '₹1,50,000', color: 'text-red-600' },
    { title: 'Total Revenue', value: '₹5,00,000', color: 'text-blue-600' },
    { title: 'Total Expenses', value: '₹25,000', color: 'text-orange-600' }
  ];

  const accountTypes = ['all', 'Asset', 'Liability', 'Revenue', 'Expense'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">General Ledger</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage chart of accounts and general ledger entries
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
              Add Account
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
                <BookOpen className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search by account name or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterAccount}
                onChange={(e) => setFilterAccount(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {accountTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </option>
                ))}
              </select>
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-40"
              />
            </div>
          </div>
        </Card>

        {/* Chart of Accounts */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Chart of Accounts</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {filteredAccounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{account.accountName}</h4>
                      <Badge className={getAccountTypeColor(account.accountType)}>
                        {account.accountType}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">Code: {account.accountCode}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Balance</p>
                    <p className="font-bold">₹{account.balance.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Debit</p>
                    <p className="font-medium">₹{account.debit.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Credit</p>
                    <p className="font-medium">₹{account.credit.toLocaleString()}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Transactions */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2">Date</th>
                  <th className="text-left py-2">Account</th>
                  <th className="text-left py-2">Description</th>
                  <th className="text-right py-2">Debit</th>
                  <th className="text-right py-2">Credit</th>
                  <th className="text-right py-2">Balance</th>
                  <th className="text-left py-2">Reference</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2">{transaction.date}</td>
                    <td className="py-2">{transaction.account}</td>
                    <td className="py-2">{transaction.description}</td>
                    <td className="py-2 text-right">
                      {transaction.debit > 0 ? `₹${transaction.debit.toLocaleString()}` : '-'}
                    </td>
                    <td className="py-2 text-right">
                      {transaction.credit > 0 ? `₹${transaction.credit.toLocaleString()}` : '-'}
                    </td>
                    <td className="py-2 text-right">₹{transaction.balance.toLocaleString()}</td>
                    <td className="py-2">{transaction.reference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Trial Balance */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Trial Balance</h3>
            <Button variant="outline" size="sm">Generate Report</Button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-medium mb-3">Debit Balances</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Cash in Hand</span>
                    <span>₹50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bank Account</span>
                    <span>₹2,50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Office Rent</span>
                    <span>₹25,000</span>
                  </div>
                  <div className="flex justify-between font-bold border-t pt-2">
                    <span>Total Debit</span>
                    <span>₹3,25,000</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Credit Balances</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Accounts Payable</span>
                    <span>₹1,50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sales Revenue</span>
                    <span>₹5,00,000</span>
                  </div>
                  <div className="flex justify-between font-bold border-t pt-2">
                    <span>Total Credit</span>
                    <span>₹6,50,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
