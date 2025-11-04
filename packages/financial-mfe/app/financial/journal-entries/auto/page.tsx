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
  Settings,
  Bot,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Calculator,
  CheckCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Search
} from 'lucide-react';

interface AutoEntryTemplate {
  id: string;
  name: string;
  description: string;
  frequency: string;
  executionTime: string;
  timeZone: string;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'PAUSED' | 'DISABLED';
  lastExecution: string;
  nextExecution: string;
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
  formula?: string;
}

export default function AutoJournalEntryConfiguration() {
  const [autoEntryConfig, setAutoEntryConfig] = useState({
    entryType: 'AUTO',
    trigger: 'Scheduled',
    frequency: 'Monthly',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    executionTime: '09:00',
    timeZone: 'IST',
    templateName: 'Monthly Depreciation',
    description: 'Monthly depreciation calculation for fixed assets',
    autoApprove: true,
    autoPost: true,
    notify: true
  });

  const [journalLines, setJournalLines] = useState<JournalLine[]>([
    {
      id: '1',
      accountCode: '5200',
      accountName: 'Depreciation Expense',
      description: 'Monthly Depreciation',
      debit: 10000,
      credit: 0,
      type: 'FIXED'
    },
    {
      id: '2',
      accountCode: '1201',
      accountName: 'Accumulated Depreciation',
      description: 'Accumulated Depreciation',
      debit: 0,
      credit: 10000,
      type: 'FIXED'
    }
  ]);

  const [templates, setTemplates] = useState<AutoEntryTemplate[]>([
    {
      id: '1',
      name: 'Monthly Depreciation',
      description: 'Monthly depreciation calculation for fixed assets',
      frequency: 'Monthly',
      executionTime: '09:00',
      timeZone: 'IST',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'ACTIVE',
      lastExecution: '2024-01-01',
      nextExecution: '2024-02-01',
      journalLines: []
    },
    {
      id: '2',
      name: 'Monthly Interest',
      description: 'Monthly interest calculation for loans',
      frequency: 'Monthly',
      executionTime: '09:00',
      timeZone: 'IST',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'ACTIVE',
      lastExecution: '2024-01-01',
      nextExecution: '2024-02-01',
      journalLines: []
    },
    {
      id: '3',
      name: 'Weekly Salary',
      description: 'Weekly salary payment entries',
      frequency: 'Weekly',
      executionTime: '09:00',
      timeZone: 'IST',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'PAUSED',
      lastExecution: '2024-01-15',
      nextExecution: '2024-01-22',
      journalLines: []
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showTemplateSelection, setShowTemplateSelection] = useState(false);

  const addJournalLine = () => {
    const newLine: JournalLine = {
      id: Date.now().toString(),
      accountCode: '',
      accountName: '',
      description: '',
      debit: 0,
      credit: 0,
      type: 'FIXED'
    };
    setJournalLines([...journalLines, newLine]);
  };

  const removeJournalLine = (id: string) => {
    setJournalLines(journalLines.filter(line => line.id !== id));
  };

  const updateJournalLine = (id: string, field: keyof JournalLine, value: any) => {
    setJournalLines(journalLines.map(line => 
      line.id === id ? { ...line, [field]: value } : line
    ));
  };

  const selectTemplate = (template: AutoEntryTemplate) => {
    setSelectedTemplate(template.id);
    setAutoEntryConfig({
      ...autoEntryConfig,
      templateName: template.name,
      description: template.description,
      frequency: template.frequency,
      executionTime: template.executionTime,
      timeZone: template.timeZone,
      startDate: template.startDate,
      endDate: template.endDate
    });
    setJournalLines(template.journalLines);
    setShowTemplateSelection(false);
  };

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

  const totalDebit = journalLines.reduce((sum, line) => sum + line.debit, 0);
  const totalCredit = journalLines.reduce((sum, line) => sum + line.credit, 0);
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Auto Journal Entries</h1>
              <p className="text-gray-600 dark:text-gray-400">Automatic journal entry management</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Auto Journal Entries</CardTitle>
            <CardDescription>Automatic journal entry management</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Auto journal entries content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}