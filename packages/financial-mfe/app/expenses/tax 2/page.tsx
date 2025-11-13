'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import BackButton from '@/components/ui/back-button';
import { 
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

export default function TaxCalculationModule() {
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
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'pending':
        return <XCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/expenses" label="Back to Expenses" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <Calculator className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-purple-600 dark:text-purple-400" />
                  Tax Calculation
                </h1>
              </div>
            </div>
            <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Calculate GST and tax for expenses
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalExpenses}</p>
                </div>
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Tax Paid</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.totalTaxPaid}</p>
                </div>
                <Percent className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Tax Rate</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.taxRate}%</p>
                </div>
                <Calculator className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Input Tax Credit</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{stats.inputTaxCredit}</p>
                </div>
                <Receipt className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Tax Calculator */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">GST Calculator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Base Amount (₹)</Label>
                    <Input
                      type="number"
                      value={baseAmount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      className="mt-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="flex items-end">
                    <div className="flex items-center space-x-2 w-full">
                      <Checkbox
                        id="interstate"
                        checked={isInterState}
                        onCheckedChange={(checked) => handleInterStateChange(checked as boolean)}
                      />
                      <Label htmlFor="interstate" className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                        Inter-State Transaction
                      </Label>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Base Amount</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                      ₹{calculation.baseAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  {calculation.isInterState ? (
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">IGST (18%)</span>
                      <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                        ₹{calculation.igst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">CGST (9%)</span>
                        <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                          ₹{calculation.cgst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">SGST (9%)</span>
                        <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                          ₹{calculation.sgst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="border-t border-gray-300 dark:border-gray-600 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">Total Amount</span>
                      <span className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">
                        ₹{calculation.finalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tax Exempt Categories */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Tax Exempt Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {taxExemptCategories.map((cat, idx) => (
                    <div
                      key={idx}
                      className={`p-3 sm:p-4 rounded-lg border ${
                        cat.isExempt
                          ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                          : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`mt-1 ${cat.isExempt ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'}`}>
                          {cat.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-1">
                            {cat.category}
                          </h3>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{cat.description}</p>
                        </div>
                        {cat.isExempt && (
                          <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tax Reports Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg sticky top-4">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Tax Reports</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {taxReports.map((report) => (
                  <div
                    key={report.id}
                    className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white mb-1">
                          {report.type}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{report.period}</p>
                      </div>
                      <Badge className={getStatusColor(report.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(report.status)}
                          <span className="text-xs capitalize">{report.status}</span>
                        </span>
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">{report.generatedAt}</span>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Eye className="h-3 w-3 text-gray-600 dark:text-gray-400" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Download className="h-3 w-3 text-gray-600 dark:text-gray-400" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}