'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  FileText,
  Settings,
  BarChart3,
  Users,
  Calendar,
  DollarSign,
  Activity,
  RefreshCw
} from 'lucide-react';

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  type: 'MANUAL' | 'AUTO' | 'RECURRING' | 'SYSTEM' | 'ADJUSTMENT' | 'CLOSING' | 'REVERSAL' | 'TEMPLATE' | 'BUSINESS' | 'FINANCIAL';
  description: string;
  amount: number;
  status: 'DRAFT' | 'PENDING' | 'APPROVED' | 'POSTED' | 'REJECTED' | 'REVERSED';
  department: string;
  requester: string;
  approver?: string;
  createdAt: string;
  updatedAt: string;
}

interface QuickStats {
  totalEntries: number;
  thisMonth: number;
  pendingApprovals: number;
  overdueApprovals: number;
  approvedEntries: number;
  rejectedEntries: number;
}

interface EntryTypeStats {
  manual: number;
  auto: number;
  recurring: number;
  system: number;
}

export default function JournalEntryDashboard() {
  const [quickStats, setQuickStats] = useState<QuickStats>({
    totalEntries: 1247,
    thisMonth: 156,
    pendingApprovals: 12,
    overdueApprovals: 3,
    approvedEntries: 156,
    rejectedEntries: 5
  });

  const [entryTypeStats, setEntryTypeStats] = useState<EntryTypeStats>({
    manual: 245,
    auto: 890,
    recurring: 112,
    system: 0
  });

  const [recentEntries, setRecentEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-2024-001',
      date: '15-Jan-24',
      type: 'MANUAL',
      description: 'Office Rent',
      amount: 120000,
      status: 'POSTED',
      department: 'Finance',
      requester: 'Admin',
      approver: 'Manager',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      entryNumber: 'JE-2024-002',
      date: '15-Jan-24',
      type: 'AUTO',
      description: 'Salary Payment',
      amount: 250000,
      status: 'POSTED',
      department: 'HR',
      requester: 'System',
      approver: 'System',
      createdAt: '2024-01-15T09:00:00Z',
      updatedAt: '2024-01-15T09:00:00Z'
    },
    {
      id: '3',
      entryNumber: 'JE-2024-003',
      date: '16-Jan-24',
      type: 'MANUAL',
      description: 'Equipment Purchase',
      amount: 50000,
      status: 'PENDING',
      department: 'Finance',
      requester: 'Admin',
      createdAt: '2024-01-16T14:20:00Z',
      updatedAt: '2024-01-16T14:20:00Z'
    },
    {
      id: '4',
      entryNumber: 'JE-2024-004',
      date: '16-Jan-24',
      type: 'RECURRING',
      description: 'Monthly Rent',
      amount: 120000,
      status: 'POSTED',
      department: 'Finance',
      requester: 'System',
      approver: 'System',
      createdAt: '2024-01-16T09:00:00Z',
      updatedAt: '2024-01-16T09:00:00Z'
    },
    {
      id: '5',
      entryNumber: 'JE-2024-005',
      date: '17-Jan-24',
      type: 'MANUAL',
      description: 'GST Payment',
      amount: 18000,
      status: 'DRAFT',
      department: 'Finance',
      requester: 'Admin',
      createdAt: '2024-01-17T11:15:00Z',
      updatedAt: '2024-01-17T11:15:00Z'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'POSTED': return 'bg-green-100 text-green-800';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'APPROVED': return 'bg-blue-100 text-blue-800';
      case 'DRAFT': return 'bg-gray-100 text-gray-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      case 'REVERSED': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'MANUAL': return 'bg-blue-100 text-blue-800';
      case 'AUTO': return 'bg-green-100 text-green-800';
      case 'RECURRING': return 'bg-purple-100 text-purple-800';
      case 'SYSTEM': return 'bg-orange-100 text-orange-800';
      case 'ADJUSTMENT': return 'bg-yellow-100 text-yellow-800';
      case 'CLOSING': return 'bg-red-100 text-red-800';
      case 'REVERSAL': return 'bg-pink-100 text-pink-800';
      case 'TEMPLATE': return 'bg-indigo-100 text-indigo-800';
      case 'BUSINESS': return 'bg-cyan-100 text-cyan-800';
      case 'FINANCIAL': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredEntries = recentEntries.filter(entry => {
    const matchesSearch = entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || entry.type === filterType;
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <FileText className="h-8 w-8 text-blue-600" />
                Journal Entry Management
              </h1>
              <p className="text-gray-600 mt-2">Manage all journal entries, approvals, and financial transactions</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="px-3 py-1">
                <Users className="h-4 w-4 mr-1" />
                User: Admin
              </Badge>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quick Stats</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quickStats.totalEntries.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Total Entries
              </p>
              <div className="text-sm text-green-600 mt-1">
                This Month: {quickStats.thisMonth}
              </div>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Entry Types</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Manual: {entryTypeStats.manual}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Auto: {entryTypeStats.auto}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Recurring: {entryTypeStats.recurring}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>System: {entryTypeStats.system}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                View Breakdown
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{quickStats.pendingApprovals}</div>
              <p className="text-xs text-muted-foreground">
                entries waiting
              </p>
              <div className="text-sm text-red-600 mt-1">
                Overdue: {quickStats.overdueApprovals}
              </div>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                Review All
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Settings</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm">Approval Rules</div>
                <div className="text-sm">Recurring Rules</div>
                <div className="text-sm">Entry Templates</div>
              </div>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                Configure
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Search */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Quick Actions & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3 mb-4">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                New Manual Entry
              </Button>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Auto Entry
              </Button>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Recurring Entry
              </Button>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Import Entries
              </Button>
            </div>

            <div className="flex flex-wrap gap-3 mb-4">
              <div className="relative flex-1 min-w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search entries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Filter by Type</option>
                <option value="MANUAL">Manual</option>
                <option value="AUTO">Auto</option>
                <option value="RECURRING">Recurring</option>
                <option value="SYSTEM">System</option>
                <option value="ADJUSTMENT">Adjustment</option>
                <option value="CLOSING">Closing</option>
                <option value="REVERSAL">Reversal</option>
                <option value="TEMPLATE">Template</option>
                <option value="BUSINESS">Business</option>
                <option value="FINANCIAL">Financial</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Filter by Status</option>
                <option value="DRAFT">Draft</option>
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="POSTED">Posted</option>
                <option value="REJECTED">Rejected</option>
                <option value="REVERSED">Reversed</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Date Range</option>
                <option>This Week</option>
                <option>This Month</option>
                <option>Last Month</option>
                <option>Custom Range</option>
              </select>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Recent Activity:</h4>
              <div className="space-y-1 text-sm text-blue-800">
                <div>• Entry #JE-2024-001 created by Admin (2 hours ago)</div>
                <div>• Entry #JE-2024-002 approved by Manager (4 hours ago)</div>
                <div>• Recurring entry #RE-2024-001 executed (1 day ago)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Journal Entries List
              </CardTitle>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                New Entry
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium">Entry #</th>
                    <th className="text-left py-3 px-4 font-medium">Date</th>
                    <th className="text-left py-3 px-4 font-medium">Type</th>
                    <th className="text-left py-3 px-4 font-medium">Description</th>
                    <th className="text-left py-3 px-4 font-medium">Amount</th>
                    <th className="text-left py-3 px-4 font-medium">Status</th>
                    <th className="text-left py-3 px-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEntries.map((entry) => (
                    <tr key={entry.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{entry.entryNumber}</td>
                      <td className="py-3 px-4">{entry.date}</td>
                      <td className="py-3 px-4">
                        <Badge className={getTypeColor(entry.type)}>
                          {entry.type}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">{entry.description}</td>
                      <td className="py-3 px-4 font-medium">{formatCurrency(entry.amount)}</td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(entry.status)}>
                          {entry.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                          {entry.status === 'PENDING' && (
                            <Button variant="outline" size="sm" className="text-green-600">
                              Approve
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-600">
                Showing 1-20 of {filteredEntries.length} entries
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}