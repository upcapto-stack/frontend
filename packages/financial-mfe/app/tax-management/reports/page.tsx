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
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button className="gap-2">
                <Download className="h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Tax Summary Cards */}
        {taxSummary && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Total Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  ₹{taxSummary.totalSales.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Total Tax</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  ₹{taxSummary.totalTax.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Returns Filed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {taxSummary.returnsFiled}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Pending Returns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  {taxSummary.pendingReturns}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tax Breakdown */}
        {taxSummary && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">CGST</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-semibold text-gray-900">
                  ₹{taxSummary.cgst.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">SGST</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-semibold text-gray-900">
                  ₹{taxSummary.sgst.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">IGST</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-semibold text-gray-900">
                  ₹{taxSummary.igst.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">CESS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-semibold text-gray-900">
                  ₹{taxSummary.cess.toLocaleString('en-IN')}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Filter reports by period and state</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="period">Period</Label>
                <select
                  id="period"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="current-month">Current Month</option>
                  <option value="last-month">Last Month</option>
                  <option value="current-quarter">Current Quarter</option>
                  <option value="last-quarter">Last Quarter</option>
                  <option value="current-year">Current Year</option>
                  <option value="last-year">Last Year</option>
                </select>
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <select
                  id="state"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All States</option>
                  <option value="maharashtra">Maharashtra</option>
                  <option value="karnataka">Karnataka</option>
                  <option value="tamil-nadu">Tamil Nadu</option>
                  <option value="gujarat">Gujarat</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Reports</CardTitle>
            <CardDescription>View and download your tax reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => {
                const Icon = getReportTypeIcon(report.type);
                return (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{report.title}</h3>
                        <p className="text-sm text-gray-600">
                          Period: {report.period} | Generated: {new Date(report.generatedAt).toLocaleDateString()}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-gray-600">
                            Amount: ₹{report.totalAmount.toLocaleString('en-IN')}
                          </span>
                          <span className="text-sm text-gray-600">
                            Tax: ₹{report.taxCollected.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getStatusColor(report.status)}>
                        {getStatusIcon(report.status)} {report.status}
                      </Badge>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxReportsPage;