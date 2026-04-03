'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Menu,
  Search,
  Plus,
  Filter,
  Bell,
  User,
  Home,
  FileText,
  CheckCircle,
  Clock,
  TrendingUp,
  BarChart3,
  Settings,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Download,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Building,
  Users,
  Activity,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface MobileJournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  type: string;
  description: string;
  amount: number;
  status: string;
  department: string;
  requester: string;
  priority?: string;
}

interface QuickStats {
  totalEntries: number;
  pendingApprovals: number;
  thisMonth: number;
  overdueEntries: number;
}

export default function MobileJournalEntries() {
  const [quickStats, setQuickStats] = useState<QuickStats>({
    totalEntries: 1247,
    pendingApprovals: 12,
    thisMonth: 156,
    overdueEntries: 3
  });

  const [recentEntries, setRecentEntries] = useState<MobileJournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '15-Jan-24',
      type: 'MANUAL',
      description: 'Office Rent',
      amount: 120000,
      status: 'POSTED',
      department: 'Finance',
      requester: 'Admin',
      priority: 'HIGH'
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '15-Jan-24',
      type: 'AUTO',
      description: 'Salary Payment',
      amount: 250000,
      status: 'POSTED',
      department: 'HR',
      requester: 'System'
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '16-Jan-24',
      type: 'MANUAL',
      description: 'Equipment Purchase',
      amount: 50000,
      status: 'PENDING',
      department: 'Finance',
      requester: 'Admin',
      priority: 'URGENT'
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '16-Jan-24',
      type: 'RECURRING',
      description: 'Monthly Rent',
      amount: 120000,
      status: 'POSTED',
      department: 'Finance',
      requester: 'System'
    },
    {
      id: '5',
      entryNumber: 'JE-005',
      date: '17-Jan-24',
      type: 'MANUAL',
      description: 'GST Payment',
      amount: 18000,
      status: 'DRAFT',
      department: 'Finance',
      requester: 'Admin'
    }
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'bg-red-100 text-red-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredEntries = recentEntries.filter(entry => {
    const matchesSearch = entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.requester.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus;
    const matchesType = filterType === 'all' || entry.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const renderDashboard = () => (
    <div className="space-y-4">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{quickStats.totalEntries.toLocaleString()}</div>
              <div className="text-xs text-gray-600">Total Entries</div>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-yellow-600">{quickStats.pendingApprovals}</div>
              <div className="text-xs text-gray-600">Pending</div>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-green-600">{quickStats.thisMonth}</div>
              <div className="text-xs text-gray-600">This Month</div>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-600">{quickStats.overdueEntries}</div>
              <div className="text-xs text-gray-600">Overdue</div>
            </div>
            <Bell className="h-8 w-8 text-red-600" />
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            New Manual Entry
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-1" />
              Auto Entry
            </Button>
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-1" />
              Recurring
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Entries */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Entries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentEntries.slice(0, 3).map((entry) => (
            <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{entry.entryNumber}</span>
                  <Badge className={`${getTypeColor(entry.type)} text-xs`}>
                    {entry.type}
                  </Badge>
                  {entry.priority && (
                    <Badge className={`${getPriorityColor(entry.priority)} text-xs`}>
                      {entry.priority}
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-gray-600">{entry.description}</div>
                <div className="text-xs text-gray-500">{entry.date} • {entry.requester}</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-sm">{formatCurrency(entry.amount)}</div>
                <Badge className={`${getStatusColor(entry.status)} text-xs`}>
                  {entry.status}
                </Badge>
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full">
            View All Entries
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderEntries = () => (
    <div className="space-y-4">
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search entries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {showFilters ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
            </Button>

            {showFilters && (
              <div className="space-y-3 pt-3 border-t">
                <div>
                  <label className="text-sm font-medium mb-1 block">Status</label>
                  <select 
                    value={filterStatus} 
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="DRAFT">Draft</option>
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="POSTED">Posted</option>
                    <option value="REJECTED">Rejected</option>
                    <option value="REVERSED">Reversed</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Type</label>
                  <select 
                    value={filterType} 
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Types</option>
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
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Entries List */}
      <div className="space-y-3">
        {filteredEntries.map((entry) => (
          <Card key={entry.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium">{entry.entryNumber}</span>
                  <Badge className={`${getTypeColor(entry.type)} text-xs`}>
                    {entry.type}
                  </Badge>
                  {entry.priority && (
                    <Badge className={`${getPriorityColor(entry.priority)} text-xs`}>
                      {entry.priority}
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-gray-600 mb-1">{entry.description}</div>
                <div className="text-xs text-gray-500">{entry.date} • {entry.department} • {entry.requester}</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-sm mb-1">{formatCurrency(entry.amount)}</div>
                <Badge className={`${getStatusColor(entry.status)} text-xs`}>
                  {entry.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Eye className="h-4 w-4 mr-1" />
                View
              </Button>
              {entry.status === 'PENDING' && (
                <Button variant="outline" size="sm" className="flex-1 text-green-600">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Approve
                </Button>
              )}
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <Button variant="outline" className="w-full">
        Load More Entries
      </Button>
    </div>
  );

  const renderApprovals = () => (
    <div className="space-y-4">
      {/* Approval Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-yellow-600">{quickStats.pendingApprovals}</div>
              <div className="text-xs text-gray-600">Pending</div>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-600">{quickStats.overdueEntries}</div>
              <div className="text-xs text-gray-600">Overdue</div>
            </div>
            <Bell className="h-8 w-8 text-red-600" />
          </div>
        </Card>
      </div>

      {/* Pending Approvals */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Pending Approvals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentEntries.filter(entry => entry.status === 'PENDING').map((entry) => (
            <div key={entry.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{entry.entryNumber}</span>
                  {entry.priority && (
                    <Badge className={`${getPriorityColor(entry.priority)} text-xs`}>
                      {entry.priority}
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-gray-600">{entry.description}</div>
                <div className="text-xs text-gray-500">{entry.date} • {entry.requester}</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-sm">{formatCurrency(entry.amount)}</div>
                <div className="flex gap-1 mt-1">
                  <Button size="sm" className="text-green-600">
                    <CheckCircle className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-4">
      {/* Report Categories */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
          <div className="text-center">
            <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="font-medium text-sm">Entry List</div>
            <div className="text-xs text-gray-600">Entry Register</div>
          </div>
        </Card>
        
        <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
          <div className="text-center">
            <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="font-medium text-sm">Summary</div>
            <div className="text-xs text-gray-600">Monthly Summary</div>
          </div>
        </Card>
        
        <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
          <div className="text-center">
            <Eye className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="font-medium text-sm">Details</div>
            <div className="text-xs text-gray-600">Entry Details</div>
          </div>
        </Card>
        
        <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
          <div className="text-center">
            <BarChart3 className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="font-medium text-sm">Analytics</div>
            <div className="text-xs text-gray-600">Entry Trends</div>
          </div>
        </Card>
      </div>

      {/* Quick Reports */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Quick Reports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <FileText className="h-4 w-4 mr-2" />
            Journal Entry Register
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <TrendingUp className="h-4 w-4 mr-2" />
            Monthly Summary Report
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Activity className="h-4 w-4 mr-2" />
            Audit Trail Report
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Menu className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Journal Entries</h1>
              <p className="text-xs text-gray-600">Mobile Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="bg-white border-b">
        <div className="flex">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'entries', label: 'Entries', icon: FileText },
            { id: 'approvals', label: 'Approvals', icon: CheckCircle },
            { id: 'reports', label: 'Reports', icon: BarChart3 }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center py-3 px-2 ${
                activeTab === tab.id 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600'
              }`}
            >
              <tab.icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Content */}
      <div className="p-4">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'entries' && renderEntries()}
        {activeTab === 'approvals' && renderApprovals()}
        {activeTab === 'reports' && renderReports()}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="flex">
          <Button variant="ghost" className="flex-1 flex flex-col py-2">
            <Home className="h-5 w-5 mb-1" />
            <span className="text-xs">Home</span>
          </Button>
          <Button variant="ghost" className="flex-1 flex flex-col py-2">
            <FileText className="h-5 w-5 mb-1" />
            <span className="text-xs">Entries</span>
          </Button>
          <Button variant="ghost" className="flex-1 flex flex-col py-2">
            <CheckCircle className="h-5 w-5 mb-1" />
            <span className="text-xs">Approvals</span>
          </Button>
          <Button variant="ghost" className="flex-1 flex flex-col py-2">
            <BarChart3 className="h-5 w-5 mb-1" />
            <span className="text-xs">Reports</span>
          </Button>
          <Button variant="ghost" className="flex-1 flex flex-col py-2">
            <Settings className="h-5 w-5 mb-1" />
            <span className="text-xs">Settings</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
