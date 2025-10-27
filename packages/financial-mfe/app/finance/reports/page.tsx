'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Download,
  Eye,
  FileText,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building2,
  Users,
  CreditCard,
  Package,
  Scale,
  RefreshCw,
  Settings,
  Mail,
  Printer,
  Share2,
  CheckCircle
} from 'lucide-react';

interface ReportType {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  lastGenerated?: string;
  status: 'ready' | 'generating' | 'error';
}

interface TrialBalanceData {
  accountName: string;
  debitBalance: number;
  creditBalance: number;
  netBalance: number;
}

const FinancialReports = () => {
  const [reportTypes] = useState<ReportType[]>([
    {
      id: '1',
      name: 'Trial Balance',
      description: 'Complete trial balance report',
      icon: <Scale className="h-5 w-5" />,
      color: 'bg-blue-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '2',
      name: 'Balance Sheet',
      description: 'Assets, liabilities, and equity',
      icon: <Building2 className="h-5 w-5" />,
      color: 'bg-green-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '3',
      name: 'Profit & Loss',
      description: 'Income and expense statement',
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-purple-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '4',
      name: 'Cash Flow',
      description: 'Cash flow statement',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'bg-yellow-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '5',
      name: 'Ledger Report',
      description: 'Account-wise ledger report',
      icon: <FileText className="h-5 w-5" />,
      color: 'bg-indigo-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '6',
      name: 'Tax Report',
      description: 'Tax compliance report',
      icon: <Building2 className="h-5 w-5" />,
      color: 'bg-red-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '7',
      name: 'Aging Report',
      description: 'Accounts receivable aging',
      icon: <Users className="h-5 w-5" />,
      color: 'bg-orange-500',
      lastGenerated: '2024-01-15',
      status: 'ready'
    },
    {
      id: '8',
      name: 'Custom Report',
      description: 'Create custom reports',
      icon: <BarChart3 className="h-5 w-5" />,
      color: 'bg-gray-500',
      status: 'ready'
    }
  ]);

  const [trialBalanceData] = useState<TrialBalanceData[]>([
    { accountName: 'CASH', debitBalance: 2500000, creditBalance: 0, netBalance: 2500000 },
    { accountName: 'BANK', debitBalance: 8200000, creditBalance: 0, netBalance: 8200000 },
    { accountName: 'ACCOUNTS_RECEIVABLE', debitBalance: 3500000, creditBalance: 0, netBalance: 3500000 },
    { accountName: 'ACCOUNTS_PAYABLE', debitBalance: 0, creditBalance: 2200000, netBalance: -2200000 },
    { accountName: 'SALES', debitBalance: 0, creditBalance: 15200000, netBalance: -15200000 },
    { accountName: 'EXPENSES', debitBalance: 3200000, creditBalance: 0, netBalance: 3200000 },
    { accountName: 'ASSETS', debitBalance: 12500000, creditBalance: 0, netBalance: 12500000 },
    { accountName: 'LIABILITIES', debitBalance: 0, creditBalance: 8200000, netBalance: -8200000 },
    { accountName: 'EQUITY', debitBalance: 0, creditBalance: 12700000, netBalance: -12700000 }
  ]);

  const [selectedReport, setSelectedReport] = useState<string>('');
  const [reportPeriod, setReportPeriod] = useState('January 2024');
  const [showTrialBalance, setShowTrialBalance] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'generating':
        return <RefreshCw className="h-4 w-4 text-yellow-600 animate-spin" />;
      case 'error':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-800';
      case 'generating':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleGenerateReport = (reportId: string) => {
    setSelectedReport(reportId);
    if (reportId === '1') {
      setShowTrialBalance(true);
    }
    console.log('Generating report:', reportId);
  };

  const handleExportReport = (format: string) => {
    console.log('Exporting report in format:', format);
  };

  const totalDebits = trialBalanceData.reduce((sum, item) => sum + item.debitBalance, 0);
  const totalCredits = trialBalanceData.reduce((sum, item) => sum + item.creditBalance, 0);
  const difference = totalDebits - totalCredits;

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
            <h1 className="text-3xl font-bold text-gray-900">📊 Financial Reports</h1>
            <p className="text-gray-600 mt-2">Comprehensive financial reporting system</p>
          </div>
        </div>
      </div>

      {/* Report Period Selector */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700">Report Period:</label>
              <select
                value={reportPeriod}
                onChange={(e) => setReportPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="January 2024">January 2024</option>
                <option value="February 2024">February 2024</option>
                <option value="March 2024">March 2024</option>
                <option value="Q1 2024">Q1 2024</option>
                <option value="Q2 2024">Q2 2024</option>
                <option value="Q3 2024">Q3 2024</option>
                <option value="Q4 2024">Q4 2024</option>
                <option value="FY 2023-24">FY 2023-24</option>
              </select>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Types */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Report Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTypes.map((report) => (
              <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${report.color} text-white`}>
                      {report.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">{report.name}</h3>
                      <p className="text-xs text-gray-500">{report.description}</p>
                    </div>
                  </div>
                  {getStatusIcon(report.status)}
                </div>
                
                <div className="space-y-2 mb-4">
                  {report.lastGenerated && (
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Last Generated:</span>
                      <span className="font-medium">{report.lastGenerated}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Status:</span>
                    <Badge className={getStatusColor(report.status)}>
                      {report.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleGenerateReport(report.id)}
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    Generate
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trial Balance Report */}
      {showTrialBalance && (
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">📊 Trial Balance Report</CardTitle>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4 mr-2" />
                Email Report
              </Button>
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Report Period: {reportPeriod}</span>
                <span>Generated On: {new Date().toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Account Name</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Debit Balance</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Credit Balance</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Net Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {trialBalanceData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{item.accountName}</td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-red-600">
                        {item.debitBalance > 0 ? `₹${item.debitBalance.toLocaleString()}` : '-'}
                      </td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-green-600">
                        {item.creditBalance > 0 ? `₹${item.creditBalance.toLocaleString()}` : '-'}
                      </td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-gray-900">
                        ₹{item.netBalance.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-300 bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-gray-900">Total</td>
                    <td className="py-3 px-4 text-right font-bold text-red-600">
                      ₹{totalDebits.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-green-600">
                      ₹{totalCredits.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">
                      ₹{difference.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <span className="text-gray-600">Total Debits:</span>
                  <p className="font-bold text-red-600">₹{totalDebits.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <span className="text-gray-600">Total Credits:</span>
                  <p className="font-bold text-green-600">₹{totalCredits.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <span className="text-gray-600">Difference:</span>
                  <p className={`font-bold ${difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{difference.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FinancialReports;
