'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Download,
  Calendar,
  Filter,
  FileText,
  PieChart,
  DollarSign,
  MapPin,
  Calculator,
  RefreshCw
} from 'lucide-react';

interface TaxReport {
  id: string;
  title: string;
  type: 'gst' | 'hsn' | 'state' | 'compliance';
  period: string;
  totalAmount: number;
  taxCollected: number;
  status: 'completed' | 'pending' | 'error';
  generatedAt: string;
}

interface TaxSummary {
  totalSales: number;
  totalTax: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  returnsFiled: number;
  pendingReturns: number;
}

const TaxReportsPage = () => {
  const [reports, setReports] = useState<TaxReport[]>([]);
  const [taxSummary, setTaxSummary] = useState<TaxSummary | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState('current-month');
  const [selectedState, setSelectedState] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  useEffect(() => {
    const mockReports: TaxReport[] = [
      {
        id: '1',
        title: 'GST Summary Report',
        type: 'gst',
        period: 'January 2024',
        totalAmount: 2500000,
        taxCollected: 450000,
        status: 'completed',
        generatedAt: '2024-01-31'
      },
      {
        id: '2',
        title: 'HSN Code Analysis',
        type: 'hsn',
        period: 'Q1 2024',
        totalAmount: 1800000,
        taxCollected: 324000,
        status: 'completed',
        generatedAt: '2024-03-31'
      },
      {
        id: '3',
        title: 'State-wise Tax Collection',
        type: 'state',
        period: 'January 2024',
        totalAmount: 3200000,
        taxCollected: 576000,
        status: 'completed',
        generatedAt: '2024-01-31'
      },
      {
        id: '4',
        title: 'Compliance Report',
        type: 'compliance',
        period: 'January 2024',
        totalAmount: 0,
        taxCollected: 0,
        status: 'pending',
        generatedAt: '2024-02-01'
      }
    ];

    const mockSummary: TaxSummary = {
      totalSales: 2500000,
      totalTax: 450000,
      cgst: 225000,
      sgst: 225000,
      igst: 0,
      cess: 0,
      returnsFiled: 12,
      pendingReturns: 0
    };

    setReports(mockReports);
    setTaxSummary(mockSummary);
    setIsLoading(false);
  }, []);

  const getReportTypeIcon = (type: string) => {
    switch (type) {
      case 'gst': return Calculator;
      case 'hsn': return FileText;
      case 'state': return MapPin;
      case 'compliance': return BarChart3;
      default: return BarChart3;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'pending': return '⏳';
      case 'error': return '✗';
      default: return '?';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Tax Reports</h1>
              <p className="text-gray-600 mt-2">Generate and manage tax reports, compliance status, and analytics</p>
            </div>
            <div className="flex gap-3">
  )
}