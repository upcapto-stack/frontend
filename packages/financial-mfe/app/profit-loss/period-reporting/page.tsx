"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              "use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  
  const handleEyeclassNameh4w4mr2ViewDetails = () => {
    console.log('<Eye className="h-4 w-4 mr-2" />
                View Details clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-2" />
                View Details functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              <Buttonvariant="outline" size="sm" className="w-full" onClick={handleEyeclassNameh4w4mr2ViewDetails}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;

            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              "use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  
  const handleEyeclassNameh4w4mr2ViewDetails = () => {
    console.log('<Eye className="h-4 w-4 mr-2" />
                View Details clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-2" />
                View Details functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              <Buttonvariant="outline" size="sm" className="w-full" onClick={handleEyeclassNameh4w4mr2ViewDetails}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;

            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              "use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  
  const handleEyeclassNameh4w4mr2ViewDetails = () => {
    console.log('<Eye className="h-4 w-4 mr-2" />
                View Details clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-2" />
                View Details functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              <Buttonvariant="outline" size="sm" className="w-full" onClick={handleEyeclassNameh4w4mr2ViewDetails}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;

            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              "use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  
  const handleBarChart3classNameh4w4mr2ViewChart = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
                View Chart clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
                View Chart functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              <Buttonvariant="outline" size="sm" className="w-full" onClick={handleBarChart3classNameh4w4mr2ViewChart}>
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;

            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          "use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  
  const handleEyeclassNameh4w4mr1View = () => {
    console.log('<Eye className="h-4 w-4 mr-1" />
                            View clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-1" />
                            View functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Buttonvariant="outline" size="sm" onClick={handleEyeclassNameh4w4mr1View}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;

                          "use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Download,
  FileText,
  Calculator,
  Target
} from 'lucide-react';

interface PeriodMetrics {
  currentPeriod: number;
  previousPeriod: number;
  yearAgo: number;
  growthRate: number;
}

interface PeriodBreakdown {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
}

const PeriodReporting = () => {
  const [metrics, setMetrics] = useState<PeriodMetrics>({
    currentPeriod: 18500000,
    previousPeriod: 16200000,
    yearAgo: 14800000,
    growthRate: 25.0
  });

  const [reportType, setReportType] = useState('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [customFromDate, setCustomFromDate] = useState('2024-01-01');
  const [customToDate, setCustomToDate] = useState('2024-12-31');

  const [periodBreakdown, setPeriodBreakdown] = useState<PeriodBreakdown[]>([
    { period: 'Jan 2024', revenue: 1850000, cogs: 630000, grossProfit: 1220000, operatingProfit: 850000, netProfit: 680000 },
    { period: 'Dec 2023', revenue: 1620000, cogs: 580000, grossProfit: 1040000, operatingProfit: 720000, netProfit: 580000 },
    { period: 'Nov 2023', revenue: 1480000, cogs: 520000, grossProfit: 960000, operatingProfit: 650000, netProfit: 520000 },
    { period: 'Oct 2023', revenue: 1350000, cogs: 480000, grossProfit: 870000, operatingProfit: 590000, netProfit: 470000 }
  ]);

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

  const handleGenerateReport = () => {
    console.log('Generating report for:', { reportType, selectedPeriod, customFromDate, customToDate });
    // Implement report generation logic
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Target className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  
  const handleDownloadclassNameh4w4mr1Export = () => {
    console.log('<Download className="h-4 w-4 mr-1" />
                            Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-1" />
                            Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Period-based Reporting</h1>
          <p className="text-gray-600">Generate and compare P&L reports across different time periods</p>
        </div>

        {/* Report Period Selection */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Report Period Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {reportType !== 'custom' && (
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
              )}

              {reportType === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-date">From Date</Label>
                    <Input
                      id="from-date"
                      type="date"
                      value={customFromDate}
                      onChange={(e) => setCustomFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to-date">To Date</Label>
                    <Input
                      id="to-date"
                      type="date"
                      value={customToDate}
                      onChange={(e) => setCustomToDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                Current Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.currentPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-500" />
                Previous Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.previousPeriod)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-purple-500" />
                Year Ago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.yearAgo)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Growth Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.growthRate)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Period Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Period Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">COGS</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Profit</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {periodBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.period}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.revenue)}</td>
                      <td className="py-3 px-4 text-red-600">{formatCurrency(item.cogs)}</td>
                      <td className="py-3 px-4 text-green-600">{formatCurrency(item.grossProfit)}</td>
                      <td className="py-3 px-4 text-purple-600">{formatCurrency(item.operatingProfit)}</td>
                      <td className="py-3 px-4 text-indigo-600">{formatCurrency(item.netProfit)}</td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Buttonvariant="outline" size="sm" onClick={handleDownloadclassNameh4w4mr1Export}>
                            <Download className="h-4 w-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PeriodReporting;
