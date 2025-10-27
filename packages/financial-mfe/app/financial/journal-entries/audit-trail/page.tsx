'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Download,
  X,
  Search,
  Filter,
  Eye,
  RefreshCw,
  Clock,
  User,
  Activity,
  FileText,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Edit,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Calendar,
  Users,
  Building,
  DollarSign,
  Settings,
  Mail
} from 'lucide-react';

interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  entryNumber: string;
  details: string;
  oldValue?: string;
  newValue?: string;
  field?: string;
  ipAddress: string;
  userAgent: string;
}

interface AuditStats {
  totalChanges: number;
  activeUsers: number;
  last24Hours: number;
  thisWeek: number;
}

interface ChangeHistory {
  id: string;
  timestamp: string;
  user: string;
  field: string;
  oldValue: string;
  newValue: string;
  reason?: string;
}

export default function JournalEntryAuditTrail() {
  const [auditStats, setAuditStats] = useState<AuditStats>({
    totalChanges: 156,
    activeUsers: 8,
    last24Hours: 45,
    thisWeek: 89
  });

  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([
    {
      id: '1',
      timestamp: '2024-01-24T10:30:00Z',
      user: 'Admin',
      action: 'CREATED',
      entryNumber: 'JE-020',
      details: 'Created manual entry',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    {
      id: '2',
      timestamp: '2024-01-24T10:25:00Z',
      user: 'Admin',
      action: 'UPDATED',
      entryNumber: 'JE-019',
      details: 'Updated description',
      oldValue: 'Bank charges',
      newValue: 'Bank charges for January',
      field: 'description',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    {
      id: '3',
      timestamp: '2024-01-24T10:20:00Z',
      user: 'Manager',
      action: 'APPROVED',
      entryNumber: 'JE-018',
      details: 'Approved entry',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    },
    {
      id: '4',
      timestamp: '2024-01-24T10:15:00Z',
      user: 'Admin',
      action: 'SUBMITTED',
      entryNumber: 'JE-019',
      details: 'Submitted for approval',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    {
      id: '5',
      timestamp: '2024-01-24T10:10:00Z',
      user: 'Admin',
      action: 'CREATED',
      entryNumber: 'JE-019',
      details: 'Created manual entry',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    {
      id: '6',
      timestamp: '2024-01-24T09:00:00Z',
      user: 'System',
      action: 'AUTO-POSTED',
      entryNumber: 'JE-009',
      details: 'Auto-posted system entry',
      ipAddress: '192.168.1.1',
      userAgent: 'System'
    },
    {
      id: '7',
      timestamp: '2024-01-23T17:30:00Z',
      user: 'Manager',
      action: 'REJECTED',
      entryNumber: 'JE-017',
      details: 'Rejected entry',
      oldValue: 'PENDING',
      newValue: 'REJECTED',
      field: 'status',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    },
    {
      id: '8',
      timestamp: '2024-01-23T17:25:00Z',
      user: 'Admin',
      action: 'UPDATED',
      entryNumber: 'JE-017',
      details: 'Updated journal lines',
      oldValue: 'Added attachment',
      newValue: 'Added attachment',
      field: 'attachments',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    {
      id: '9',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      action: 'CREATED',
      entryNumber: 'JE-017',
      details: 'Created manual entry',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    {
      id: '10',
      timestamp: '2024-01-23T17:15:00Z',
      user: 'Admin',
      action: 'SUBMITTED',
      entryNumber: 'JE-016',
      details: 'Submitted for approval',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  ]);

  const [changeHistory, setChangeHistory] = useState<ChangeHistory[]>([
    {
      id: '1',
      timestamp: '2024-01-23T17:30:00Z',
      user: 'Manager',
      field: 'STATUS',
      oldValue: 'PENDING',
      newValue: 'REJECTED',
      reason: 'Insufficient documentation'
    },
    {
      id: '2',
      timestamp: '2024-01-23T17:25:00Z',
      user: 'Admin',
      field: 'ATTACHMENTS',
      oldValue: '0 files',
      newValue: '1 file',
      reason: 'Added supporting document'
    },
    {
      id: '3',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'JOURNAL_LINE',
      oldValue: '-',
      newValue: 'Added line 2',
      reason: 'Added second journal line'
    },
    {
      id: '4',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'STATUS',
      oldValue: 'DRAFT',
      newValue: 'PENDING',
      reason: 'Submitted for approval'
    },
    {
      id: '5',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'DESCRIPTION',
      oldValue: '-',
      newValue: 'Office Maintenance',
      reason: 'Initial entry creation'
    },
    {
      id: '6',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'AMOUNT',
      oldValue: '-',
      newValue: '₹60,000',
      reason: 'Initial entry creation'
    },
    {
      id: '7',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'ENTRY_TYPE',
      oldValue: '-',
      newValue: 'MANUAL',
      reason: 'Initial entry creation'
    },
    {
      id: '8',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'ENTRY_DATE',
      oldValue: '-',
      newValue: '23-Jan-2024',
      reason: 'Initial entry creation'
    },
    {
      id: '9',
      timestamp: '2024-01-23T17:20:00Z',
      user: 'Admin',
      field: 'ENTRY_NUMBER',
      oldValue: '-',
      newValue: 'JE-2024-017',
      reason: 'Initial entry creation'
    }
  ]);

  const [selectedEntry, setSelectedEntry] = useState<string>('');
  const [showChangeHistory, setShowChangeHistory] = useState(false);
  const [filterAction, setFilterAction] = useState('all');
  const [filterUser, setFilterUser] = useState('all');
  const [filterEntry, setFilterEntry] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('all');

  const getActionColor = (action: string) => {
    switch (action) {
      case 'CREATED': return 'bg-green-100 text-green-800';
      case 'UPDATED': return 'bg-blue-100 text-blue-800';
      case 'APPROVED': return 'bg-green-100 text-green-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      case 'SUBMITTED': return 'bg-yellow-100 text-yellow-800';
      case 'AUTO-POSTED': return 'bg-purple-100 text-purple-800';
      case 'DELETED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'CREATED': return <Plus className="h-4 w-4" />;
      case 'UPDATED': return <Edit className="h-4 w-4" />;
      case 'APPROVED': return <CheckCircle className="h-4 w-4" />;
      case 'REJECTED': return <XCircle className="h-4 w-4" />;
      case 'SUBMITTED': return <ArrowRight className="h-4 w-4" />;
      case 'AUTO-POSTED': return <Activity className="h-4 w-4" />;
      case 'DELETED': return <Trash2 className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredEntries = auditEntries.filter(entry => {
    const matchesSearch = entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = filterAction === 'all' || entry.action === filterAction;
    const matchesUser = filterUser === 'all' || entry.user === filterUser;
    const matchesEntry = filterEntry === 'all' || entry.entryNumber === filterEntry;
    
    return matchesSearch && matchesAction && matchesUser && matchesEntry;
  });

  const handleViewChangeHistory = (entryNumber: string) => {
    setSelectedEntry(entryNumber);
    setShowChangeHistory(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Activity className="h-8 w-8 text-blue-600" />
                  Journal Entry Audit Trail
                </h1>
                <p className="text-gray-600 mt-2">Track all changes and activities for journal entries</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Audit
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Entry Changes</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{auditStats.totalChanges}</div>
              <p className="text-xs text-muted-foreground">changes this month</p>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">User Activity</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{auditStats.activeUsers}</div>
              <p className="text-xs text-muted-foreground">users active</p>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                View Users
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Time Based</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{auditStats.last24Hours}</div>
              <p className="text-xs text-muted-foreground">last 24 hours</p>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                Custom Time
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Action History</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{auditStats.thisWeek}</div>
              <p className="text-xs text-muted-foreground">actions this week</p>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                View Actions
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Audit Trail Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex-1 min-w-64">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search audit trail..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterAction} onValueChange={setFilterAction}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Actions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="CREATED">Created</SelectItem>
                  <SelectItem value="UPDATED">Updated</SelectItem>
                  <SelectItem value="APPROVED">Approved</SelectItem>
                  <SelectItem value="REJECTED">Rejected</SelectItem>
                  <SelectItem value="SUBMITTED">Submitted</SelectItem>
                  <SelectItem value="AUTO-POSTED">Auto-Posted</SelectItem>
                  <SelectItem value="DELETED">Deleted</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterUser} onValueChange={setFilterUser}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Users" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="System">System</SelectItem>
                  <SelectItem value="HR Manager">HR Manager</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterEntry} onValueChange={setFilterEntry}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Entries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Entries</SelectItem>
                  <SelectItem value="JE-020">JE-020</SelectItem>
                  <SelectItem value="JE-019">JE-019</SelectItem>
                  <SelectItem value="JE-018">JE-018</SelectItem>
                  <SelectItem value="JE-017">JE-017</SelectItem>
                  <SelectItem value="JE-016">JE-016</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="thisWeek">This Week</SelectItem>
                  <SelectItem value="lastWeek">Last Week</SelectItem>
                  <SelectItem value="thisMonth">This Month</SelectItem>
                  <SelectItem value="lastMonth">Last Month</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                My Approvals
              </Button>
              <Button variant="outline" size="sm">
                <DollarSign className="h-4 w-4 mr-2" />
                High Amount
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                This Week
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Custom Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Audit Trail Entries */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Detailed Audit Trail - January 2024
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium">Timestamp</th>
                    <th className="text-left py-3 px-4 font-medium">User</th>
                    <th className="text-left py-3 px-4 font-medium">Action</th>
                    <th className="text-left py-3 px-4 font-medium">Entry #</th>
                    <th className="text-left py-3 px-4 font-medium">Details</th>
                    <th className="text-left py-3 px-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEntries.map((entry) => (
                    <tr key={entry.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{formatTimestamp(entry.timestamp)}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{entry.user}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getActionColor(entry.action)}>
                          <div className="flex items-center gap-1">
                            {getActionIcon(entry.action)}
                            {entry.action}
                          </div>
                        </Badge>
                      </td>
                      <td className="py-3 px-4 font-medium">{entry.entryNumber}</td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          <div>{entry.details}</div>
                          {entry.oldValue && entry.newValue && (
                            <div className="text-xs text-gray-500 mt-1">
                              <span className="text-red-600">Old: {entry.oldValue}</span>
                              <ArrowRight className="h-3 w-3 mx-1 inline" />
                              <span className="text-green-600">New: {entry.newValue}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewChangeHistory(entry.entryNumber)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-600">
                Showing 1-10 of {filteredEntries.length} entries
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <Button variant="outline" size="sm">4</Button>
                <Button variant="outline" size="sm">5</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Change History Modal */}
        {showChangeHistory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">
                  Entry Change History - {selectedEntry}
                </h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowChangeHistory(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Entry Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Entry Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Entry Number</Label>
                        <p className="text-sm text-gray-600">{selectedEntry}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Entry Date</Label>
                        <p className="text-sm text-gray-600">23-Jan-2024</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Description</Label>
                        <p className="text-sm text-gray-600">Office Maintenance</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Amount</Label>
                        <p className="text-sm text-gray-600">₹60,000</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Status</Label>
                        <p className="text-sm text-gray-600">REJECTED</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Department</Label>
                        <p className="text-sm text-gray-600">Finance</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Change History */}
                <Card>
                  <CardHeader>
                    <CardTitle>Change History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Timestamp</th>
                            <th className="text-left py-3 px-4 font-medium">User</th>
                            <th className="text-left py-3 px-4 font-medium">Field</th>
                            <th className="text-left py-3 px-4 font-medium">Old Value</th>
                            <th className="text-left py-3 px-4 font-medium">New Value</th>
                            <th className="text-left py-3 px-4 font-medium">Reason</th>
                          </tr>
                        </thead>
                        <tbody>
                          {changeHistory.map((change) => (
                            <tr key={change.id} className="border-b">
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span className="text-sm">{formatTimestamp(change.timestamp)}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <User className="h-4 w-4 text-gray-400" />
                                  <span className="font-medium">{change.user}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <Badge variant="outline">{change.field}</Badge>
                              </td>
                              <td className="py-3 px-4">
                                <span className="text-red-600 text-sm">{change.oldValue}</span>
                              </td>
                              <td className="py-3 px-4">
                                <span className="text-green-600 text-sm">{change.newValue}</span>
                              </td>
                              <td className="py-3 px-4 text-sm text-gray-600">
                                {change.reason || '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowChangeHistory(false)}>
                  Cancel
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export History
                </Button>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Print History
                </Button>
                <Button variant="outline">
                  <Mail className="h-4 w-4 mr-2" />
                  Email History
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
