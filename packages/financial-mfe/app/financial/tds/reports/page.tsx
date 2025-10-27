'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Download, 
  Filter,
  Calendar,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  FileText,
  Users,
  Calculator,
  Receipt,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building,
  CreditCard,
  Settings,
  RefreshCw,
  Eye,
  Edit,
  MoreHorizontal
} from 'lucide-react';

interface ReportData {
  id: string;
  title: string;
  type: 'summary' | 'detailed' | 'compliance' | 'analytics';
  period: string;
  generatedDate: string;
  status: 'ready' | 'generating' | 'failed';
  fileSize: string;
  downloadCount: number;
  description: string;
}

interface AnalyticsData {
  totalTDS: number;
  monthlyGrowth: number;
  complianceRate: number;
  averageProcessingTime: number;
  totalVendors: number;
  activeVendors: number;
  totalEntries: number;
  pendingEntries: number;
}

interface SectionAnalytics {
  section: string;
  entries: number;
  amount: number;
  growth: number;
  compliance: number;
}

const TDSReports = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalTDS: 2456800,
    monthlyGrowth: 12.5,
    complianceRate: 95.8,
    averageProcessingTime: 2.3,
    totalVendors: 1250,
    activeVendors: 1180,
    totalEntries: 4500,
    pendingEntries: 125
  });

  const [reports, setReports] = useState<ReportData[]>([
    {
      id: '1',
      title: 'Monthly TDS Summary Report',
      type: 'summary',
      period: 'January 2024',
      generatedDate: '2024-01-31',
      status: 'ready',
      fileSize: '2.3 MB',
      downloadCount: 15,
      description: 'Comprehensive monthly TDS summary with all sections'
    },
    {
      id: '2',
      title: 'Vendor PAN Verification Report',
      type: 'detailed',
      period: 'Q3 2024-25',
      generatedDate: '2024-01-30',
      status: 'ready',
      fileSize: '1.8 MB',
      downloadCount: 8,
      description: 'Detailed vendor PAN verification status and compliance'
    },
    {
      id: '3',
      title: 'TDS Compliance Report',
      type: 'compliance',
      period: 'Q3 2024-25',
      generatedDate: '2024-01-29',
      status: 'ready',
      fileSize: '3.2 MB',
      downloadCount: 12,
      description: 'Complete compliance status and penalty analysis'
    },
    {
      id: '4',
      title: 'Section-wise Analytics',
      type: 'analytics',
      period: 'Q3 2024-25',
      generatedDate: '2024-01-28',
      status: 'generating',
      fileSize: '0 MB',
      downloadCount: 0,
      description: 'Analytics report for all 32 TDS sections'
    },
    {
      id: '5',
      title: 'Challan Status Report',
      type: 'summary',
      period: 'January 2024',
      generatedDate: '2024-01-27',
      status: 'ready',
      fileSize: '1.5 MB',
      downloadCount: 6,
      description: 'Challan payment status and due date tracking'
    }
  ]);

  const [sectionAnalytics, setSectionAnalytics] = useState<SectionAnalytics[]>([
    { section: '194C', entries: 1250, amount: 125000, growth: 15.2, compliance: 98.5 },
    { section: '194J', entries: 850, amount: 85000, growth: 12.8, compliance: 97.2 },
    { section: '194I', entries: 650, amount: 65000, growth: 8.5, compliance: 96.8 },
    { section: '194A', entries: 450, amount: 45000, growth: 5.2, compliance: 95.5 },
    { section: '194F', entries: 320, amount: 32000, growth: 18.5, compliance: 99.1 },
    { section: '194G', entries: 280, amount: 28000, growth: 22.1, compliance: 98.8 },
    { section: '194H', entries: 180, amount: 18000, growth: 9.8, compliance: 97.5 },
    { section: '194K', entries: 150, amount: 15000, growth: 14.2, compliance: 96.9 }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800';
      case 'generating': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready': return <CheckCircle className="h-4 w-4" />;
      case 'generating': return <Clock className="h-4 w-4" />;
      case 'failed': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'summary': return 'bg-blue-100 text-blue-800';
      case 'detailed': return 'bg-purple-100 text-purple-800';
      case 'compliance': return 'bg-green-100 text-green-800';
      case 'analytics': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    const matchesPeriod = periodFilter === 'all' || report.period.includes(periodFilter);
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    
    return matchesSearch && matchesType && matchesPeriod && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📊 TDS Reports & Analytics</h1>
            <p className="text-gray-600 mt-2">Comprehensive reporting and analytics for TDS management</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total TDS</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(analytics.totalTDS)}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+{analytics.monthlyGrowth}%</span>
                </div>
              </div>
              <Calculator className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Compliance Rate</p>
                <p className="text-2xl font-bold text-green-600">{analytics.complianceRate}%</p>
                <div className="flex items-center mt-1">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">Excellent</span>
                </div>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Vendors</p>
                <p className="text-2xl font-bold text-purple-600">{analytics.totalVendors.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <Users className="h-4 w-4 text-purple-600 mr-1" />
                  <span className="text-sm text-gray-600">{analytics.activeVendors} active</span>
                </div>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Entries</p>
                <p className="text-2xl font-bold text-orange-600">{analytics.totalEntries.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <Clock className="h-4 w-4 text-orange-600 mr-1" />
                  <span className="text-sm text-gray-600">{analytics.pendingEntries} pending</span>
                </div>
              </div>
              <FileText className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section-wise Analytics */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>📈 Section-wise Analytics</CardTitle>
          <CardDescription>Performance metrics for all TDS sections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Section</th>
                  <th className="text-left py-3">Entries</th>
                  <th className="text-left py-3">Amount</th>
                  <th className="text-left py-3">Growth</th>
                  <th className="text-left py-3">Compliance</th>
                  <th className="text-left py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sectionAnalytics.map((section) => (
                  <tr key={section.section} className="border-b hover:bg-gray-50">
                    <td className="py-3">
                      <Badge variant="outline">{section.section}</Badge>
                    </td>
                    <td className="py-3">
                      <div className="font-medium">{section.entries.toLocaleString()}</div>
                    </td>
                    <td className="py-3">
                      <div className="font-medium">{formatCurrency(section.amount)}</div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center">
                        {section.growth > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                        )}
                        <span className={`text-sm ${section.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {section.growth > 0 ? '+' : ''}{section.growth}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${section.compliance}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{section.compliance}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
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

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>🔍 Report Search & Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <Input 
                  placeholder="Search reports by title or description..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Advanced
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium">Type:</label>
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All Types</option>
                  <option value="summary">Summary</option>
                  <option value="detailed">Detailed</option>
                  <option value="compliance">Compliance</option>
                  <option value="analytics">Analytics</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Period:</label>
                <select 
                  value={periodFilter}
                  onChange={(e) => setPeriodFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All Periods</option>
                  <option value="2024">2024</option>
                  <option value="Q3">Q3</option>
                  <option value="January">January</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Status:</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All Status</option>
                  <option value="ready">Ready</option>
                  <option value="generating">Generating</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Sort By:</label>
                <select className="w-full mt-1 p-2 border rounded-md">
                  <option value="date">Date</option>
                  <option value="title">Title</option>
                  <option value="size">File Size</option>
                  <option value="downloads">Downloads</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">Apply Filters</Button>
              <Button variant="outline" size="sm">Clear All</Button>
              <Button variant="outline" size="sm">Export Filtered</Button>
              <Button variant="outline" size="sm">Bulk Actions</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Generated Reports</CardTitle>
          <CardDescription>All generated reports with download and management options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{report.title}</h3>
                        <Badge className={getTypeColor(report.type)}>
                          {report.type}
                        </Badge>
                        <Badge className={getStatusColor(report.status)}>
                          {getStatusIcon(report.status)}
                          <span className="ml-1 capitalize">{report.status}</span>
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Period: {report.period}</span>
                        <span>Generated: {report.generatedDate}</span>
                        <span>Size: {report.fileSize}</span>
                        <span>Downloads: {report.downloadCount}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" disabled={report.status !== 'ready'}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TDSReports;
