'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Download, 
  X, 
  Calendar,
  FileText,
  BarChart3,
  TrendingUp,
  Eye,
  Search,
  Filter,
  RefreshCw,
  Mail,
  Printer,
  Settings,
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Users,
  Building,
  Activity
} from 'lucide-react';

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  type: string;
  description: string;
  amount: number;
  status: string;
  department: string;
  requester: string;
  approver?: string;
}

interface ReportStats {
  totalEntries: number;
  postedEntries: number;
  pendingEntries: number;
  draftEntries: number;
  totalAmount: number;
  postedAmount: number;
  pendingAmount: number;
}

interface ReportFilters {
  dateFrom: string;
  dateTo: string;
  entryType: string;
  status: string;
  department: string;
  amountFrom: string;
  amountTo: string;
}

export default function JournalEntryReports() {
  const [reportStats, setReportStats] = useState<ReportStats>({
    totalEntries: 20,
    postedEntries: 8,
    pendingEntries: 10,
    draftEntries: 2,
    totalAmount: 725000,
    postedAmount: 512000,
    pendingAmount: 213000
  });

  const [reportFilters, setReportFilters] = useState<ReportFilters>({
    dateFrom: '2024-01-01',
    dateTo: '2024-01-31',
    entryType: 'all',
    status: 'all',
    department: 'all',
    amountFrom: '',
    amountTo: ''
  });

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([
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
      approver: 'Manager'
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
      requester: 'System',
      approver: 'System'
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
      requester: 'Admin'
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
      requester: 'System',
      approver: 'System'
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

  const [selectedReport, setSelectedReport] = useState('register');
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState('excel');
  const [exportOptions, setExportOptions] = useState({
    includeJournalLines: true,
    includeApprovalHistory: true,
    includeAttachments: true,
    includeAuditTrail: false
  });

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

  const filteredEntries = journalEntries.filter(entry => {
    const matchesType = reportFilters.entryType === 'all' || entry.type === reportFilters.entryType;
    const matchesStatus = reportFilters.status === 'all' || entry.status === reportFilters.status;
    const matchesDepartment = reportFilters.department === 'all' || entry.department === reportFilters.department;
    
    return matchesType && matchesStatus && matchesDepartment;
  });

  const generateReport = () => {
    // Handle report generation logic
  };

  const handleExport = () => {
    setShowExportModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Journal Entry Reports</h1>
              <p className="text-gray-600 dark:text-gray-400">View journal entry reports</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Journal Entry Reports</CardTitle>
            <CardDescription>View journal entry reports</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Reports content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}