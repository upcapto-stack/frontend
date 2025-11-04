'use client';

export const dynamic = 'force-dynamic';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Download,
  Filter,
  Calendar,
  BarChart3,
  TrendingUp,
  FileText,
  Eye,
  RefreshCw,
  Settings,
  DollarSign,
  Building2,
  CreditCard,
  Smartphone,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

interface BillingReport {
  id: string;
  name: string;
  type: string;
  period: string;
  amount: string;
  status: 'ready' | 'generating' | 'error';
  generatedAt: string;
  description: string;
}

interface BillingStats {
  totalReports: number;
  readyReports: number;
  generatingReports: number;
  totalAmount: string;
}

interface PaymentMethodBreakdown {
  method: string;
  amount: string;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

const BillingReports = () => {
  const [stats] = useState<BillingStats>({
    totalReports: 18,
    readyReports: 15,
    generatingReports: 3,
    totalAmount: '₹15.2L'
  });

  const [reports] = useState<BillingReport[]>([
    {
      id: '1',
      name: 'Monthly Billing Summary',
      type: 'Monthly',
      period: 'January 2024',
      amount: '₹2,50,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Comprehensive monthly billing summary'
    },
    {
      id: '2',
      name: 'Quarterly Revenue Report',
      type: 'Quarterly',
      period: 'Q4 2023',
      amount: '₹7,50,000',
      status: 'ready',
      generatedAt: '2024-01-15',
      description: 'Quarterly revenue analysis and trends'
    },
    {
      id: '3',
      name: 'Annual Billing Report',
      type: 'Annual',
      period: 'FY 2023-24',
      amount: '₹30,00,000',
      status: 'generating',
      generatedAt: '2024-03-31',
      description: 'Annual billing summary and insights'
    },
    {
      id: '4',
      name: 'Customer-wise Report',
      type: 'Customer',
      period: 'January 2024',
      amount: '₹2,50,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Billing breakdown by customer'
    },
    {
      id: '5',
      name: 'Payment Method Analysis',
      type: 'Payment',
      period: 'January 2024',
      amount: '₹2,50,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Payment method distribution analysis'
    },
    {
      id: '6',
      name: 'Invoice Status Report',
      type: 'Invoice',
      period: 'January 2024',
      amount: '₹2,50,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Invoice status and aging analysis'
    },
    {
      id: '7',
      name: 'Tax Report',
      type: 'Tax',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Tax calculations and compliance'
    },
    {
      id: '8',
      name: 'Revenue Trend Analysis',
      type: 'Trend',
      period: 'Last 12 Months',
      amount: '₹15,00,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Revenue trends over time'
    },
    {
      id: '9',
      name: 'Outstanding Payments',
      type: 'Outstanding',
      period: 'January 2024',
      amount: '₹1,25,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Outstanding payments and aging'
    },
    {
      id: '10',
      name: 'Collection Efficiency',
      type: 'Collection',
      period: 'January 2024',
      amount: '₹2,50,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Payment collection efficiency metrics'
    }
  ]);

  const [paymentMethodBreakdown] = useState<PaymentMethodBreakdown[]>([
    {
      method: 'Bank Transfer',
      amount: '₹7,60,000',
      percentage: 50,
      icon: <Building2 className="h-4 w-4" />,
      color: 'bg-blue-500'
    },
    {
      method: 'Credit Card',
      amount: '₹4,56,000',
      percentage: 30,
      icon: <CreditCard className="h-4 w-4" />,
      color: 'bg-green-500'
    },
    {
      method: 'UPI Payment',
      amount: '₹2,28,000',
      percentage: 15,
      icon: <Smartphone className="h-4 w-4" />,
      color: 'bg-purple-500'
    },
    {
      method: 'Cheque',
      amount: '₹76,000',
      percentage: 5,
      icon: <FileText className="h-4 w-4" />,
      color: 'bg-yellow-500'
    }
  ]);

  const [selectedPeriod, setSelectedPeriod] = useState('12months');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <FileText className="h-4 w-4 text-green-600" />;
      case 'generating':
        return <RefreshCw className="h-4 w-4 text-yellow-600 animate-spin" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesType = selectedType === 'All' || report.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || report.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Billing Reports</h1>
        </div>
      </div>

      {/* Reports Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Revenue Reports</h3>
          <p className="text-gray-600 dark:text-gray-400">View billing and revenue reports</p>
        </div>
      </div>
    </div>
  )
}

export default BillingReports;