'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  XCircle, 
  Search, 
  Eye,
  Download,
  Calendar,
  RefreshCw,
  User,
  FileText,
  AlertTriangle
} from 'lucide-react';

interface RejectedEntry {
  id: string;
  entryNumber: string;
  date: string;
  amount: number;
  department: string;
  description: string;
  rejectedBy: string;
  rejectedDate: string;
  rejectionReason: string;
  requester: string;
}

export default function RejectedJournalEntries() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [rejectedEntries, setRejectedEntries] = useState<RejectedEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-2024-014',
      date: '20-Jan-24',
      amount: 85000,
      department: 'Finance',
      description: 'Vendor Payment - Invoice #456',
      rejectedBy: 'Finance Manager',
      rejectedDate: '2024-01-20T14:30:00Z',
      rejectionReason: 'Missing supporting documents',
      requester: 'Admin'
    },
    {
      id: '2',
      entryNumber: 'JE-2024-017',
      date: '21-Jan-24',
      amount: 55000,
      department: 'Operations',
      description: 'Equipment Purchase Request',
      rejectedBy: 'Operations Director',
      rejectedDate: '2024-01-21T11:00:00Z',
      rejectionReason: 'Budget not approved',
      requester: 'Operations Manager'
    },
    {
      id: '3',
      entryNumber: 'JE-2024-021',
      date: '22-Jan-24',
      amount: 32000,
      department: 'Marketing',
      description: 'Event Marketing Expense',
      rejectedBy: 'CFO',
      rejectedDate: '2024-01-22T09:15:00Z',
      rejectionReason: 'Incorrect account allocation',
      requester: 'Marketing Manager'
    },
    {
      id: '4',
      entryNumber: 'JE-2024-022',
      date: '22-Jan-24',
      amount: 15000,
      department: 'IT',
      description: 'Software Subscription',
      rejectedBy: 'IT Manager',
      rejectedDate: '2024-01-22T13:45:00Z',
      rejectionReason: 'Purchase order not attached',
      requester: 'IT Admin'
    },
    {
      id: '5',
      entryNumber: 'JE-2024-023',
      date: '23-Jan-24',
      amount: 95000,
      department: 'Finance',
      description: 'Consulting Services Payment',
      rejectedBy: 'Finance Director',
      rejectedDate: '2024-01-23T10:30:00Z',
      rejectionReason: 'Contract terms not verified',
      requester: 'Finance Admin'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredEntries = rejectedEntries.filter(entry => {
    return entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
           entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
           entry.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
           entry.rejectionReason.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalRejected = rejectedEntries.length;
  const totalAmount = rejectedEntries.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalRejected}</div>
            <p className="text-xs text-gray-500 mt-1">Rejected entries</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{formatCurrency(totalAmount)}</div>
            <p className="text-xs text-gray-500 mt-1">In rejected entries</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalRejected}</div>
            <p className="text-xs text-gray-500 mt-1">Rejected this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Rejected Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Rejected Entries</CardTitle>
          <CardDescription>Review rejected journal entries and their rejection reasons</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search rejected entries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Entries Table */}
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <Card key={entry.id} className="hover:shadow-md transition-shadow border-l-4 border-l-red-500">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{entry.entryNumber}</h3>
                        <Badge className="bg-red-100 text-red-800">
                          <XCircle className="h-3 w-3 mr-1" />
                          Rejected
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                      <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-2">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-red-900 mb-1">Rejection Reason:</p>
                            <p className="text-sm text-red-800">{entry.rejectionReason}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {entry.date}
                        </span>
                        <span>{entry.department}</span>
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          Rejected by: {entry.rejectedBy}
                        </span>
                        <span>Requester: {entry.requester}</span>
                        <span className="font-semibold text-gray-700">
                          {formatCurrency(entry.amount)}
                        </span>
                        <span className="text-red-600">
                          Rejected: {new Date(entry.rejectedDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Resubmit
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
              <XCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No rejected entries found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}






