'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Edit,
  Eye,
  DollarSign,
  Building2,
  Users,
  CreditCard,
  Package,
  TrendingUp,
  ShoppingCart,
  TrendingDown,
  Home,
  Scale,
  FileText,
  Wallet,
  BarChart3,
  Settings,
  Save,
  X
} from 'lucide-react';

interface AccountHead {
  id: string;
  name: string;
  code: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  balance: string;
  icon: React.ReactNode;
  color: string;
  isActive: boolean;
  description: string;
}

interface NewAccountHead {
  name: string;
  type: string;
  openingBalance: string;
  description: string;
}

const AccountHeadsManagement = () => {
  const [accountHeads] = useState<AccountHead[]>([
    {
      id: '1',
      name: 'CASH',
      code: 'CASH',
      type: 'ASSET',
      balance: '₹2.5M',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true,
      description: 'Current Asset'
    },
    {
      id: '2',
      name: 'BANK',
      code: 'BANK',
      type: 'ASSET',
      balance: '₹8.2M',
      icon: <Building2 className="h-5 w-5" />,
      color: 'bg-blue-500',
      isActive: true,
      description: 'Current Asset'
    },
    {
      id: '3',
      name: 'ACCOUNTS_RECEIVABLE',
      code: 'AR',
      type: 'ASSET',
      balance: '₹3.5M',
      icon: <Users className="h-5 w-5" />,
      color: 'bg-purple-500',
      isActive: true,
      description: 'Current Asset'
    },
    {
      id: '4',
      name: 'ACCOUNTS_PAYABLE',
      code: 'AP',
      type: 'LIABILITY',
      balance: '₹2.2M',
      icon: <CreditCard className="h-5 w-5" />,
      color: 'bg-red-500',
      isActive: true,
      description: 'Current Liability'
    },
    {
      id: '5',
      name: 'INVENTORY',
      code: 'INV',
      type: 'ASSET',
      balance: '₹5.2M',
      icon: <Package className="h-5 w-5" />,
      color: 'bg-orange-500',
      isActive: true,
      description: 'Current Asset'
    },
    {
      id: '6',
      name: 'SALES',
      code: 'SALES',
      type: 'REVENUE',
      balance: '₹15.2M',
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true,
      description: 'Revenue'
    },
    {
      id: '7',
      name: 'PURCHASES',
      code: 'PUR',
      type: 'EXPENSE',
      balance: '₹8.5M',
      icon: <ShoppingCart className="h-5 w-5" />,
      color: 'bg-blue-500',
      isActive: true,
      description: 'Cost of Sales'
    },
    {
      id: '8',
      name: 'EXPENSES',
      code: 'EXP',
      type: 'EXPENSE',
      balance: '₹3.2M',
      icon: <TrendingDown className="h-5 w-5" />,
      color: 'bg-red-500',
      isActive: true,
      description: 'Operating Expense'
    },
    {
      id: '9',
      name: 'ASSETS',
      code: 'ASS',
      type: 'ASSET',
      balance: '₹12.5M',
      icon: <Home className="h-5 w-5" />,
      color: 'bg-gray-500',
      isActive: true,
      description: 'Fixed Assets'
    },
    {
      id: '10',
      name: 'LIABILITIES',
      code: 'LIAB',
      type: 'LIABILITY',
      balance: '₹8.2M',
      icon: <Scale className="h-5 w-5" />,
      color: 'bg-yellow-500',
      isActive: true,
      description: 'Long-term Debt'
    },
    {
      id: '11',
      name: 'EQUITY',
      code: 'EQ',
      type: 'EQUITY',
      balance: '₹12.7M',
      icon: <BarChart3 className="h-5 w-5" />,
      color: 'bg-purple-500',
      isActive: true,
      description: "Owner's Equity"
    },
    {
      id: '12',
      name: 'COST_OF_GOODS_SOLD',
      code: 'COGS',
      type: 'EXPENSE',
      balance: '₹6.8M',
      icon: <FileText className="h-5 w-5" />,
      color: 'bg-indigo-500',
      isActive: true,
      description: 'Cost of Sales'
    },
    {
      id: '13',
      name: 'OTHER_INCOME',
      code: 'OI',
      type: 'REVENUE',
      balance: '₹0.8M',
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-teal-500',
      isActive: true,
      description: 'Other Revenue'
    },
    {
      id: '14',
      name: 'OTHER_EXPENSES',
      code: 'OE',
      type: 'EXPENSE',
      balance: '₹0.5M',
      icon: <TrendingDown className="h-5 w-5" />,
      color: 'bg-pink-500',
      isActive: true,
      description: 'Other Expenses'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newAccount, setNewAccount] = useState<NewAccountHead>({
    name: '',
    type: '',
    openingBalance: '',
    description: ''
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET':
        return 'bg-green-100 text-green-800';
      case 'LIABILITY':
        return 'bg-red-100 text-red-800';
      case 'EQUITY':
        return 'bg-purple-100 text-purple-800';
      case 'REVENUE':
        return 'bg-blue-100 text-blue-800';
      case 'EXPENSE':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setNewAccount(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddAccount = () => {
    console.log('Adding new account:', newAccount);
    setShowAddForm(false);
    setNewAccount({
      name: '',
      type: '',
      openingBalance: '',
      description: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Account Heads</h1>
              <p className="text-gray-600 mt-1">Manage chart of accounts</p>
            </div>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Account Head
          </Button>
        </div>
      </div>

      {/* Add Account Form Modal */}
      {showAddForm && (
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Add New Account Head</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Account Name
                </label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter account name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Account Type
                </label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select type</option>
                  <option value="ASSET">ASSET</option>
                  <option value="LIABILITY">LIABILITY</option>
                  <option value="EQUITY">EQUITY</option>
                  <option value="REVENUE">REVENUE</option>
                  <option value="EXPENSE">EXPENSE</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Opening Balance
                </label>
                <input
                  type="text"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  placeholder="₹0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Description
                </label>
                <input
                  type="text"
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Enter description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddAccount}>
                <Save className="h-4 w-4 mr-2" />
                Save Account
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Account Heads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {accountHeads.map((account) => (
          <Card key={account.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className={`${account.color} p-3 rounded-lg text-white`}>
                  {account.icon}
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardTitle className="mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg">{account.name}</span>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Code:</span>
                  <span className="text-sm font-medium">{account.code}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Balance:</span>
                  <span className="text-lg font-bold text-gray-900">{account.balance}</span>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-xs text-gray-500">{account.description}</p>
                </div>
                <div className="pt-2">
                  <Badge variant={account.isActive ? 'default' : 'secondary'} className="w-full justify-center">
                    {account.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹32.4M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Liabilities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹10.4M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Equity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">₹12.7M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">₹16.0M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">₹19.0M</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AccountHeadsManagement;