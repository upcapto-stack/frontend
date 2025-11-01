'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Settings,
  Save,
  DollarSign,
  ShoppingCart,
  TrendingDown,
  CreditCard,
  ArrowDownRight,
  ArrowUpRight,
  Scale,
  FileText,
  CheckCircle,
  XCircle,
  Edit,
  Eye
} from 'lucide-react';

interface TransactionType {
  id: string;
  name: string;
  code: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  isActive: boolean;
}

interface TransactionConfig {
  transactionType: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  taxAccount: string;
  requiredFields: string[];
  taxRates: {
    cgst: number;
    sgst: number;
    igst: number;
    tds: number;
  };
}

const TransactionTypesManagement = () => {
  const [transactionTypes] = useState<TransactionType[]>([
    {
      id: '1',
      name: 'SALE',
      code: 'SALE',
      description: 'Revenue Entry',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true
    },
    {
      id: '2',
      name: 'PURCHASE',
      code: 'PURCHASE',
      description: 'Cost Entry',
      icon: <ShoppingCart className="h-5 w-5" />,
      color: 'bg-blue-500',
      isActive: true
    },
    {
      id: '3',
      name: 'EXPENSE',
      code: 'EXPENSE',
      description: 'Expense Entry',
      icon: <TrendingDown className="h-5 w-5" />,
      color: 'bg-red-500',
      isActive: true
    },
    {
      id: '4',
      name: 'PAYMENT',
      code: 'PAYMENT',
      description: 'Payment Entry',
      icon: <CreditCard className="h-5 w-5" />,
      color: 'bg-purple-500',
      isActive: true
    },
    {
      id: '5',
      name: 'RECEIPT',
      code: 'RECEIPT',
      description: 'Receipt Entry',
      icon: <ArrowDownRight className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true
    },
    {
      id: '6',
      name: 'TRANSFER',
      code: 'TRANSFER',
      description: 'Transfer Entry',
      icon: <ArrowUpRight className="h-5 w-5" />,
      color: 'bg-orange-500',
      isActive: true
    },
    {
      id: '7',
      name: 'ADJUSTMENT',
      code: 'ADJUSTMENT',
      description: 'Adjustment Entry',
      icon: <Scale className="h-5 w-5" />,
      color: 'bg-yellow-500',
      isActive: true
    },
    {
      id: '8',
      name: 'JOURNAL',
      code: 'JOURNAL',
      description: 'Journal Entry',
      icon: <FileText className="h-5 w-5" />,
      color: 'bg-gray-500',
      isActive: true
    }
  ]);

  const [selectedType, setSelectedType] = useState<string>('SALE');
  const [config, setConfig] = useState<TransactionConfig>({
    transactionType: 'SALE',
    description: 'Sales Revenue Entry',
    debitAccount: 'SALES',
    creditAccount: 'CASH',
    taxAccount: 'GST_PAYABLE',
    requiredFields: ['Customer Information', 'Product Details', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
    taxRates: {
      cgst: 9,
      sgst: 9,
      igst: 18,
      tds: 2
    }
  });

  const [showConfig, setShowConfig] = useState(false);

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
    setShowConfig(true);
    // Update config based on selected type
    const typeConfig = getTypeConfig(type);
    setConfig(typeConfig);
  };

  const getTypeConfig = (type: string): TransactionConfig => {
    const configs: { [key: string]: TransactionConfig } = {
      'SALE': {
        transactionType: 'SALE',
        description: 'Sales Revenue Entry',
        debitAccount: 'SALES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Customer Information', 'Product Details', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'PURCHASE': {
        transactionType: 'PURCHASE',
        description: 'Purchase Cost Entry',
        debitAccount: 'PURCHASES',
        creditAccount: 'ACCOUNTS_PAYABLE',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Vendor Information', 'Product Details', 'Tax Calculation', 'Payment Terms', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'EXPENSE': {
        transactionType: 'EXPENSE',
        description: 'Expense Entry',
        debitAccount: 'EXPENSES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Expense Category', 'Amount', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'PAYMENT': {
        transactionType: 'PAYMENT',
        description: 'Payment Entry',
        debitAccount: 'ACCOUNTS_PAYABLE',
        creditAccount: 'BANK',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Vendor Information', 'Amount', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'RECEIPT': {
        transactionType: 'RECEIPT',
        description: 'Receipt Entry',
        debitAccount: 'CASH',
        creditAccount: 'ACCOUNTS_RECEIVABLE',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Customer Information', 'Amount', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'TRANSFER': {
        transactionType: 'TRANSFER',
        description: 'Transfer Entry',
        debitAccount: 'CASH',
        creditAccount: 'BANK',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['From Account', 'To Account', 'Amount', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'ADJUSTMENT': {
        transactionType: 'ADJUSTMENT',
        description: 'Adjustment Entry',
        debitAccount: 'EXPENSES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Account Head', 'Amount', 'Adjustment Type', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'JOURNAL': {
        transactionType: 'JOURNAL',
        description: 'Journal Entry',
        debitAccount: 'CASH',
        creditAccount: 'SALES',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Account Head', 'Amount', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      }
    };
    return configs[type] || configs['SALE'];
  };

  const handleConfigChange = (field: string, value: string | number) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveConfig = () => {
    console.log('Saving configuration:', config);
    // Handle save configuration logic here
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
  Settings,
  Save,
  DollarSign,
  ShoppingCart,
  TrendingDown,
  CreditCard,
  ArrowDownRight,
  ArrowUpRight,
  Scale,
  FileText,
  CheckCircle,
  XCircle,
  Edit,
  Eye
} from 'lucide-react';

interface TransactionType {
  id: string;
  name: string;
  code: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  isActive: boolean;
}

interface TransactionConfig {
  transactionType: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  taxAccount: string;
  requiredFields: string[];
  taxRates: {
    cgst: number;
    sgst: number;
    igst: number;
    tds: number;
  };
}

const TransactionTypesManagement = () => {
  const [transactionTypes] = useState<TransactionType[]>([
    {
      id: '1',
      name: 'SALE',
      code: 'SALE',
      description: 'Revenue Entry',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true
    },
    {
      id: '2',
      name: 'PURCHASE',
      code: 'PURCHASE',
      description: 'Cost Entry',
      icon: <ShoppingCart className="h-5 w-5" />,
      color: 'bg-blue-500',
      isActive: true
    },
    {
      id: '3',
      name: 'EXPENSE',
      code: 'EXPENSE',
      description: 'Expense Entry',
      icon: <TrendingDown className="h-5 w-5" />,
      color: 'bg-red-500',
      isActive: true
    },
    {
      id: '4',
      name: 'PAYMENT',
      code: 'PAYMENT',
      description: 'Payment Entry',
      icon: <CreditCard className="h-5 w-5" />,
      color: 'bg-purple-500',
      isActive: true
    },
    {
      id: '5',
      name: 'RECEIPT',
      code: 'RECEIPT',
      description: 'Receipt Entry',
      icon: <ArrowDownRight className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true
    },
    {
      id: '6',
      name: 'TRANSFER',
      code: 'TRANSFER',
      description: 'Transfer Entry',
      icon: <ArrowUpRight className="h-5 w-5" />,
      color: 'bg-orange-500',
      isActive: true
    },
    {
      id: '7',
      name: 'ADJUSTMENT',
      code: 'ADJUSTMENT',
      description: 'Adjustment Entry',
      icon: <Scale className="h-5 w-5" />,
      color: 'bg-yellow-500',
      isActive: true
    },
    {
      id: '8',
      name: 'JOURNAL',
      code: 'JOURNAL',
      description: 'Journal Entry',
      icon: <FileText className="h-5 w-5" />,
      color: 'bg-gray-500',
      isActive: true
    }
  ]);

  const [selectedType, setSelectedType] = useState<string>('SALE');
  const [config, setConfig] = useState<TransactionConfig>({
    transactionType: 'SALE',
    description: 'Sales Revenue Entry',
    debitAccount: 'SALES',
    creditAccount: 'CASH',
    taxAccount: 'GST_PAYABLE',
    requiredFields: ['Customer Information', 'Product Details', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
    taxRates: {
      cgst: 9,
      sgst: 9,
      igst: 18,
      tds: 2
    }
  });

  const [showConfig, setShowConfig] = useState(false);

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
    setShowConfig(true);
    // Update config based on selected type
    const typeConfig = getTypeConfig(type);
    setConfig(typeConfig);
  };

  const getTypeConfig = (type: string): TransactionConfig => {
    const configs: { [key: string]: TransactionConfig } = {
      'SALE': {
        transactionType: 'SALE',
        description: 'Sales Revenue Entry',
        debitAccount: 'SALES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Customer Information', 'Product Details', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'PURCHASE': {
        transactionType: 'PURCHASE',
        description: 'Purchase Cost Entry',
        debitAccount: 'PURCHASES',
        creditAccount: 'ACCOUNTS_PAYABLE',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Vendor Information', 'Product Details', 'Tax Calculation', 'Payment Terms', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'EXPENSE': {
        transactionType: 'EXPENSE',
        description: 'Expense Entry',
        debitAccount: 'EXPENSES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Expense Category', 'Amount', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'PAYMENT': {
        transactionType: 'PAYMENT',
        description: 'Payment Entry',
        debitAccount: 'ACCOUNTS_PAYABLE',
        creditAccount: 'BANK',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Vendor Information', 'Amount', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'RECEIPT': {
        transactionType: 'RECEIPT',
        description: 'Receipt Entry',
        debitAccount: 'CASH',
        creditAccount: 'ACCOUNTS_RECEIVABLE',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Customer Information', 'Amount', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'TRANSFER': {
        transactionType: 'TRANSFER',
        description: 'Transfer Entry',
        debitAccount: 'CASH',
        creditAccount: 'BANK',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['From Account', 'To Account', 'Amount', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'ADJUSTMENT': {
        transactionType: 'ADJUSTMENT',
        description: 'Adjustment Entry',
        debitAccount: 'EXPENSES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Account Head', 'Amount', 'Adjustment Type', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'JOURNAL': {
        transactionType: 'JOURNAL',
        description: 'Journal Entry',
        debitAccount: 'CASH',
        creditAccount: 'SALES',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Account Head', 'Amount', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      }
    };
    return configs[type] || configs['SALE'];
  };

  const handleConfigChange = (field: string, value: string | number) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveConfig = () => {
    console.log('Saving configuration:', config);
    // Handle save configuration logic here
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
            <h1 className="text-3xl font-bold text-gray-900">🔄 Transaction Types Management</h1>
            <p className="text-gray-600 mt-2">Configure 8 transaction types with account mappings</p>
          </div>
        </div>
      </div>

      {/* 8 Transaction Types */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">8 Transaction Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {transactionTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => handleTypeSelect(type.name)}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedType === type.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`p-2 rounded-full ${type.color} text-white`}>
                    {type.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{type.name}</h3>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Badge className={type.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {type.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Settings className="h-3 w-3 mr-1" />
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transaction Configuration */}
      {showConfig && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {selectedType} Transaction Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                <input
                  type="text"
                  value={config.transactionType}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={config.description}
                  onChange={(e) => handleConfigChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Default Account Mappings</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit Account</label>
                  <select
                    value={config.debitAccount}
                    onChange={(e) => handleConfigChange('debitAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CASH">Cash</option>
                    <option value="BANK">Bank</option>
                    <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                    <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                    <option value="SALES">Sales</option>
                    <option value="PURCHASES">Purchases</option>
                    <option value="EXPENSES">Expenses</option>
                    <option value="ASSETS">Assets</option>
                    <option value="LIABILITIES">Liabilities</option>
                    <option value="EQUITY">Equity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit Account</label>
                  <select
                    value={config.creditAccount}
                    onChange={(e) => handleConfigChange('creditAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CASH">Cash</option>
                    <option value="BANK">Bank</option>
                    <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                    <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                    <option value="SALES">Sales</option>
                    <option value="PURCHASES">Purchases</option>
                    <option value="EXPENSES">Expenses</option>
                    <option value="ASSETS">Assets</option>
                    <option value="LIABILITIES">Liabilities</option>
                    <option value="EQUITY">Equity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tax Account</label>
                  <select
                    value={config.taxAccount}
                    onChange={(e) => handleConfigChange('taxAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="GST_PAYABLE">GST Payable</option>
                    <option value="TDS_PAYABLE">TDS Payable</option>
                    <option value="TAX_LIABILITY">Tax Liability</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Required Fields</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {config.requiredFields.map((field, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">{field}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Tax Configuration</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.cgst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, cgst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.sgst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, sgst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.igst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, igst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TDS Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.tds}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, tds: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveConfig} className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TransactionTypesManagement;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">🔄 Transaction Types Management</h1>
            <p className="text-gray-600 mt-2">Configure 8 transaction types with account mappings</p>
          </div>
        </div>
      </div>

      {/* 8 Transaction Types */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">8 Transaction Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {transactionTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => handleTypeSelect(type.name)}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedType === type.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`p-2 rounded-full ${type.color} text-white`}>
                    {type.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{type.name}</h3>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Badge className={type.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {type.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Settings,
  Save,
  DollarSign,
  ShoppingCart,
  TrendingDown,
  CreditCard,
  ArrowDownRight,
  ArrowUpRight,
  Scale,
  FileText,
  CheckCircle,
  XCircle,
  Edit,
  Eye
} from 'lucide-react';

interface TransactionType {
  id: string;
  name: string;
  code: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  isActive: boolean;
}

interface TransactionConfig {
  transactionType: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  taxAccount: string;
  requiredFields: string[];
  taxRates: {
    cgst: number;
    sgst: number;
    igst: number;
    tds: number;
  };
}

const TransactionTypesManagement = () => {
  const [transactionTypes] = useState<TransactionType[]>([
    {
      id: '1',
      name: 'SALE',
      code: 'SALE',
      description: 'Revenue Entry',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true
    },
    {
      id: '2',
      name: 'PURCHASE',
      code: 'PURCHASE',
      description: 'Cost Entry',
      icon: <ShoppingCart className="h-5 w-5" />,
      color: 'bg-blue-500',
      isActive: true
    },
    {
      id: '3',
      name: 'EXPENSE',
      code: 'EXPENSE',
      description: 'Expense Entry',
      icon: <TrendingDown className="h-5 w-5" />,
      color: 'bg-red-500',
      isActive: true
    },
    {
      id: '4',
      name: 'PAYMENT',
      code: 'PAYMENT',
      description: 'Payment Entry',
      icon: <CreditCard className="h-5 w-5" />,
      color: 'bg-purple-500',
      isActive: true
    },
    {
      id: '5',
      name: 'RECEIPT',
      code: 'RECEIPT',
      description: 'Receipt Entry',
      icon: <ArrowDownRight className="h-5 w-5" />,
      color: 'bg-green-500',
      isActive: true
    },
    {
      id: '6',
      name: 'TRANSFER',
      code: 'TRANSFER',
      description: 'Transfer Entry',
      icon: <ArrowUpRight className="h-5 w-5" />,
      color: 'bg-orange-500',
      isActive: true
    },
    {
      id: '7',
      name: 'ADJUSTMENT',
      code: 'ADJUSTMENT',
      description: 'Adjustment Entry',
      icon: <Scale className="h-5 w-5" />,
      color: 'bg-yellow-500',
      isActive: true
    },
    {
      id: '8',
      name: 'JOURNAL',
      code: 'JOURNAL',
      description: 'Journal Entry',
      icon: <FileText className="h-5 w-5" />,
      color: 'bg-gray-500',
      isActive: true
    }
  ]);

  const [selectedType, setSelectedType] = useState<string>('SALE');
  const [config, setConfig] = useState<TransactionConfig>({
    transactionType: 'SALE',
    description: 'Sales Revenue Entry',
    debitAccount: 'SALES',
    creditAccount: 'CASH',
    taxAccount: 'GST_PAYABLE',
    requiredFields: ['Customer Information', 'Product Details', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
    taxRates: {
      cgst: 9,
      sgst: 9,
      igst: 18,
      tds: 2
    }
  });

  const [showConfig, setShowConfig] = useState(false);

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
    setShowConfig(true);
    // Update config based on selected type
    const typeConfig = getTypeConfig(type);
    setConfig(typeConfig);
  };

  const getTypeConfig = (type: string): TransactionConfig => {
    const configs: { [key: string]: TransactionConfig } = {
      'SALE': {
        transactionType: 'SALE',
        description: 'Sales Revenue Entry',
        debitAccount: 'SALES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Customer Information', 'Product Details', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'PURCHASE': {
        transactionType: 'PURCHASE',
        description: 'Purchase Cost Entry',
        debitAccount: 'PURCHASES',
        creditAccount: 'ACCOUNTS_PAYABLE',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Vendor Information', 'Product Details', 'Tax Calculation', 'Payment Terms', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'EXPENSE': {
        transactionType: 'EXPENSE',
        description: 'Expense Entry',
        debitAccount: 'EXPENSES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Expense Category', 'Amount', 'Tax Calculation', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'PAYMENT': {
        transactionType: 'PAYMENT',
        description: 'Payment Entry',
        debitAccount: 'ACCOUNTS_PAYABLE',
        creditAccount: 'BANK',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Vendor Information', 'Amount', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'RECEIPT': {
        transactionType: 'RECEIPT',
        description: 'Receipt Entry',
        debitAccount: 'CASH',
        creditAccount: 'ACCOUNTS_RECEIVABLE',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Customer Information', 'Amount', 'Payment Method', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'TRANSFER': {
        transactionType: 'TRANSFER',
        description: 'Transfer Entry',
        debitAccount: 'CASH',
        creditAccount: 'BANK',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['From Account', 'To Account', 'Amount', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'ADJUSTMENT': {
        transactionType: 'ADJUSTMENT',
        description: 'Adjustment Entry',
        debitAccount: 'EXPENSES',
        creditAccount: 'CASH',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Account Head', 'Amount', 'Adjustment Type', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      },
      'JOURNAL': {
        transactionType: 'JOURNAL',
        description: 'Journal Entry',
        debitAccount: 'CASH',
        creditAccount: 'SALES',
        taxAccount: 'GST_PAYABLE',
        requiredFields: ['Account Head', 'Amount', 'Reference Number', 'Description'],
        taxRates: { cgst: 9, sgst: 9, igst: 18, tds: 2 }
      }
    };
    return configs[type] || configs['SALE'];
  };

  const handleConfigChange = (field: string, value: string | number) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveConfig = () => {
    console.log('Saving configuration:', config);
    // Handle save configuration logic here
  };

  
  const handleSettingsclassNameh3w3mr1Configure = () => {
    console.log('<Settings className="h-3 w-3 mr-1" />
                    Configure clicked');
    // TODO: Implement <Settings className="h-3 w-3 mr-1" />
                    Configure functionality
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
            <h1 className="text-3xl font-bold text-gray-900">🔄 Transaction Types Management</h1>
            <p className="text-gray-600 mt-2">Configure 8 transaction types with account mappings</p>
          </div>
        </div>
      </div>

      {/* 8 Transaction Types */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">8 Transaction Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {transactionTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => handleTypeSelect(type.name)}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedType === type.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`p-2 rounded-full ${type.color} text-white`}>
                    {type.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{type.name}</h3>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Badge className={type.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {type.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  <Buttonsize="sm" variant="outline" onClick={handleSettingsclassNameh3w3mr1Configure}>
                    <Settings className="h-3 w-3 mr-1" />
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transaction Configuration */}
      {showConfig && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {selectedType} Transaction Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                <input
                  type="text"
                  value={config.transactionType}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={config.description}
                  onChange={(e) => handleConfigChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Default Account Mappings</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit Account</label>
                  <select
                    value={config.debitAccount}
                    onChange={(e) => handleConfigChange('debitAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CASH">Cash</option>
                    <option value="BANK">Bank</option>
                    <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                    <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                    <option value="SALES">Sales</option>
                    <option value="PURCHASES">Purchases</option>
                    <option value="EXPENSES">Expenses</option>
                    <option value="ASSETS">Assets</option>
                    <option value="LIABILITIES">Liabilities</option>
                    <option value="EQUITY">Equity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit Account</label>
                  <select
                    value={config.creditAccount}
                    onChange={(e) => handleConfigChange('creditAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CASH">Cash</option>
                    <option value="BANK">Bank</option>
                    <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                    <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                    <option value="SALES">Sales</option>
                    <option value="PURCHASES">Purchases</option>
                    <option value="EXPENSES">Expenses</option>
                    <option value="ASSETS">Assets</option>
                    <option value="LIABILITIES">Liabilities</option>
                    <option value="EQUITY">Equity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tax Account</label>
                  <select
                    value={config.taxAccount}
                    onChange={(e) => handleConfigChange('taxAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="GST_PAYABLE">GST Payable</option>
                    <option value="TDS_PAYABLE">TDS Payable</option>
                    <option value="TAX_LIABILITY">Tax Liability</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Required Fields</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {config.requiredFields.map((field, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">{field}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Tax Configuration</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.cgst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, cgst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.sgst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, sgst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.igst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, igst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TDS Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.tds}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, tds: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveConfig} className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TransactionTypesManagement;

                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transaction Configuration */}
      {showConfig && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {selectedType} Transaction Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                <input
                  type="text"
                  value={config.transactionType}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={config.description}
                  onChange={(e) => handleConfigChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Default Account Mappings</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit Account</label>
                  <select
                    value={config.debitAccount}
                    onChange={(e) => handleConfigChange('debitAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CASH">Cash</option>
                    <option value="BANK">Bank</option>
                    <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                    <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                    <option value="SALES">Sales</option>
                    <option value="PURCHASES">Purchases</option>
                    <option value="EXPENSES">Expenses</option>
                    <option value="ASSETS">Assets</option>
                    <option value="LIABILITIES">Liabilities</option>
                    <option value="EQUITY">Equity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit Account</label>
                  <select
                    value={config.creditAccount}
                    onChange={(e) => handleConfigChange('creditAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="CASH">Cash</option>
                    <option value="BANK">Bank</option>
                    <option value="ACCOUNTS_RECEIVABLE">Accounts Receivable</option>
                    <option value="ACCOUNTS_PAYABLE">Accounts Payable</option>
                    <option value="SALES">Sales</option>
                    <option value="PURCHASES">Purchases</option>
                    <option value="EXPENSES">Expenses</option>
                    <option value="ASSETS">Assets</option>
                    <option value="LIABILITIES">Liabilities</option>
                    <option value="EQUITY">Equity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tax Account</label>
                  <select
                    value={config.taxAccount}
                    onChange={(e) => handleConfigChange('taxAccount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="GST_PAYABLE">GST Payable</option>
                    <option value="TDS_PAYABLE">TDS Payable</option>
                    <option value="TAX_LIABILITY">Tax Liability</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Required Fields</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {config.requiredFields.map((field, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">{field}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Tax Configuration</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.cgst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, cgst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.sgst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, sgst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">IGST Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.igst}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, igst: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">TDS Rate</label>
                  <input
                    type="number"
                    value={config.taxRates.tds}
                    onChange={(e) => handleConfigChange('taxRates', { ...config.taxRates, tds: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowConfig(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveConfig} className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TransactionTypesManagement;
