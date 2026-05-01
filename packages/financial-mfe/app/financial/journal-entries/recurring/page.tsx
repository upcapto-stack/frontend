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
  Calendar,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Plus,
  Trash2,
  Search,
  Download,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  History,
  Settings,
  Bot,
  TrendingUp,
  BarChart3
} from 'lucide-react';

interface RecurringEntry {
  id: string;
  templateId: string;
  name: string;
  frequency: string;
  nextRun: string;
  status: 'ACTIVE' | 'PAUSED' | 'DISABLED';
  lastRun: string;
  executionsThisMonth: number;
  totalExecutions: number;
  description: string;
  department: string;
  amount: number;
  journalLines: JournalLine[];
}

interface JournalLine {
  id: string;
  accountCode: string;
  accountName: string;
  description: string;
  debit: number;
  credit: number;
  type: 'FIXED' | 'VARIABLE' | 'FORMULA';
}

interface ExecutionHistory {
  id: string;
  templateId: string;
  executionDate: string;
  entryNumber: string;
  status: 'SUCCESS' | 'FAILED';
  amount: number;
  errorMessage?: string;
}

export default function RecurringEntriesManagement() {
  const [recurringStats, setRecurringStats] = useState({
    activeTemplates: 8,
    nextExecutions: 3,
    executedThisMonth: 12,
    pausedTemplates: 2
  });

  const [recurringEntries, setRecurringEntries] = useState<RecurringEntry[]>([
    {
      id: '1',
      templateId: 'RE-001',
      name: 'Monthly Office Rent',
      frequency: 'Monthly',
      nextRun: '01-Feb-24',
      status: 'ACTIVE',
      lastRun: '01-Jan-24',
      executionsThisMonth: 1,
      totalExecutions: 12,
      description: 'Monthly office rent payment',
      department: 'Finance',
      amount: 120000,
      journalLines: []
    },
    {
      id: '2',
      templateId: 'RE-002',
      name: 'Weekly Salary',
      frequency: 'Weekly',
      nextRun: '25-Jan-24',
      status: 'ACTIVE',
      lastRun: '18-Jan-24',
      executionsThisMonth: 4,
      totalExecutions: 52,
      description: 'Weekly salary payment',
      department: 'HR',
      amount: 250000,
      journalLines: []
    },
    {
      id: '3',
      templateId: 'RE-003',
      name: 'Monthly Depreciation',
      frequency: 'Monthly',
      nextRun: '01-Feb-24',
      status: 'ACTIVE',
      lastRun: '01-Jan-24',
      executionsThisMonth: 1,
      totalExecutions: 12,
      description: 'Monthly depreciation calculation',
      department: 'Finance',
      amount: 10000,
      journalLines: []
    },
    {
      id: '4',
      templateId: 'RE-004',
      name: 'Quarterly Insurance',
      frequency: 'Quarterly',
      nextRun: '01-Apr-24',
      status: 'ACTIVE',
      lastRun: '01-Jan-24',
      executionsThisMonth: 0,
      totalExecutions: 4,
      description: 'Quarterly insurance premium',
      department: 'Finance',
      amount: 24000,
      journalLines: []
    },
    {
      id: '5',
      templateId: 'RE-005',
      name: 'Monthly Utilities',
      frequency: 'Monthly',
      nextRun: '01-Feb-24',
      status: 'PAUSED',
      lastRun: '01-Jan-24',
      executionsThisMonth: 1,
      totalExecutions: 12,
      description: 'Monthly utilities payment',
      department: 'Operations',
      amount: 30000,
      journalLines: []
    }
  ]);

  const [executionHistory, setExecutionHistory] = useState<ExecutionHistory[]>([
    {
      id: '1',
      templateId: 'RE-001',
      executionDate: '01-Jan-24',
      entryNumber: 'JE-2024-001',
      status: 'SUCCESS',
      amount: 120000
    },
    {
      id: '2',
      templateId: 'RE-002',
      executionDate: '18-Jan-24',
      entryNumber: 'JE-2024-018',
      status: 'SUCCESS',
      amount: 250000
    },
    {
      id: '3',
      templateId: 'RE-003',
      executionDate: '01-Jan-24',
      entryNumber: 'JE-2024-002',
      status: 'SUCCESS',
      amount: 10000
    },
    {
      id: '4',
      templateId: 'RE-004',
      executionDate: '01-Jan-24',
      entryNumber: 'JE-2024-003',
      status: 'SUCCESS',
      amount: 24000
    },
    {
      id: '5',
      templateId: 'RE-005',
      executionDate: '01-Jan-24',
      entryNumber: 'JE-2024-004',
      status: 'FAILED',
      amount: 0,
      errorMessage: 'Insufficient balance'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<RecurringEntry | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterFrequency, setFilterFrequency] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'PAUSED': return 'bg-yellow-100 text-yellow-800';
      case 'DISABLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getExecutionStatusColor = (status: string) => {
    switch (status) {
      case 'SUCCESS': return 'bg-green-100 text-green-800';
      case 'FAILED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredEntries = recurringEntries.filter(entry => {
    const matchesSearch = entry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.templateId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || entry.status === filterStatus;
    const matchesFrequency = filterFrequency === 'all' || entry.frequency === filterFrequency;
    
    return matchesSearch && matchesStatus && matchesFrequency;
  });

  const handleExecuteNow = (template: RecurringEntry) => {
    // Handle execution logic
  };

  const handlePauseResume = (template: RecurringEntry) => {
    const newStatus = template.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    setRecurringEntries(recurringEntries.map(entry => 
      entry.id === template.id ? { ...entry, status: newStatus } : entry
    ));
  };

  const handleViewHistory = (template: RecurringEntry) => {
    setSelectedTemplate(template);
    setShowHistoryModal(true);
  };

  const handleBulkPause = () => {
    setRecurringEntries(recurringEntries.map(entry => 
      entry.status === 'ACTIVE' ? { ...entry, status: 'PAUSED' } : entry
    ));
  };

  const handleBulkResume = () => {
    setRecurringEntries(recurringEntries.map(entry => 
      entry.status === 'PAUSED' ? { ...entry, status: 'ACTIVE' } : entry
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Recurring Journal Entries</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage recurring journal entries</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recurring Journal Entries</CardTitle>
            <CardDescription>Manage recurring journal entries</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Recurring entries content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}