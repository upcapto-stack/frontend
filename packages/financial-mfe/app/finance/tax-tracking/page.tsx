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
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tax Tracking</h1>
            <p className="text-gray-600 mt-1">Track and manage tax calculations and payments</p>
          </div>
        </div>
      </div>

      {/* Tax Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CGST Collected</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{overview.cgstCollected}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SGST Collected</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{overview.sgstCollected}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">IGST Collected</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{overview.igstCollected}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TDS Deducted</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{overview.tdsDeducted}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CGST Payable</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overview.cgstPayable}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SGST Payable</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overview.sgstPayable}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">IGST Payable</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overview.igstPayable}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TDS Payable</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overview.tdsPayable}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Tax Calculator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calculator className="h-5 w-5" />
              <span>Tax Calculator</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Transaction Amount
                </label>
                <input
                  type="number"
                  value={calculation.transactionAmount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Tax Type
                </label>
                <select
                  value={calculation.taxType}
                  onChange={(e) => handleTaxTypeChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="CGST+SGST">CGST + SGST</option>
                  <option value="IGST">IGST</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Tax Rate (%)
                </label>
                <input
                  type="number"
                  value={calculation.taxRate}
                  onChange={(e) => handleRateChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="pt-4 border-t">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Base Amount:</span>
                    <span className="font-medium">₹{calculation.baseAmount.toLocaleString()}</span>
                  </div>
                  {calculation.taxType === 'CGST+SGST' ? (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">CGST ({calculation.taxRate / 2}%):</span>
                        <span className="font-medium">₹{calculation.cgst.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">SGST ({calculation.taxRate / 2}%):</span>
                        <span className="font-medium">₹{calculation.sgst.toLocaleString()}</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-between">
                      <span className="text-gray-600">IGST ({calculation.taxRate}%):</span>
                      <span className="font-medium">₹{calculation.igst.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-900 font-semibold">Total Tax:</span>
                    <span className="font-bold text-lg">₹{calculation.totalTax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-900 font-semibold">Total Amount:</span>
                    <span className="font-bold text-xl text-blue-600">₹{calculation.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tax Payments */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Tax Payments</span>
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
            <div className="space-y-4">
              {taxPayments.map((payment) => (
                <div key={payment.id} className="p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-semibold text-gray-900">{payment.taxType}</div>
                      <div className="text-sm text-gray-600">{payment.period}</div>
                    </div>
                    <Badge className={getStatusColor(payment.status)}>
                      <span className="flex items-center space-x-1">
                        {getStatusIcon(payment.status)}
                        <span className="capitalize">{payment.status}</span>
                      </span>
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <div className="text-sm text-gray-600">Amount</div>
                      <div className="text-lg font-bold text-gray-900">{payment.amount}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Due Date</div>
                      <div className="text-sm font-medium text-gray-900">{payment.dueDate}</div>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-4 w-4 mr-2" />
                      Pay
                    </Button>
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