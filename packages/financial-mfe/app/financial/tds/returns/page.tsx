'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  FileText, 
  Upload, 
  Download, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Calculator,
  Receipt,
  BarChart3,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  CreditCard,
  Calendar,
  Building,
  Shield,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileCheck,
  FileX,
  FileClock
} from 'lucide-react';

interface TDSReturn {
  id: string;
  returnId: string;
  financialYear: string;
  quarter: string;
  form: string;
  dueDate: string;
  status: 'filed' | 'pending' | 'draft' | 'overdue';
  filedDate?: string;
  totalTDSAmount: number;
  totalEntries: number;
  totalVendors: number;
  sections: string[];
  createdAt: string;
  createdBy: string;
  acknowledgmentNumber?: string;
  lastModified?: string;
}

interface ReturnStats {
  totalReturns: number;
  filedReturns: number;
  pendingReturns: number;
  overdueReturns: number;
  totalTDSAmount: number;
  totalEntries: number;
  totalVendors: number;
  complianceRate: number;
}

interface SectionSummary {
  section: string;
  entries: number;
  grossAmount: number;
  tdsAmount: number;
  netAmount: number;
}

const TDSReturnFiling = () => {
  const [stats, setStats] = useState<ReturnStats>({
    totalReturns: 12,
    filedReturns: 8,
    pendingReturns: 3,
    overdueReturns: 1,
    totalTDSAmount: 1250000,
    totalEntries: 450,
    totalVendors: 125,
    complianceRate: 95
  });

  const [returns, setReturns] = useState<TDSReturn[]>([
    {
      id: '1',
      returnId: 'RET-2024-001',
      financialYear: '2024-25',
      quarter: 'Q3',
      form: '24Q',
      dueDate: '2024-02-07',
      status: 'filed',
      filedDate: '2024-01-15',
      totalTDSAmount: 125000,
      totalEntries: 58,
      totalVendors: 45,
      sections: ['194C', '194J', '194I', '194A'],
      createdAt: '2024-01-15',
      createdBy: 'Admin',
      acknowledgmentNumber: 'ACK-2024-001',
      lastModified: '2024-01-15'
    },
    {
      id: '2',
      returnId: 'RET-2024-002',
      financialYear: '2024-25',
      quarter: 'Q3',
      form: '24Q',
      dueDate: '2024-02-12',
      status: 'pending',
      totalTDSAmount: 85000,
      totalEntries: 35,
      totalVendors: 28,
      sections: ['194C', '194A'],
      createdAt: '2024-01-20',
      createdBy: 'Admin'
    },
    {
      id: '3',
      returnId: 'RET-2024-003',
      financialYear: '2024-25',
      quarter: 'Q3',
      form: '24Q',
      dueDate: '2024-02-17',
      status: 'overdue',
      totalTDSAmount: 95000,
      totalEntries: 42,
      totalVendors: 32,
      sections: ['194J', '194I', '194A'],
      createdAt: '2024-01-25',
      createdBy: 'Admin'
    },
    {
      id: '4',
      returnId: 'RET-2024-004',
      financialYear: '2024-25',
      quarter: 'Q3',
      form: '24Q',
      dueDate: '2024-02-22',
      status: 'filed',
      filedDate: '2024-01-30',
      totalTDSAmount: 115000,
      totalEntries: 48,
      totalVendors: 38,
      sections: ['194C', '194J', '194I', '194A'],
      createdAt: '2024-01-30',
      createdBy: 'Admin',
      acknowledgmentNumber: 'ACK-2024-002',
      lastModified: '2024-01-30'
    },
    {
      id: '5',
      returnId: 'RET-2024-005',
      financialYear: '2024-25',
      quarter: 'Q3',
      form: '24Q',
      dueDate: '2024-02-24',
      status: 'draft',
      totalTDSAmount: 75000,
      totalEntries: 25,
      totalVendors: 20,
      sections: ['194C', '194J'],
      createdAt: '2024-02-01',
      createdBy: 'Admin'
    }
  ]);

  const [sectionSummary, setSectionSummary] = useState<SectionSummary[]>([
    { section: '194C', entries: 25, grossAmount: 125000, tdsAmount: 1250, netAmount: 123750 },
    { section: '194J', entries: 15, grossAmount: 75000, tdsAmount: 7500, netAmount: 67500 },
    { section: '194I', entries: 10, grossAmount: 50000, tdsAmount: 5000, netAmount: 45000 },
    { section: '194A', entries: 8, grossAmount: 25000, tdsAmount: 2500, netAmount: 22500 }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formFilter, setFormFilter] = useState('all');
  const [quarterFilter, setQuarterFilter] = useState('all');
  const [dateRangeFilter, setDateRangeFilter] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'filed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'filed': return <CheckCircle2 className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'draft': return <FileClock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const filteredReturns = returns.filter(returnItem => {
    const matchesSearch = returnItem.returnId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.sections.some(section => section.includes(searchTerm));
    const matchesStatus = statusFilter === 'all' || returnItem.status === statusFilter;
    const matchesForm = formFilter === 'all' || returnItem.form === formFilter;
    const matchesQuarter = quarterFilter === 'all' || returnItem.quarter === quarterFilter;
    const matchesDateRange = dateRangeFilter === 'all' || 
      (dateRangeFilter === 'thisMonth' && new Date(returnItem.createdAt).getMonth() === new Date().getMonth()) ||
      (dateRangeFilter === 'lastMonth' && new Date(returnItem.createdAt).getMonth() === new Date().getMonth() - 1);
    
    return matchesSearch && matchesStatus && matchesForm && matchesQuarter && matchesDateRange;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📤 TDS Return Filing Interface</h1>
            <p className="text-gray-600 mt-2">Comprehensive TDS return filing and compliance management</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Bulk Upload
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Return
            </Button>
          </div>
        </div>
      </div>

      {/* Return Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Returns</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReturns}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Filed Returns</p>
                <p className="text-2xl font-bold text-green-600">{stats.filedReturns}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Returns</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReturns}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue Returns</p>
                <p className="text-2xl font-bold text-red-600">{stats.overdueReturns}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Overview */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            ✅ TDS Compliance Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">📊 Current Quarter Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Q1 2024: 100% Compliant</span>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Q4 2023: 100% Compliant</span>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Q3 2023: 100% Compliant</span>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
              </div>
              <div className="mt-4">
                <Button variant="outline" size="sm">View Compliance Report</Button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">🚨 Compliance Alerts</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">3 Challans Due in 5 Days</span>
                </div>
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">1 Vendor PAN Verification Pending</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm">All Returns Filed on Time</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm">No Penalties This Quarter</span>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="outline" size="sm">View All Alerts</Button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">📈 Compliance Trends</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">2023 Q1: 80%</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">2023 Q2: 100%</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">2023 Q3: 100%</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">2023 Q4: 100%</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">2024 Q1: 100%</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm">View Detailed Trends</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section-wise Summary */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>📊 TDS Return Summary</CardTitle>
          <CardDescription>Section-wise breakdown of TDS entries and amounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Section</th>
                  <th className="text-left py-3">Entries</th>
                  <th className="text-left py-3">Gross Amount</th>
                  <th className="text-left py-3">TDS Amount</th>
                  <th className="text-left py-3">Net Amount</th>
                </tr>
              </thead>
              <tbody>
                {sectionSummary.map((section) => (
                  <tr key={section.section} className="border-b">
                    <td className="py-3">
                      <Badge variant="outline">{section.section}</Badge>
                    </td>
                    <td className="py-3">{section.entries}</td>
                    <td className="py-3">{formatCurrency(section.grossAmount)}</td>
                    <td className="py-3">{formatCurrency(section.tdsAmount)}</td>
                    <td className="py-3">{formatCurrency(section.netAmount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Total: {sectionSummary.reduce((sum, s) => sum + s.entries, 0)} entries, 
              {formatCurrency(sectionSummary.reduce((sum, s) => sum + s.grossAmount, 0))} gross amount
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">View All Entries</Button>
              <Button variant="outline" size="sm">Add Entry</Button>
              <Button variant="outline" size="sm">Remove Entry</Button>
              <Button variant="outline" size="sm">Recalculate</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>🔍 Return Search & Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <Input 
                  placeholder="Enter Return ID, Form, or Section..." 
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
                <label className="text-sm font-medium">Status:</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="filed">Filed</option>
                  <option value="pending">Pending</option>
                  <option value="overdue">Overdue</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Form:</label>
                <select 
                  value={formFilter}
                  onChange={(e) => setFormFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="24Q">24Q</option>
                  <option value="26Q">26Q</option>
                  <option value="27Q">27Q</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Quarter:</label>
                <select 
                  value={quarterFilter}
                  onChange={(e) => setQuarterFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="Q1">Q1</option>
                  <option value="Q2">Q2</option>
                  <option value="Q3">Q3</option>
                  <option value="Q4">Q4</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Date Range:</label>
                <select 
                  value={dateRangeFilter}
                  onChange={(e) => setDateRangeFilter(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="all">All</option>
                  <option value="thisMonth">This Month</option>
                  <option value="lastMonth">Last Month</option>
                  <option value="thisQuarter">This Quarter</option>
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

      {/* Return List */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Return List</CardTitle>
          <CardDescription>Complete return information with filing status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Return ID</th>
                  <th className="text-left py-3">Financial Year</th>
                  <th className="text-left py-3">Form</th>
                  <th className="text-left py-3">Status</th>
                  <th className="text-left py-3">Due Date</th>
                  <th className="text-left py-3">TDS Amount</th>
                  <th className="text-left py-3">Entries</th>
                  <th className="text-left py-3">Sections</th>
                  <th className="text-left py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReturns.map((returnItem) => (
                  <tr key={returnItem.id} className="border-b hover:bg-gray-50">
                    <td className="py-3">
                      <div className="font-medium">{returnItem.returnId}</div>
                      <div className="text-sm text-gray-500">{returnItem.quarter}</div>
                    </td>
                    <td className="py-3">
                      <div className="text-sm">{returnItem.financialYear}</div>
                    </td>
                    <td className="py-3">
                      <Badge variant="outline">{returnItem.form}</Badge>
                    </td>
                    <td className="py-3">
                      <Badge className={getStatusColor(returnItem.status)}>
                        {getStatusIcon(returnItem.status)}
                        <span className="ml-1 capitalize">{returnItem.status}</span>
                      </Badge>
                    </td>
                    <td className="py-3">
                      <div className="text-sm">{returnItem.dueDate}</div>
                      {returnItem.filedDate && (
                        <div className="text-xs text-gray-500">Filed: {returnItem.filedDate}</div>
                      )}
                    </td>
                    <td className="py-3">
                      <div className="font-medium">{formatCurrency(returnItem.totalTDSAmount)}</div>
                    </td>
                    <td className="py-3">
                      <div className="text-sm">{returnItem.totalEntries} entries</div>
                      <div className="text-xs text-gray-500">{returnItem.totalVendors} vendors</div>
                    </td>
                    <td className="py-3">
                      <div className="flex flex-wrap gap-1">
                        {returnItem.sections.map((section) => (
                          <Badge key={section} variant="outline" className="text-xs">
                            {section}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <FileText className="h-4 w-4" />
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
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" size="sm">Load More</Button>
            <Button variant="outline" size="sm">Export All</Button>
            <Button variant="outline" size="sm">Bulk Edit</Button>
            <Button variant="outline" size="sm">Bulk Filing</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TDSReturnFiling;
