'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Search, 
  Eye,
  Download,
  Calendar,
  Filter,
  User,
  FileText
} from 'lucide-react';

interface ApprovedEntry {
  id: string;
  entryNumber: string;
  date: string;
  amount: number;
  department: string;
  description: string;
  approvedBy: string;
  approvedDate: string;
  postedDate?: string;
  status: 'APPROVED' | 'POSTED';
}

export default function ApprovedJournalEntries() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [approvedEntries, setApprovedEntries] = useState<ApprovedEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-2024-001',
      date: '15-Jan-24',
      amount: 120000,
      department: 'Finance',
      description: 'Office Rent Payment',
      approvedBy: 'Manager',
      approvedDate: '2024-01-15T16:00:00Z',
      postedDate: '2024-01-15T16:30:00Z',
      status: 'POSTED'
    },
    {
      id: '2',
      entryNumber: 'JE-2024-002',
      date: '15-Jan-24',
      amount: 250000,
      department: 'HR',
      description: 'Salary Payment',
      approvedBy: 'Finance Manager',
      approvedDate: '2024-01-15T10:00:00Z',
      postedDate: '2024-01-15T10:15:00Z',
      status: 'POSTED'
    },
    {
      id: '3',
      entryNumber: 'JE-2024-004',
      date: '16-Jan-24',
      amount: 120000,
      department: 'Finance',
      description: 'Monthly Rent - Recurring',
      approvedBy: 'System',
      approvedDate: '2024-01-16T09:00:00Z',
      postedDate: '2024-01-16T09:05:00Z',
      status: 'POSTED'
    },
    {
      id: '4',
      entryNumber: 'JE-2024-006',
      date: '17-Jan-24',
      amount: 45000,
      department: 'Operations',
      description: 'Vendor Payment - Invoice #789',
      approvedBy: 'Operations Manager',
      approvedDate: '2024-01-17T14:30:00Z',
      postedDate: '2024-01-17T15:00:00Z',
      status: 'POSTED'
    },
    {
      id: '5',
      entryNumber: 'JE-2024-008',
      date: '18-Jan-24',
      amount: 32000,
      department: 'IT',
      description: 'Software License Purchase',
      approvedBy: 'IT Manager',
      approvedDate: '2024-01-18T11:20:00Z',
      status: 'APPROVED'
    },
    {
      id: '6',
      entryNumber: 'JE-2024-010',
      date: '19-Jan-24',
      amount: 28000,
      department: 'Marketing',
      description: 'Marketing Campaign Expense',
      approvedBy: 'Marketing Manager',
      approvedDate: '2024-01-19T13:45:00Z',
      status: 'APPROVED'
    },
    {
      id: '7',
      entryNumber: 'JE-2024-013',
      date: '20-Jan-24',
      amount: 67000,
      department: 'Finance',
      description: 'Professional Services Fee',
      approvedBy: 'Finance Director',
      approvedDate: '2024-01-20T10:15:00Z',
      postedDate: '2024-01-20T10:30:00Z',
      status: 'POSTED'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredEntries = approvedEntries.filter(entry => {
    const matchesSearch = entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const approvedCount = approvedEntries.filter(e => e.status === 'APPROVED').length;
  const postedCount = approvedEntries.filter(e => e.status === 'POSTED').length;
  const totalAmount = approvedEntries.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{approvedCount}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting posting</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Posted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{postedCount}</div>
            <p className="text-xs text-gray-500 mt-1">Successfully posted</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{formatCurrency(totalAmount)}</div>
            <p className="text-xs text-gray-500 mt-1">Approved entries</p>
          </CardContent>
        </Card>
      </div>

      {/* Approved Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Approved Entries</CardTitle>
          <CardDescription>View all approved and posted journal entries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search approved entries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('all')}
              >
                All
              </Button>
              <Button
                variant={filterStatus === 'APPROVED' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('APPROVED')}
              >
                Approved
              </Button>
              <Button
                variant={filterStatus === 'POSTED' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('POSTED')}
                className="bg-green-600 hover:bg-green-700"
              >
                Posted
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
                        {entry.status === 'POSTED' ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Posted
                          </Badge>
                        ) : (
                          <Badge className="bg-blue-100 text-blue-800">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approved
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
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          Approved by: {entry.approvedBy}
                        </span>
                        <span className="font-semibold text-gray-700">
                          {formatCurrency(entry.amount)}
                        </span>
                        {entry.postedDate && (
                          <span className="text-green-600">
                            Posted: {new Date(entry.postedDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No approved entries found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}






