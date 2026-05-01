'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Save, 
  X, 
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Settings,
  Filter,
  Search,
  Eye,
  Check,
  XCircle,
  MessageSquare,
  Paperclip,
  Download,
  RefreshCw,
  AlertTriangle,
  DollarSign,
  Calendar,
  Building
} from 'lucide-react';

interface PendingApproval {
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
  attachments: number;
}

interface ApprovalStats {
  pendingApprovals: number;
  overdueApprovals: number;
  approvedEntries: number;
  rejectedEntries: number;
}

export default function JournalEntryApprovals() {
  const [approvalStats, setApprovalStats] = useState<ApprovalStats>({
    pendingApprovals: 12,
    overdueApprovals: 3,
    approvedEntries: 156,
    rejectedEntries: 5
  });

  const [pendingApprovals, setPendingApprovals] = useState<PendingApproval[]>([
    {
      id: '1',
      entryNumber: 'JE-003',
      date: '16-Jan-24',
      amount: 50000,
      department: 'Finance',
      requester: 'Admin',
      priority: 'HIGH',
      status: 'PENDING',
      description: 'Equipment Purchase for Office',
      createdAt: '2024-01-16T14:20:00Z',
      attachments: 2
    },
    {
      id: '2',
      entryNumber: 'JE-007',
      date: '17-Jan-24',
      amount: 15000,
      department: 'Operations',
      requester: 'Manager',
      priority: 'MEDIUM',
      status: 'PENDING',
      description: 'Travel Expenses',
      createdAt: '2024-01-17T10:30:00Z',
      attachments: 1
    },
    {
      id: '3',
      entryNumber: 'JE-011',
      date: '19-Jan-24',
      amount: 75000,
      department: 'Finance',
      requester: 'Admin',
      priority: 'HIGH',
      status: 'PENDING',
      description: 'Client Payment',
      createdAt: '2024-01-19T09:15:00Z',
      attachments: 3
    },
    {
      id: '4',
      entryNumber: 'JE-012',
      date: '20-Jan-24',
      amount: 25000,
      department: 'HR',
      requester: 'HR Manager',
      priority: 'LOW',
      status: 'PENDING',
      description: 'Vendor Payment',
      createdAt: '2024-01-20T11:45:00Z',
      attachments: 1
    },
    {
      id: '5',
      entryNumber: 'JE-013',
      date: '20-Jan-24',
      amount: 120000,
      department: 'Finance',
      requester: 'Admin',
      priority: 'URGENT',
      status: 'OVERDUE',
      description: 'Marketing Expenses',
      createdAt: '2024-01-20T08:00:00Z',
      attachments: 2
    }
  ]);

  const [selectedEntries, setSelectedEntries] = useState<string[]>([]);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<PendingApproval | null>(null);
  const [approvalDecision, setApprovalDecision] = useState<'APPROVE' | 'REJECT' | 'REQUEST_INFO'>('APPROVE');
  const [approvalComments, setApprovalComments] = useState('');
  const [autoPost, setAutoPost] = useState(true);
  const [notifyRequester, setNotifyRequester] = useState(true);

  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'OVERDUE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredApprovals = pendingApprovals.filter(approval => {
    const matchesSearch = approval.entryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         approval.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         approval.requester.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || approval.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || approval.priority === filterPriority;
    const matchesDepartment = filterDepartment === 'all' || approval.department === filterDepartment;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDepartment;
  });

  const handleSelectEntry = (id: string) => {
    if (selectedEntries.includes(id)) {
      setSelectedEntries(selectedEntries.filter(entryId => entryId !== id));
    } else {
      setSelectedEntries([...selectedEntries, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedEntries.length === filteredApprovals.length) {
      setSelectedEntries([]);
    } else {
      setSelectedEntries(filteredApprovals.map(approval => approval.id));
    }
  };

  const handleApproveEntry = (entry: PendingApproval) => {
    setSelectedEntry(entry);
    setShowApprovalModal(true);
  };

  const handleBulkApprove = () => {
    // Handle bulk approval logic
    };

  const handleApprovalSubmit = () => {
    // Handle approval submission logic
    setShowApprovalModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Journal Entry Approvals</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage journal entry approvals</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Journal Entry Approvals</CardTitle>
            <CardDescription>Manage journal entry approvals</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Approvals content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}