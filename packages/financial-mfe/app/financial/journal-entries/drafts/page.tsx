'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Search, 
  Edit,
  Trash2,
  Eye,
  Download,
  Plus,
  Clock,
  Calendar
} from 'lucide-react';

interface DraftEntry {
  id: string;
  entryNumber: string;
  date: string;
  amount: number;
  department: string;
  description: string;
  createdAt: string;
  lastModified: string;
  lineCount: number;
}

export default function DraftJournalEntries() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [draftEntries, setDraftEntries] = useState<DraftEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-2024-005',
      date: '17-Jan-24',
      amount: 18000,
      department: 'Finance',
      description: 'GST Payment',
      createdAt: '2024-01-17T11:15:00Z',
      lastModified: '2024-01-17T15:30:00Z',
      lineCount: 2
    },
    {
      id: '2',
      entryNumber: 'JE-2024-009',
      date: '18-Jan-24',
      amount: 45000,
      department: 'Operations',
      description: 'Utility Bills Payment',
      createdAt: '2024-01-18T09:20:00Z',
      lastModified: '2024-01-19T10:15:00Z',
      lineCount: 3
    },
    {
      id: '3',
      entryNumber: 'JE-2024-012',
      date: '19-Jan-24',
      amount: 32000,
      department: 'HR',
      description: 'Employee Benefits',
      createdAt: '2024-01-19T14:00:00Z',
      lastModified: '2024-01-20T09:45:00Z',
      lineCount: 4
    },
    {
      id: '4',
      entryNumber: 'JE-2024-016',
      date: '20-Jan-24',
      amount: 28000,
      department: 'Finance',
      description: 'Professional Services',
      createdAt: '2024-01-20T13:30:00Z',
      lastModified: '2024-01-20T16:20:00Z',
      lineCount: 2
    },
    {
      id: '5',
      entryNumber: 'JE-2024-019',
      date: '21-Jan-24',
      amount: 67000,
      department: 'Marketing',
      description: 'Marketing Campaign',
      createdAt: '2024-01-21T10:00:00Z',
      lastModified: '2024-01-21T11:30:00Z',
      lineCount: 5
    },
    {
      id: '6',
      entryNumber: 'JE-2024-020',
      date: '21-Jan-24',
      amount: 15000,
      department: 'IT',
      description: 'Software License Renewal',
      createdAt: '2024-01-21T14:15:00Z',
      lastModified: '2024-01-21T14:15:00Z',
      lineCount: 2
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredEntries = draftEntries.filter(entry => {
    return entry.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
           entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
           entry.department.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalDrafts = draftEntries.length;
  const totalAmount = draftEntries.reduce((sum, e) => sum + e.amount, 0);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this draft entry?')) {
      setDraftEntries(draftEntries.filter(e => e.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Drafts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalDrafts}</div>
            <p className="text-xs text-gray-500 mt-1">Draft entries</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Amount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{formatCurrency(totalAmount)}</div>
            <p className="text-xs text-gray-500 mt-1">In draft entries</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Avg. Lines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {(draftEntries.reduce((sum, e) => sum + e.lineCount, 0) / draftEntries.length || 0).toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Per entry</p>
          </CardContent>
        </Card>
      </div>

      {/* Draft Entries */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Draft Entries</CardTitle>
              <CardDescription>Continue editing or submit your draft journal entries</CardDescription>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Draft
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search draft entries..."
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
              <Card key={entry.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{entry.entryNumber}</h3>
                        <Badge className="bg-gray-100 text-gray-800">
                          <FileText className="h-3 w-3 mr-1" />
                          Draft
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {entry.date}
                        </span>
                        <span>{entry.department}</span>
                        <span className="font-semibold text-gray-700">
                          {formatCurrency(entry.amount)}
                        </span>
                        <span>{entry.lineCount} journal lines</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Modified: {new Date(entry.lastModified).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(entry.id)}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No draft entries found</p>
              <Button className="mt-4">
                <Plus className="h-4 w-4 mr-2" />
                Create New Draft
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}






