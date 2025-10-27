'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Bot className="h-8 w-8 text-blue-600" />
                  Auto Journal Entry Configuration
                </h1>
                <p className="text-gray-600 mt-2">Configure automated journal entries for system-generated transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Config
              </Button>
              <Button variant="outline" size="sm">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Auto Entry Settings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Auto Entry Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="entryType">Entry Type</Label>
                <Select 
                  value={autoEntryConfig.entryType} 
                  onValueChange={(value) => setAutoEntryConfig({...autoEntryConfig, entryType: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AUTO">AUTO</SelectItem>
                    <SelectItem value="SYSTEM">SYSTEM</SelectItem>
                    <SelectItem value="RECURRING">RECURRING</SelectItem>
                    <SelectItem value="ADJUSTMENT">ADJUSTMENT</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="trigger">Trigger</Label>
                <Select 
                  value={autoEntryConfig.trigger} 
                  onValueChange={(value) => setAutoEntryConfig({...autoEntryConfig, trigger: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Event-based">Event-based</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="frequency">Frequency</Label>
                <Select 
                  value={autoEntryConfig.frequency} 
                  onValueChange={(value) => setAutoEntryConfig({...autoEntryConfig, frequency: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Daily">Daily</SelectItem>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                    <SelectItem value="Yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Schedule Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      id="startDate"
                      type="date"
                      value={autoEntryConfig.startDate}
                      onChange={(e) => setAutoEntryConfig({...autoEntryConfig, startDate: e.target.value})}
                    />
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      id="endDate"
                      type="date"
                      value={autoEntryConfig.endDate}
                      onChange={(e) => setAutoEntryConfig({...autoEntryConfig, endDate: e.target.value})}
                    />
                    <Button variant="outline" size="sm">No End Date</Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="executionTime">Execution Time</Label>
                  <Select 
                    value={autoEntryConfig.executionTime} 
                    onValueChange={(value) => setAutoEntryConfig({...autoEntryConfig, executionTime: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00 AM</SelectItem>
                      <SelectItem value="12:00">12:00 PM</SelectItem>
                      <SelectItem value="15:00">03:00 PM</SelectItem>
                      <SelectItem value="18:00">06:00 PM</SelectItem>
                      <SelectItem value="21:00">09:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="timeZone">Time Zone</Label>
                  <Select 
                    value={autoEntryConfig.timeZone} 
                    onValueChange={(value) => setAutoEntryConfig({...autoEntryConfig, timeZone: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IST">IST (India Standard Time)</SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="EST">EST (Eastern Time)</SelectItem>
                      <SelectItem value="PST">PST (Pacific Time)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Auto Entry Template</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="templateName">Template Name</Label>
                  <div className="flex gap-2 mt-1">
                    <Select 
                      value={selectedTemplate} 
                      onValueChange={(value) => setSelectedTemplate(value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select template..." />
                      </SelectTrigger>
                      <SelectContent>
                        {templates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setShowTemplateSelection(true)}
                    >
                      Create New Template
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={autoEntryConfig.description}
                    onChange={(e) => setAutoEntryConfig({...autoEntryConfig, description: e.target.value})}
                    placeholder="Monthly depreciation calculation for fixed assets"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Journal Lines Template */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-md font-medium">Journal Lines Template</h4>
                  <Button variant="outline" size="sm" onClick={addJournalLine}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Line
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Line</th>
                        <th className="text-left py-3 px-4 font-medium">Account</th>
                        <th className="text-left py-3 px-4 font-medium">Description</th>
                        <th className="text-left py-3 px-4 font-medium">Debit</th>
                        <th className="text-left py-3 px-4 font-medium">Credit</th>
                        <th className="text-left py-3 px-4 font-medium">Type</th>
                        <th className="text-left py-3 px-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {journalLines.map((line, index) => (
                        <tr key={line.id} className="border-b">
                          <td className="py-3 px-4">{index + 1}</td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Input
                                value={line.accountCode}
                                onChange={(e) => updateJournalLine(line.id, 'accountCode', e.target.value)}
                                placeholder="Account Code"
                                className="w-24"
                              />
                              <Input
                                value={line.accountName}
                                onChange={(e) => updateJournalLine(line.id, 'accountName', e.target.value)}
                                placeholder="Account Name"
                                className="flex-1"
                              />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Input
                              value={line.description}
                              onChange={(e) => updateJournalLine(line.id, 'description', e.target.value)}
                              placeholder="Description"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <Input
                              type="number"
                              value={line.debit}
                              onChange={(e) => updateJournalLine(line.id, 'debit', parseFloat(e.target.value) || 0)}
                              placeholder="0"
                              className="text-right"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <Input
                              type="number"
                              value={line.credit}
                              onChange={(e) => updateJournalLine(line.id, 'credit', parseFloat(e.target.value) || 0)}
                              placeholder="0"
                              className="text-right"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <Select 
                              value={line.type} 
                              onValueChange={(value) => updateJournalLine(line.id, 'type', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="FIXED">FIXED</SelectItem>
                                <SelectItem value="VARIABLE">VARIABLE</SelectItem>
                                <SelectItem value="FORMULA">FORMULA</SelectItem>
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="py-3 px-4">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeJournalLine(line.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Balance Validation */}
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-600">Total Debit: {formatCurrency(totalDebit)}</div>
                      <div className="text-sm text-gray-600">Total Credit: {formatCurrency(totalCredit)}</div>
                      <div className="text-sm text-gray-600">Difference: {formatCurrency(totalDebit - totalCredit)}</div>
                    </div>
                    <div className="flex items-center">
                      {isBalanced ? (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="h-5 w-5 mr-2" />
                          <span className="font-medium">Template is balanced</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-red-600">
                          <AlertTriangle className="h-5 w-5 mr-2" />
                          <span className="font-medium">Template is not balanced</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Template Selection Modal */}
        {showTemplateSelection && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-96 overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Select Template</h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowTemplateSelection(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {templates.map((template) => (
                  <div 
                    key={template.id} 
                    className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => selectTemplate(template)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{template.name}</h4>
                        <p className="text-sm text-gray-600">{template.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span>Frequency: {template.frequency}</span>
                          <span>Next: {template.nextExecution}</span>
                          <Badge className={getStatusColor(template.status)}>
                            {template.status}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm">Select</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between mt-8">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          
          <div className="flex gap-3">
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Preview Execution
            </Button>
            <Button variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Test Configuration
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              Save Auto Entry
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
