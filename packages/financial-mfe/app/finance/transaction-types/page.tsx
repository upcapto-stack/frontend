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
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Transaction Types</h1>
            <p className="text-gray-600 mt-1">Configure and manage transaction types</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction Types List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Transaction Types</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {transactionTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleTypeSelect(type.code)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedType === type.code
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`${type.color} p-2 rounded-lg text-white`}>
                        {type.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{type.name}</div>
                        <div className="text-sm text-gray-600">{type.description}</div>
                      </div>
                      {type.isActive ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-2">
          {showConfig ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>Configuration: {config.transactionType}</span>
                  </CardTitle>
                  <Button onClick={handleSaveConfig}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Configuration
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Transaction Type
                        </label>
                        <input
                          type="text"
                          value={config.transactionType}
                          readOnly
                          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Description
                        </label>
                        <input
                          type="text"
                          value={config.description}
                          onChange={(e) => handleConfigChange('description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Account Mapping */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Mapping</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Debit Account
                        </label>
                        <select
                          value={config.debitAccount}
                          onChange={(e) => handleConfigChange('debitAccount', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option>SALES</option>
                          <option>PURCHASES</option>
                          <option>EXPENSES</option>
                          <option>ACCOUNTS_PAYABLE</option>
                          <option>CASH</option>
                          <option>BANK</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Credit Account
                        </label>
                        <select
                          value={config.creditAccount}
                          onChange={(e) => handleConfigChange('creditAccount', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option>CASH</option>
                          <option>BANK</option>
                          <option>SALES</option>
                          <option>ACCOUNTS_PAYABLE</option>
                          <option>ACCOUNTS_RECEIVABLE</option>
                          <option>EXPENSES</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Tax Account
                        </label>
                        <select
                          value={config.taxAccount}
                          onChange={(e) => handleConfigChange('taxAccount', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option>GST_PAYABLE</option>
                          <option>GST_RECEIVABLE</option>
                          <option>TDS_PAYABLE</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Required Fields */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Required Fields</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {config.requiredFields.map((field, index) => (
                        <Badge key={index} variant="outline" className="p-2 justify-center">
                          {field}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Tax Rates */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Tax Rates (%)</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          CGST
                        </label>
                        <input
                          type="number"
                          value={config.taxRates.cgst}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            taxRates: { ...prev.taxRates, cgst: parseFloat(e.target.value) || 0 }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          SGST
                        </label>
                        <input
                          type="number"
                          value={config.taxRates.sgst}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            taxRates: { ...prev.taxRates, sgst: parseFloat(e.target.value) || 0 }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          IGST
                        </label>
                        <input
                          type="number"
                          value={config.taxRates.igst}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            taxRates: { ...prev.taxRates, igst: parseFloat(e.target.value) || 0 }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          TDS
                        </label>
                        <input
                          type="number"
                          value={config.taxRates.tds}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            taxRates: { ...prev.taxRates, tds: parseFloat(e.target.value) || 0 }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center">
                  <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Select a transaction type to configure</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionTypesManagement;