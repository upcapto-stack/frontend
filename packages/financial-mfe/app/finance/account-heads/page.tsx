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
        <div className="flex items-center space-x-4 mb-4">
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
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

  
  const handleEyeclassNameh3w3mr1View = () => {
    console.log('<Eye className="h-3 w-3 mr-1" />
                    View clicked');
    // TODO: Implement <Eye className="h-3 w-3 mr-1" />
                    View functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEyeclassNameh3w3mr1View}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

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

  
  const handleEditclassNameh3w3mr1Edit = () => {
    console.log('<Edit className="h-3 w-3 mr-1" />
                    Edit clicked');
    // TODO: Implement <Edit className="h-3 w-3 mr-1" />
                    Edit functionality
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
            <h1 className="text-3xl font-bold text-gray-900">📋 Account Heads Management</h1>
            <p className="text-gray-600 mt-2">Manage 13 account heads with balance tracking</p>
          </div>
        </div>
      </div>

      {/* 13 Account Heads */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">13 Account Heads</CardTitle>
          <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Account Head
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountHeads.map((account) => (
              <div key={account.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${account.color} text-white`}>
                      {account.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-600">{account.description}</p>
                    </div>
                  </div>
                  <Badge className={getTypeColor(account.type)}>
                    {account.type}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Balance:</span>
                    <span className="text-sm font-medium text-gray-900">{account.balance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Code:</span>
                    <span className="text-sm font-medium text-gray-900">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Status:</span>
                    <Badge className={account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {account.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                  <Buttonsize="sm" variant="outline" className="flex-1" onClick={handleEditclassNameh3w3mr1Edit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add New Account Head Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add New Account Head</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={newAccount.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select account type</option>
                  <option value="ASSET">Asset</option>
                  <option value="LIABILITY">Liability</option>
                  <option value="EQUITY">Equity</option>
                  <option value="REVENUE">Revenue</option>
                  <option value="EXPENSE">Expense</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Balance</label>
                <input
                  type="number"
                  value={newAccount.openingBalance}
                  onChange={(e) => handleInputChange('openingBalance', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter opening balance"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newAccount.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter account description"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAccount} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Add Account Head
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountHeadsManagement;
