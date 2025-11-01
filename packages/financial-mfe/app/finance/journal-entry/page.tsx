'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleArrowLeftclassNameh4w4mr2Back = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2Back}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Plus,
  Minus,
  Save,
  Send,
  X,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react';

interface JournalLine {
  id: string;
  account: string;
  description: string;
  debit: number;
  credit: number;
}

interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
  difference: number;
  status: 'draft' | 'pending' | 'posted';
  approvalRequired: boolean;
}

const JournalEntrySystem = () => {
  const [currentEntry, setCurrentEntry] = useState<JournalEntry>({
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    description: '',
    reference: '',
    lines: [
      {
        id: '1',
        account: 'CASH',
        description: 'Cash Payment',
        debit: 50000,
        credit: 0
      },
      {
        id: '2',
        account: 'SALES',
        description: 'Sales Revenue',
        debit: 0,
        credit: 50000
      },
      {
        id: '3',
        account: 'GST_PAYABLE',
        description: 'GST Liability',
        debit: 0,
        credit: 9000
      }
    ],
    totalDebit: 50000,
    totalCredit: 59000,
    difference: 9000,
    status: 'draft',
    approvalRequired: true
  });

  const [journalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      entryNumber: 'JE-001',
      date: '2024-01-15',
      description: 'Sales Entry',
      reference: 'REF-001',
      lines: [],
      totalDebit: 50000,
      totalCredit: 59000,
      difference: 9000,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '2',
      entryNumber: 'JE-002',
      date: '2024-01-14',
      description: 'Expense Entry',
      reference: 'REF-002',
      lines: [],
      totalDebit: 5000,
      totalCredit: 5000,
      difference: 0,
      status: 'posted',
      approvalRequired: false
    },
    {
      id: '3',
      entryNumber: 'JE-003',
      date: '2024-01-13',
      description: 'Transfer Entry',
      reference: 'REF-003',
      lines: [],
      totalDebit: 25000,
      totalCredit: 25000,
      difference: 0,
      status: 'pending',
      approvalRequired: true
    },
    {
      id: '4',
      entryNumber: 'JE-004',
      date: '2024-01-12',
      description: 'Adjustment Entry',
      reference: 'REF-004',
      lines: [],
      totalDebit: 10000,
      totalCredit: 10000,
      difference: 0,
      status: 'draft',
      approvalRequired: true
    }
  ]);

  const [showAddLine, setShowAddLine] = useState(false);
  const [newLine, setNewLine] = useState<JournalLine>({
    id: '',
    account: '',
    description: '',
    debit: 0,
    credit: 0
  });

  const accountOptions = [
    'CASH', 'BANK', 'ACCOUNTS_RECEIVABLE', 'ACCOUNTS_PAYABLE', 'INVENTORY',
    'SALES', 'PURCHASES', 'EXPENSES', 'ASSETS', 'LIABILITIES', 'EQUITY',
    'COST_OF_GOODS_SOLD', 'OTHER_INCOME', 'OTHER_EXPENSES', 'GST_PAYABLE'
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'posted':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddLine = () => {
    const newId = Date.now().toString();
    const line: JournalLine = {
      ...newLine,
      id: newId
    };
    
    setCurrentEntry(prev => ({
      ...prev,
      lines: [...prev.lines, line]
    }));
    
    setNewLine({
      id: '',
      account: '',
      description: '',
      debit: 0,
      credit: 0
    });
    setShowAddLine(false);
  };

  const handleRemoveLine = (lineId: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.filter(line => line.id !== lineId)
    }));
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => ({
      ...prev,
      lines: prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      )
    }));
  };

  const handleNewLineChange = (field: string, value: string | number) => {
    setNewLine(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotals = () => {
    const totalDebit = currentEntry.lines.reduce((sum, line) => sum + line.debit, 0);
    const totalCredit = currentEntry.lines.reduce((sum, line) => sum + line.credit, 0);
    const difference = totalDebit - totalCredit;
    
    setCurrentEntry(prev => ({
      ...prev,
      totalDebit,
      totalCredit,
      difference
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', currentEntry);
    // Handle save draft logic here
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', currentEntry);
    // Handle submission logic here
  };

  const handlePostEntry = () => {
    console.log('Posting entry:', currentEntry);
    // Handle posting logic here
  };

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 Journal Entry System</h1>
            <p className="text-gray-600 mt-2">Manual and automatic journal entry creation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Journal Entry Form */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📝 Journal Entry Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Number</label>
                <input
                  type="text"
                  value={currentEntry.entryNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Entry Date</label>
                <input
                  type="date"
                  value={currentEntry.date}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={currentEntry.description}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter journal entry description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
              <input
                type="text"
                value={currentEntry.reference}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter reference number"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Journal Lines</h4>
                <Button size="sm" onClick={() => setShowAddLine(true)}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Line
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentEntry.lines.map((line) => (
                  <div key={line.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <select
                      value={line.account}
                      onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Account</option>
                      {accountOptions.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Description"
                    />
                    <input
                      type="number"
                      value={line.debit}
                      onChange={(e) => handleLineChange(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Debit"
                    />
                    <input
                      type="number"
                      value={line.credit}
                      onChange={(e) => handleLineChange(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Credit"
                    />
                    <Button size="sm" variant="outline" onClick={() => handleRemoveLine(line.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Totals:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Debit:</span>
                  <span className="font-medium">₹{currentEntry.totalDebit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Credit:</span>
                  <span className="font-medium">₹{currentEntry.totalCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Difference:</span>
                  <span className={`font-medium ${currentEntry.difference === 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{currentEntry.difference.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Status:</label>
                <select
                  value={currentEntry.status}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, status: e.target.value as any }))}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                  <option value="posted">Posted</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentEntry.approvalRequired}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <label className="text-sm text-gray-700">Approval Required</label>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button onClick={handlePostEntry} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Post Entry
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Journal Entries List */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Journal Entries List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {journalEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(entry.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.entryNumber} - {entry.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.date} • Ref: {entry.reference}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{entry.totalDebit.toLocaleString()} / ₹{entry.totalCredit.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(entry.status)}>
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Line Modal */}
      {showAddLine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">➕ Add Journal Line</h3>
              <Button variant="outline" size="sm" onClick={() => setShowAddLine(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                <select
                  value={newLine.account}
                  onChange={(e) => handleNewLineChange('account', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Account</option>
                  {accountOptions.map(account => (
                    <option key={account} value={account}>{account}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newLine.description}
                  onChange={(e) => handleNewLineChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Debit</label>
                  <input
                    type="number"
                    value={newLine.debit}
                    onChange={(e) => handleNewLineChange('debit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credit</label>
                  <input
                    type="number"
                    value={newLine.credit}
                    onChange={(e) => handleNewLineChange('credit', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowAddLine(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLine} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntrySystem;
