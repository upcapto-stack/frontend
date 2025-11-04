'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
  RefreshCw,
  ArrowLeft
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
  const router = useRouter();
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
              <div className="flex items-center gap-4 mb-2">
                <Button 
                  variant="outline" 
                  onClick={() => router.back()}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                  Journal Entry Management
                </h1>
              </div>
              <p className="text-gray-600 mt-2">Manage all journal entries, approvals, and financial transactions</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Journal Entry Management</CardTitle>
            <CardDescription>Manage all journal entries, approvals, and financial transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Journal entry management content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}