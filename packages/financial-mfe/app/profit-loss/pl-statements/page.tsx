"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText,
  Download,
  Mail,
  Printer,
  Eye,
  Calendar,
  Building,
  Calculator,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface PLStatement {
  company: string;
  period: string;
  generated: string;
  revenue: {
    grossSales: number;
    discounts: number;
    returns: number;
    netSales: number;
  };
  cogs: {
    rawMaterials: number;
    laborCosts: number;
    overhead: number;
    totalCOGS: number;
  };
  grossProfit: number;
  grossMargin: number;
  operatingExpenses: {
    administrative: number;
    sales: number;
    marketing: number;
    other: number;
    total: number;
  };
  operatingProfit: number;
  operatingMargin: number;
  otherIncome: {
    interestIncome: number;
    interestExpense: number;
    otherIncome: number;
    netOther: number;
  };
  profitBeforeTax: number;
  taxExpense: number;
  netProfit: number;
  netMargin: number;
}

const PLStatements = () => {
  const [statementType, setStatementType] = useState('standard');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [exportFormat, setExportFormat] = useState('pdf');

  const [plStatement, setPlStatement] = useState<PLStatement>({
    company: 'ABC Corporation',
    period: 'January 2024',
    generated: '2024-01-15 10:30 AM',
    revenue: {
      grossSales: 20000000,
      discounts: 1200000,
      returns: 300000,
      netSales: 18500000
    },
    cogs: {
      rawMaterials: 3800000,
      laborCosts: 1500000,
      overhead: 1000000,
      totalCOGS: 6300000
    },
    grossProfit: 12200000,
    grossMargin: 65.9,
    operatingExpenses: {
      administrative: 1800000,
      sales: 1200000,
      marketing: 500000,
      other: 200000,
      total: 3700000
    },
    operatingProfit: 8500000,
    operatingMargin: 45.9,
    otherIncome: {
      interestIncome: 100000,
      interestExpense: 500000,
      otherIncome: 50000,
      netOther: -350000
    },
    profitBeforeTax: 8150000,
    taxExpense: 1200000,
    netProfit: 6800000,
    netMargin: 36.8
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const handleGenerateStatement = () => {
    console.log('Generating P&L statement:', { statementType, selectedPeriod, exportFormat });
    // Implement statement generation logic
  };

  const handleExport = (format: string) => {
    console.log(`Exporting P&L statement as ${format}`);
    // Implement export logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 P&L Statements</h1>
          <p className="text-gray-600">Generate comprehensive Profit & Loss statements with export options</p>
        </div>

        {/* Statement Generation Form */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">P&L Statement Generation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="statement-type">Statement Type</Label>
                <Select value={statementType} onValueChange={setStatementType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select statement type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="period">Period</Label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-01">January 2024</SelectItem>
                    <SelectItem value="2024-Q4">Q4 2024</SelectItem>
                    <SelectItem value="2024-25">FY 2024-25</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">Format</Label>
                <Select value={exportFormat} onValueChange={setExportFormat}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="html">HTML</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleGenerateStatement} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Statement
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Statement Display */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Profit & Loss Statement</CardTitle>
            <div className="text-sm text-gray-600 space-y-1">
              <div className="flex items-center">
                <Building className="h-4 w-4 mr-2" />
                Company: {plStatement.company}
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Period: {plStatement.period}
              </div>
              <div className="flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                Generated: {plStatement.generated}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Revenue Section */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">REVENUE</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Gross Sales:</span>
                    <span className="font-medium">{formatCurrency(plStatement.revenue.grossSales)}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Less: Discounts:</span>
                    <span className="font-medium">{formatCurrency(plStatement.revenue.discounts)}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Less: Returns:</span>
                    <span className="font-medium">{formatCurrency(plStatement.revenue.returns)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Net Sales:</span>
                    <span>{formatCurrency(plStatement.revenue.netSales)}</span>
                  </div>
                </div>
              </div>

              {/* COGS Section */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">COST OF GOODS SOLD</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Raw Materials:</span>
                    <span className="font-medium">{formatCurrency(plStatement.cogs.rawMaterials)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Labor Costs:</span>
                    <span className="font-medium">{formatCurrency(plStatement.cogs.laborCosts)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Overhead:</span>
                    <span className="font-medium">{formatCurrency(plStatement.cogs.overhead)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total COGS:</span>
                    <span>{formatCurrency(plStatement.cogs.totalCOGS)}</span>
                  </div>
                </div>
              </div>

              {/* Gross Profit */}
              <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                <div className="flex justify-between text-lg font-bold">
                  <span>GROSS PROFIT: {formatCurrency(plStatement.grossProfit)} ({formatPercentage(plStatement.grossMargin)})</span>
                </div>
              </div>

              {/* Operating Expenses */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">OPERATING EXPENSES</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Administrative:</span>
                    <span className="font-medium">{formatCurrency(plStatement.operatingExpenses.administrative)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sales:</span>
                    <span className="font-medium">{formatCurrency(plStatement.operatingExpenses.sales)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Marketing:</span>
                    <span className="font-medium">{formatCurrency(plStatement.operatingExpenses.marketing)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Other:</span>
                    <span className="font-medium">{formatCurrency(plStatement.operatingExpenses.other)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total Operating Expenses:</span>
                    <span>{formatCurrency(plStatement.operatingExpenses.total)}</span>
                  </div>
                </div>
              </div>

              {/* Operating Profit */}
              <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                <div className="flex justify-between text-lg font-bold">
                  <span>OPERATING PROFIT: {formatCurrency(plStatement.operatingProfit)} ({formatPercentage(plStatement.operatingMargin)})</span>
                </div>
              </div>

              {/* Other Income/Expenses */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">OTHER INCOME/EXPENSES</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-green-600">
                    <span>Interest Income:</span>
                    <span className="font-medium">{formatCurrency(plStatement.otherIncome.interestIncome)}</span>
                  </div>
                  <div className="flex justify-between text-red-600">
                    <span>Interest Expense:</span>
                    <span className="font-medium">{formatCurrency(plStatement.otherIncome.interestExpense)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Other Income:</span>
                    <span className="font-medium">{formatCurrency(plStatement.otherIncome.otherIncome)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Net Other:</span>
                    <span className={plStatement.otherIncome.netOther < 0 ? 'text-red-600' : 'text-green-600'}>
                      {formatCurrency(plStatement.otherIncome.netOther)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Profit Before Tax */}
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <div className="flex justify-between text-lg font-bold">
                  <span>PROFIT BEFORE TAX: {formatCurrency(plStatement.profitBeforeTax)}</span>
                </div>
              </div>

              {/* Tax Expense */}
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex justify-between text-lg font-bold">
                  <span>Tax Expense: {formatCurrency(plStatement.taxExpense)}</span>
                </div>
              </div>

              {/* Net Profit */}
              <div className="bg-green-100 p-6 rounded-lg border-l-4 border-green-600">
                <div className="flex justify-between text-2xl font-bold text-green-800">
                  <span>NET PROFIT: {formatCurrency(plStatement.netProfit)} ({formatPercentage(plStatement.netMargin)})</span>
                </div>
              </div>
            </div>

            {/* Export Actions */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => handleExport('pdf')} className="bg-red-600 hover:bg-red-700 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
                <Button onClick={() => handleExport('excel')} className="bg-green-600 hover:bg-green-700 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Export Excel
                </Button>
                <Button onClick={() => handleExport('email')} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
                <Button onClick={() => handleExport('print')} className="bg-gray-600 hover:bg-gray-700 text-white">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PLStatements;
