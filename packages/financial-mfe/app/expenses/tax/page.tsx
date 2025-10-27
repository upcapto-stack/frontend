'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Calculator,
  TrendingUp,
  FileText,
  Download,
  BarChart3,
  CheckCircle,
  XCircle,
  DollarSign,
  Percent,
  Receipt,
  Building2,
  Zap,
  Users,
  Wrench,
  Car,
  Phone,
  Heart,
  BookOpen,
  Utensils,
  Target,
  Home,
  Package,
  Eye
} from 'lucide-react';

interface TaxCalculation {
  baseAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  finalAmount: number;
  isInterState: boolean;
}

interface TaxExemptCategory {
  category: string;
  isExempt: boolean;
  icon: React.ReactNode;
  description: string;
}

interface TaxStats {
  totalExpenses: string;
  totalTaxPaid: string;
  taxRate: number;
  inputTaxCredit: string;
}

interface TaxReport {
  id: string;
  type: string;
  period: string;
  amount: string;
  status: 'completed' | 'pending' | 'draft';
  generatedAt: string;
}

const TaxCalculationModule = () => {
  const [stats] = useState<TaxStats>({
    totalExpenses: '₹2.5L',
    totalTaxPaid: '₹45,000',
    taxRate: 18,
    inputTaxCredit: '₹45,000'
  });

  const [calculation, setCalculation] = useState<TaxCalculation>({
    baseAmount: 15000,
    cgst: 1350,
    sgst: 1350,
    igst: 0,
    totalTax: 2700,
    finalAmount: 17700,
    isInterState: false
  });

  const [taxExemptCategories] = useState<TaxExemptCategory[]>([
    { category: 'Salaries', isExempt: true, icon: <Users className="h-4 w-4" />, description: 'No GST applicable' },
    { category: 'Medical Expenses', isExempt: true, icon: <Heart className="h-4 w-4" />, description: 'No GST applicable' },
    { category: 'Educational Expenses', isExempt: true, icon: <BookOpen className="h-4 w-4" />, description: 'No GST applicable' },
    { category: 'Government Services', isExempt: true, icon: <Building2 className="h-4 w-4" />, description: 'No GST applicable' },
    { category: 'Office Supplies', isExempt: false, icon: <Package className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Equipment', isExempt: false, icon: <Wrench className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Travel', isExempt: false, icon: <Car className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Communication', isExempt: false, icon: <Phone className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Utilities', isExempt: false, icon: <Zap className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Marketing', isExempt: false, icon: <Target className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Maintenance', isExempt: false, icon: <Home className="h-4 w-4" />, description: '18% GST applicable' },
    { category: 'Meals', isExempt: false, icon: <Utensils className="h-4 w-4" />, description: '18% GST applicable' }
  ]);

  const [taxReports] = useState<TaxReport[]>([
    {
      id: '1',
      type: 'Monthly Tax Summary',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'completed',
      generatedAt: '2024-02-01'
    },
    {
      id: '2',
      type: 'Quarterly GST Report',
      period: 'Q4 2023',
      amount: '₹1,35,000',
      status: 'completed',
      generatedAt: '2024-01-15'
    },
    {
      id: '3',
      type: 'Annual Tax Filing',
      period: 'FY 2023-24',
      amount: '₹5,40,000',
      status: 'pending',
      generatedAt: '2024-03-31'
    }
  ]);

  const [isInterState, setIsInterState] = useState(false);
  const [baseAmount, setBaseAmount] = useState(15000);

  const calculateTax = (amount: number, interstate: boolean) => {
    const taxRate = 18;
    const totalTax = (amount * taxRate) / 100;
    
    if (interstate) {
      return {
        baseAmount: amount,
        cgst: 0,
        sgst: 0,
        igst: totalTax,
        totalTax: totalTax,
        finalAmount: amount + totalTax,
        isInterState: true
      };
    } else {
      const cgst = totalTax / 2;
      const sgst = totalTax / 2;
      return {
        baseAmount: amount,
        cgst: cgst,
        sgst: sgst,
        igst: 0,
        totalTax: totalTax,
        finalAmount: amount + totalTax,
        isInterState: false
      };
    }
  };

  const handleAmountChange = (value: string) => {
    const amount = parseFloat(value) || 0;
    setBaseAmount(amount);
    const newCalculation = calculateTax(amount, isInterState);
    setCalculation(newCalculation);
  };

  const handleInterStateChange = (checked: boolean) => {
    setIsInterState(checked);
    const newCalculation = calculateTax(baseAmount, checked);
    setCalculation(newCalculation);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <XCircle className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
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
            <h1 className="text-3xl font-bold text-gray-900">🧮 Tax Calculation & Compliance</h1>
            <p className="text-gray-600 mt-2">Calculate taxes and manage compliance</p>
          </div>
        </div>
      </div>

      {/* Tax Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalExpenses}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Tax Paid</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalTaxPaid}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Calculator className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tax Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.taxRate}%</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Percent className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Input Tax Credit</p>
                <p className="text-2xl font-bold text-gray-900">{stats.inputTaxCredit}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Receipt className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Tax Calculation */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🧮 Tax Calculation Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">₹</span>
                <input
                  type="number"
                  value={baseAmount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="interstate"
                checked={isInterState}
                onChange={(e) => handleInterStateChange(e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="interstate" className="text-sm text-gray-700">
                Inter-state transaction (IGST applicable)
              </label>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Amount:</span>
                <span className="font-medium">₹{calculation.baseAmount.toLocaleString()}</span>
              </div>
              
              {!isInterState ? (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-600">CGST (9%):</span>
                    <span className="font-medium">₹{calculation.cgst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">SGST (9%):</span>
                    <span className="font-medium">₹{calculation.sgst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">IGST (18%):</span>
                    <span className="font-medium text-gray-400">₹0 (Same state)</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between">
                  <span className="text-gray-600">IGST (18%):</span>
                  <span className="font-medium">₹{calculation.igst.toLocaleString()}</span>
                </div>
              )}
              
              <div className="border-t pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Total Tax:</span>
                <span className="font-bold">₹{calculation.totalTax.toLocaleString()}</span>
              </div>
              
              <div className="border-t pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Final Amount:</span>
                <span className="font-bold text-lg">₹{calculation.finalAmount.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tax Exempt Categories */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Tax Exempt Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {taxExemptCategories.map((category, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-600">
                      {category.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{category.category}</p>
                      <p className="text-xs text-gray-500">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {category.isExempt ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                    <Badge className={category.isExempt ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {category.isExempt ? 'Exempt' : 'Taxable'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tax Reports */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📊 Tax Reports</CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {taxReports.map((report) => (
              <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(report.status)}
                    <h3 className="text-sm font-semibold text-gray-900">{report.type}</h3>
                  </div>
                  <Badge className={getStatusColor(report.status)}>
                    {report.status}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Period:</span>
                    <span className="text-sm font-medium text-gray-900">{report.period}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Amount:</span>
                    <span className="text-sm font-medium text-gray-900">{report.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Generated:</span>
                    <span className="text-sm font-medium text-gray-900">{report.generatedAt}</span>
                  </div>
                </div>
                
                <div className="flex space-x-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">🚀 Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white">
              <TrendingUp className="h-4 w-4 mr-2" />
              Monthly Tax Summary
            </Button>
            <Button variant="outline" className="h-12">
              <BarChart3 className="h-4 w-4 mr-2" />
              Quarterly GST Report
            </Button>
            <Button variant="outline" className="h-12">
              <FileText className="h-4 w-4 mr-2" />
              Annual Tax Filing
            </Button>
            <Button variant="outline" className="h-12">
              <Receipt className="h-4 w-4 mr-2" />
              Input Tax Credit
            </Button>
            <Button variant="outline" className="h-12">
              <BarChart3 className="h-4 w-4 mr-2" />
              Tax Analytics
            </Button>
            <Button variant="outline" className="h-12">
              <FileText className="h-4 w-4 mr-2" />
              Compliance Reports
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaxCalculationModule;
