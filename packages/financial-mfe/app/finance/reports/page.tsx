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
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Financial Reports</h1>
            <p className="text-gray-600 mt-1">Generate and view financial reports</p>
          </div>
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {reportTypes.map((report) => (
          <Card 
            key={report.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => handleGenerateReport(report.id)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${report.color} text-white`}>
                  {report.icon}
                </div>
                {getStatusIcon(report.status)}
              </div>
              <CardTitle className="mt-4">{report.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              {report.lastGenerated && (
                <p className="text-xs text-gray-500">Last generated: {report.lastGenerated}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Trial Balance Report */}
      {showTrialBalance && selectedReport === '1' && (
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Trial Balance Report</CardTitle>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleExportReport('pdf')}>
                  <Download className="h-4 w-4 mr-2" />
                  PDF
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleExportReport('excel')}>
                  <Download className="h-4 w-4 mr-2" />
                  Excel
                </Button>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Period: {reportPeriod}</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4">Account Name</th>
                    <th className="text-right p-4">Debit Balance</th>
                    <th className="text-right p-4">Credit Balance</th>
                    <th className="text-right p-4">Net Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {trialBalanceData.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="p-4 font-medium">{item.accountName}</td>
                      <td className="p-4 text-right">
                        {item.debitBalance > 0 ? `₹${item.debitBalance.toLocaleString()}` : '-'}
                      </td>
                      <td className="p-4 text-right">
                        {item.creditBalance > 0 ? `₹${item.creditBalance.toLocaleString()}` : '-'}
                      </td>
                      <td className="p-4 text-right font-semibold">
                        {item.netBalance >= 0 
                          ? `₹${item.netBalance.toLocaleString()}` 
                          : `-₹${Math.abs(item.netBalance).toLocaleString()}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 font-bold">
                    <td className="p-4">Total</td>
                    <td className="p-4 text-right">₹{totalDebits.toLocaleString()}</td>
                    <td className="p-4 text-right">₹{totalCredits.toLocaleString()}</td>
                    <td className="p-4 text-right">
                      {difference !== 0 && (
                        <Badge variant={difference > 0 ? 'destructive' : 'default'}>
                          Difference: ₹{Math.abs(difference).toLocaleString()}
                        </Badge>
                      )}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FinancialReports;