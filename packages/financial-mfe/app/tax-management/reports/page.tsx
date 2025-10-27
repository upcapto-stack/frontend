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
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Tax Summary Cards */}
        {taxSummary && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{taxSummary.totalSales.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  Current month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Tax</CardTitle>
                <Calculator className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{taxSummary.totalTax.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  Tax collected
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Returns Filed</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{taxSummary.returnsFiled}</div>
                <p className="text-xs text-muted-foreground">
                  This year
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Returns</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{taxSummary.pendingReturns}</div>
                <p className="text-xs text-muted-foreground">
                  Due soon
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tax Breakdown */}
        {taxSummary && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Tax Breakdown
              </CardTitle>
              <CardDescription>
                Detailed breakdown of tax collection by type
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">₹{taxSummary.cgst.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">CGST</div>
                  <div className="text-xs text-gray-500">Central GST</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">₹{taxSummary.sgst.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">SGST</div>
                  <div className="text-xs text-gray-500">State GST</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">₹{taxSummary.igst.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">IGST</div>
                  <div className="text-xs text-gray-500">Integrated GST</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">₹{taxSummary.cess.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">CESS</div>
                  <div className="text-xs text-gray-500">Compensation Cess</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="period">Period</Label>
                <select
                  id="period"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
                >
                  <option value="current-month">Current Month</option>
                  <option value="last-month">Last Month</option>
                  <option value="current-quarter">Current Quarter</option>
                  <option value="last-quarter">Last Quarter</option>
                  <option value="current-year">Current Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
              <div className="flex-1">
                <Label htmlFor="state">State</Label>
                <select
                  id="state"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
                >
                  <option value="all">All States</option>
                  <option value="maharashtra">Maharashtra</option>
                  <option value="karnataka">Karnataka</option>
                  <option value="tamil-nadu">Tamil Nadu</option>
                  <option value="delhi">Delhi</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {reports.map((report) => {
            const ReportIcon = getReportTypeIcon(report.type);
            return (
              <Card key={report.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <ReportIcon className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{report.title}</CardTitle>
                        <CardDescription>{report.period}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(report.status)}>
                        {getStatusIcon(report.status)} {report.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Amount:</span>
                      <span className="font-medium">₹{report.totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Tax Collected:</span>
                      <span className="font-medium">₹{report.taxCollected.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Generated:</span>
                      <span className="font-medium">{new Date(report.generatedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex gap-2 pt-3">
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Generate common tax reports and compliance documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="flex items-center gap-2 h-16">
                <Calculator className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">GST Summary</div>
                  <div className="text-sm text-gray-500">Monthly GST report</div>
                </div>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 h-16">
                <FileText className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">HSN Analysis</div>
                  <div className="text-sm text-gray-500">Product-wise tax analysis</div>
                </div>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 h-16">
                <MapPin className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">State-wise Report</div>
                  <div className="text-sm text-gray-500">Regional tax collection</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxReportsPage;
