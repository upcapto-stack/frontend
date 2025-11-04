'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Search, 
  Filter, 
  Eye,
  CheckCircle,
  XCircle,
  Download,
  RefreshCw,
  AlertTriangle,
  Calendar
} from 'lucide-react';

interface PendingEntry {
  id: string;
  entryNumber: string;
  date: string;
  amount: number;
  department: string;
  requester: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'OVERDUE';
  description: string;
  createdAt: string;
  approver?: string;
  daysPending: number;
}

export default function PendingJournalEntries() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  
  const [pendingEntries, setPendingEntries] = useState<PendingEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-2024-003',
      date: '16-Jan-24',
      amount: 50000,
      department: 'Finance',
      requester: 'Admin',
      priority: 'HIGH',
      status: 'PENDING',
      description: 'Equipment Purchase for Office',
      createdAt: '2024-01-16T14:20:00Z',
      daysPending: 2
    },
    {
      id: '2',
      entryNumber: 'JE-2024-007',
      date: '17-Jan-24',
      amount: 15000,
      department: 'Operations',
      requester: 'Manager',
      priority: 'MEDIUM',
      status: 'PENDING',
      description: 'Travel Expenses',
      createdAt: '2024-01-17T10:30:00Z',
      daysPending: 1
    },
    {
      id: '3',
      entryNumber: 'JE-2024-011',
      date: '19-Jan-24',
      amount: 75000,
      department: 'Finance',
      requester: 'Admin',
      priority: 'URGENT',
      status: 'OVERDUE',
      description: 'Vendor Payment - Invoice #12345',
      createdAt: '2024-01-19T08:00:00Z',
      daysPending: 5
    },
    {
      id: '4',
      entryNumber: 'JE-2024-015',
      date: '20-Jan-24',
      amount: 25000,
      department: 'HR',
      requester: 'HR Manager',
      priority: 'MEDIUM',
      status: 'PENDING',
      description: 'Employee Reimbursement',
      createdAt: '2024-01-20T11:15:00Z',
      daysPending: 0
    },
    {
      id: '5',
      entryNumber: 'JE-2024-018',
      date: '18-Jan-24',
      amount: 120000,
      department: 'Finance',
      requester: 'Admin',
      priority: 'HIGH',
      status: 'OVERDUE',
      description: 'Monthly Rent Payment',
      createdAt: '2024-01-18T09:00:00Z',
      daysPending: 4
    }
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'bg-red-100 text-red-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-blue-100 text-blue-800';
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

  const filteredEntries = pendingEntries.filter(entry => {
    const matchesSearch = entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || entry.priority === filterPriority;
    
    return matchesSearch && matchesPriority;
  });

  const pendingCount = pendingEntries.filter(e => e.status === 'PENDING').length;
  const overdueCount = pendingEntries.filter(e => e.status === 'OVERDUE').length;
  const totalAmount = pendingEntries.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{pendingCount}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueCount}</div>
            <p className="text-xs text-gray-500 mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalAmount)}</div>
            <p className="text-xs text-gray-500 mt-1">Pending approval</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Approval Entries</CardTitle>
          <CardDescription>Review and approve journal entries awaiting your approval</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by entry number, description, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterPriority === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterPriority('all')}
              >
                All
              </Button>
              <Button
                variant={filterPriority === 'URGENT' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterPriority('URGENT')}
                className="text-red-600"
              >
                Urgent
              </Button>
              <Button
                variant={filterPriority === 'HIGH' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterPriority('HIGH')}
              >
                High
              </Button>
              <Button
                variant={filterPriority === 'MEDIUM' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterPriority('MEDIUM')}
              >
                Medium
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Entries Table */}
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <Card key={entry.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{entry.entryNumber}</h3>
                        <Badge className={getPriorityColor(entry.priority)}>
                          {entry.priority}
                        </Badge>
                        {entry.status === 'OVERDUE' && (
                          <Badge className="bg-red-100 text-red-800">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Overdue
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {entry.date}
                        </span>
                        <span>{entry.department}</span>
                        <span>By: {entry.requester}</span>
                        <span className="font-semibold text-gray-700">
                          {formatCurrency(entry.amount)}
                        </span>
                        <span className="text-orange-600">
                          Pending: {entry.daysPending} days
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button variant="destructive" size="sm">
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12">
              <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No pending entries found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}






