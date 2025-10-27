'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  FileText,
  Download,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  BarChart3,
  Settings
} from 'lucide-react';

interface TaxOverview {
  cgstCollected: string;
  sgstCollected: string;
  igstCollected: string;
  tdsDeducted: string;
  cgstPayable: string;
  sgstPayable: string;
  igstPayable: string;
  tdsPayable: string;
}

interface TaxCalculation {
  transactionAmount: number;
  taxType: 'CGST+SGST' | 'IGST';
  taxRate: number;
  baseAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  totalAmount: number;
}

interface TaxPayment {
  id: string;
  taxType: string;
  period: string;
  amount: string;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
}

const TaxTrackingSystem = () => {
  const [overview] = useState<TaxOverview>({
    cgstCollected: '₹450,000',
    sgstCollected: '₹450,000',
    igstCollected: '₹200,000',
    tdsDeducted: '₹150,000',
    cgstPayable: '₹420,000',
    sgstPayable: '₹420,000',
    igstPayable: '₹180,000',
    tdsPayable: '₹140,000'
  });

  const [calculation, setCalculation] = useState<TaxCalculation>({
    transactionAmount: 100000,
    taxType: 'CGST+SGST',
    taxRate: 18,
    baseAmount: 100000,
    cgst: 9000,
    sgst: 9000,
    igst: 0,
    totalTax: 18000,
    totalAmount: 118000
  });

  const [taxPayments] = useState<TaxPayment[]>([
    {
      id: '1',
      taxType: 'CGST',
      period: 'Jan 2024',
      amount: '₹45,000',
      dueDate: '2024-02-20',
      status: 'pending'
    },
    {
      id: '2',
      taxType: 'SGST',
      period: 'Jan 2024',
      amount: '₹45,000',
      dueDate: '2024-02-20',
      status: 'pending'
    },
    {
      id: '3',
      taxType: 'IGST',
      period: 'Jan 2024',
      amount: '₹20,000',
      dueDate: '2024-02-20',
      status: 'pending'
    },
    {
      id: '4',
      taxType: 'TDS',
      period: 'Q3 2024',
      amount: '₹25,000',
      dueDate: '2024-01-31',
      status: 'paid'
    }
  ]);

  const handleAmountChange = (value: string) => {
    const amount = parseFloat(value) || 0;
    const rate = calculation.taxRate;
    const tax = (amount * rate) / 100;
    
    if (calculation.taxType === 'CGST+SGST') {
      const cgst = tax / 2;
      const sgst = tax / 2;
      setCalculation(prev => ({
        ...prev,
        transactionAmount: amount,
        baseAmount: amount,
        cgst: cgst,
        sgst: sgst,
        igst: 0,
        totalTax: tax,
        totalAmount: amount + tax
      }));
    } else {
      setCalculation(prev => ({
        ...prev,
        transactionAmount: amount,
        baseAmount: amount,
        cgst: 0,
        sgst: 0,
        igst: tax,
        totalTax: tax,
        totalAmount: amount + tax
      }));
    }
  };

  const handleTaxTypeChange = (type: string) => {
    const amount = calculation.transactionAmount;
    const rate = calculation.taxRate;
    const tax = (amount * rate) / 100;
    
    if (type === 'CGST+SGST') {
      const cgst = tax / 2;
      const sgst = tax / 2;
      setCalculation(prev => ({
        ...prev,
        taxType: 'CGST+SGST',
        cgst: cgst,
        sgst: sgst,
        igst: 0,
        totalTax: tax,
        totalAmount: amount + tax
      }));
    } else {
      setCalculation(prev => ({
        ...prev,
        taxType: 'IGST',
        cgst: 0,
        sgst: 0,
        igst: tax,
        totalTax: tax,
        totalAmount: amount + tax
      }));
    }
  };

  const handleRateChange = (rate: string) => {
    const amount = calculation.transactionAmount;
    const taxRate = parseFloat(rate) || 0;
    const tax = (amount * taxRate) / 100;
    
    if (calculation.taxType === 'CGST+SGST') {
      const cgst = tax / 2;
      const sgst = tax / 2;
      setCalculation(prev => ({
        ...prev,
        taxRate: taxRate,
        cgst: cgst,
        sgst: sgst,
        igst: 0,
        totalTax: tax,
        totalAmount: amount + tax
      }));
    } else {
      setCalculation(prev => ({
        ...prev,
        taxRate: taxRate,
        cgst: 0,
        sgst: 0,
        igst: tax,
        totalTax: tax,
        totalAmount: amount + tax
      }));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'overdue':
        return <XCircle className="h-4 w-4 text-red-600" />;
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
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
            <h1 className="text-3xl font-bold text-gray-900">🏛️ Tax Tracking System</h1>
            <p className="text-gray-600 mt-2">CGST, SGST, IGST, and TDS management</p>
          </div>
        </div>
      </div>

      {/* Tax Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">CGST Collected</p>
                <p className="text-2xl font-bold text-green-600">{overview.cgstCollected}</p>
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
                <p className="text-sm font-medium text-gray-600">SGST Collected</p>
                <p className="text-2xl font-bold text-green-600">{overview.sgstCollected}</p>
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
                <p className="text-sm font-medium text-gray-600">IGST Collected</p>
                <p className="text-2xl font-bold text-blue-600">{overview.igstCollected}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <TrendingUp className="h-6 w-6 text-blue-600" />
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
                <p className="text-sm font-medium text-gray-600">TDS Deducted</p>
                <p className="text-2xl font-bold text-purple-600">{overview.tdsDeducted}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tax Payable Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">CGST Payable</p>
                <p className="text-2xl font-bold text-red-600">{overview.cgstPayable}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white mt-2">
              <DollarSign className="h-3 w-3 mr-1" />
              Pay Now
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">SGST Payable</p>
                <p className="text-2xl font-bold text-red-600">{overview.sgstPayable}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white mt-2">
              <DollarSign className="h-3 w-3 mr-1" />
              Pay Now
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">IGST Payable</p>
                <p className="text-2xl font-bold text-red-600">{overview.igstPayable}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white mt-2">
              <DollarSign className="h-3 w-3 mr-1" />
              Pay Now
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">TDS Payable</p>
                <p className="text-2xl font-bold text-red-600">{overview.tdsPayable}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white mt-2">
              <DollarSign className="h-3 w-3 mr-1" />
              Pay Now
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Tax Calculation */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🧮 Tax Calculation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Amount</label>
              <input
                type="number"
                value={calculation.transactionAmount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter transaction amount"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Type</label>
              <select
                value={calculation.taxType}
                onChange={(e) => handleTaxTypeChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="CGST+SGST">CGST+SGST (Same State)</option>
                <option value="IGST">IGST (Inter State)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tax Rate (%)</label>
              <input
                type="number"
                value={calculation.taxRate}
                onChange={(e) => handleRateChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter tax rate"
              />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Calculated Tax Breakdown:</h4>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Amount:</span>
                  <span className="font-medium">₹{calculation.baseAmount.toLocaleString()}</span>
                </div>
                {calculation.taxType === 'CGST+SGST' ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CGST ({calculation.taxRate/2}%):</span>
                      <span className="font-medium">₹{calculation.cgst.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SGST ({calculation.taxRate/2}%):</span>
                      <span className="font-medium">₹{calculation.sgst.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">IGST (0%):</span>
                      <span className="font-medium text-gray-400">₹0 (Same state)</span>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between">
                    <span className="text-gray-600">IGST ({calculation.taxRate}%):</span>
                    <span className="font-medium">₹{calculation.igst.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold text-gray-900">Total Tax:</span>
                  <span className="font-bold">₹{calculation.totalTax.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold text-gray-900">Total Amount:</span>
                  <span className="font-bold text-lg">₹{calculation.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              <Calculator className="h-4 w-4 mr-2" />
              Calculate Tax
            </Button>
          </CardContent>
        </Card>

        {/* Tax Payments Table */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Tax Payments Table</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {taxPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(payment.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {payment.taxType} - {payment.period}
                      </p>
                      <p className="text-xs text-gray-500">Due: {payment.dueDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">{payment.amount}</span>
                    <Badge className={getStatusColor(payment.status)}>
                      {payment.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                      {payment.status === 'pending' && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          <DollarSign className="h-3 w-3" />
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
    </div>
  );
};

export default TaxTrackingSystem;
