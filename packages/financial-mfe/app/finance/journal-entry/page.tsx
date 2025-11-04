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
    
    setCurrentEntry(prev => {
      const newLines = [...prev.lines, line];
      const totalDebit = newLines.reduce((sum, l) => sum + l.debit, 0);
      const totalCredit = newLines.reduce((sum, l) => sum + l.credit, 0);
      const difference = totalDebit - totalCredit;
      
      return {
        ...prev,
        lines: newLines,
        totalDebit,
        totalCredit,
        difference
      };
    });
    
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
    setCurrentEntry(prev => {
      const newLines = prev.lines.filter(line => line.id !== lineId);
      const totalDebit = newLines.reduce((sum, line) => sum + line.debit, 0);
      const totalCredit = newLines.reduce((sum, line) => sum + line.credit, 0);
      const difference = totalDebit - totalCredit;
      
      return {
        ...prev,
        lines: newLines,
        totalDebit,
        totalCredit,
        difference
      };
    });
  };

  const handleLineChange = (lineId: string, field: string, value: string | number) => {
    setCurrentEntry(prev => {
      const newLines = prev.lines.map(line => 
        line.id === lineId ? { ...line, [field]: value } : line
      );
      const totalDebit = newLines.reduce((sum, line) => sum + line.debit, 0);
      const totalCredit = newLines.reduce((sum, line) => sum + line.credit, 0);
      const difference = totalDebit - totalCredit;
      
      return {
        ...prev,
        lines: newLines,
        totalDebit,
        totalCredit,
        difference
      };
    });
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
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Journal Entry</h1>
              <p className="text-gray-600 mt-1">Create and manage journal entries</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Journal Entry Form */}
        <div className="lg:col-span-2">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Journal Entry Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Entry Number
                  </label>
                  <input
                    type="text"
                    value={currentEntry.entryNumber}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Date
                  </label>
                  <input
                    type="date"
                    value={currentEntry.date}
                    onChange={(e) => setCurrentEntry(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={currentEntry.description}
                    onChange={(e) => setCurrentEntry(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter description"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Reference
                  </label>
                  <input
                    type="text"
                    value={currentEntry.reference}
                    onChange={(e) => setCurrentEntry(prev => ({ ...prev, reference: e.target.value }))}
                    placeholder="Enter reference number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Journal Lines</span>
                </CardTitle>
                <Button onClick={() => setShowAddLine(true)} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Add Line Form */}
              {showAddLine && (
                <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Account
                      </label>
                      <select
                        value={newLine.account}
                        onChange={(e) => handleNewLineChange('account', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select account</option>
                        {accountOptions.map(account => (
                          <option key={account} value={account}>{account}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Description
                      </label>
                      <input
                        type="text"
                        value={newLine.description}
                        onChange={(e) => handleNewLineChange('description', e.target.value)}
                        placeholder="Enter description"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Debit
                      </label>
                      <input
                        type="number"
                        value={newLine.debit || ''}
                        onChange={(e) => {
                          const value = parseFloat(e.target.value) || 0;
                          handleNewLineChange('debit', value);
                          handleNewLineChange('credit', 0);
                        }}
                        placeholder="0.00"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Credit
                      </label>
                      <input
                        type="number"
                        value={newLine.credit || ''}
                        onChange={(e) => {
                          const value = parseFloat(e.target.value) || 0;
                          handleNewLineChange('credit', value);
                          handleNewLineChange('debit', 0);
                        }}
                        placeholder="0.00"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setShowAddLine(false)}>
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                    <Button onClick={handleAddLine}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Line
                    </Button>
                  </div>
                </div>
              )}

              {/* Journal Lines Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Account</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">Debit</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">Credit</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentEntry.lines.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-gray-500">
                          No journal lines added yet
                        </td>
                      </tr>
                    ) : (
                      currentEntry.lines.map((line) => (
                        <tr key={line.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <select
                              value={line.account}
                              onChange={(e) => handleLineChange(line.id, 'account', e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              {accountOptions.map(account => (
                                <option key={account} value={account}>{account}</option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="text"
                              value={line.description}
                              onChange={(e) => handleLineChange(line.id, 'description', e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={line.debit || ''}
                              onChange={(e) => {
                                const value = parseFloat(e.target.value) || 0;
                                handleLineChange(line.id, 'debit', value);
                                if (value > 0) handleLineChange(line.id, 'credit', 0);
                              }}
                              className="w-full px-2 py-1 text-right border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              value={line.credit || ''}
                              onChange={(e) => {
                                const value = parseFloat(e.target.value) || 0;
                                handleLineChange(line.id, 'credit', value);
                                if (value > 0) handleLineChange(line.id, 'debit', 0);
                              }}
                              className="w-full px-2 py-1 text-right border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="py-3 px-4 text-center">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveLine(line.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 font-semibold">
                      <td colSpan={2} className="py-3 px-4 text-right">Total:</td>
                      <td className="py-3 px-4 text-right text-red-600">
                        ₹{currentEntry.totalDebit.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right text-green-600">
                        ₹{currentEntry.totalCredit.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={currentEntry.difference === 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {currentEntry.difference === 0 ? 'Balanced' : `Difference: ₹${Math.abs(currentEntry.difference).toLocaleString()}`}
                        </Badge>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-2 mt-6">
                <Button variant="outline" onClick={handleSaveDraft}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button variant="outline" onClick={handleSubmitForApproval} disabled={currentEntry.difference !== 0}>
                  <Send className="h-4 w-4 mr-2" />
                  Submit for Approval
                </Button>
                <Button onClick={handlePostEntry} disabled={currentEntry.difference !== 0}>
                  Post Entry
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Entries */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Recent Entries</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {journalEntries.map((entry) => (
                  <div key={entry.id} className="p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900">{entry.entryNumber}</span>
                      <Badge className={getStatusColor(entry.status)}>
                        <span className="flex items-center space-x-1">
                          {getStatusIcon(entry.status)}
                          <span className="capitalize">{entry.status}</span>
                        </span>
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{entry.date}</span>
                      <span>₹{entry.totalDebit.toLocaleString()}</span>
                    </div>
                    <div className="flex space-x-2 mt-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JournalEntrySystem;