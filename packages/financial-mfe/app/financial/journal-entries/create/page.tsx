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
  ArrowRight, 
  Save, 
  X, 
  Calendar,
  User,
  Building,
  Tag,
  Paperclip,
  FileText,
  Calculator,
  CheckCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Search,
  Eye
} from 'lucide-react';

interface JournalLine {
  id: string;
  accountCode: string;
  accountName: string;
  description: string;
  debit: number;
  credit: number;
  type: 'FIXED' | 'VARIABLE' | 'FORMULA';
}

interface Account {
  code: string;
  name: string;
  type: string;
  balance: number;
}

export default function CreateJournalEntry() {
  const [currentStep, setCurrentStep] = useState(1);
  const [entryData, setEntryData] = useState({
    entryNumber: 'JE-2024-001',
    entryDate: '2024-01-15',
    entryType: 'MANUAL',
    reference: '',
    description: '',
    department: 'Finance',
    costCenter: 'Head Office',
    approvalRequired: true,
    approver: 'Manager',
    tags: [] as string[],
    attachments: [] as string[],
    notes: ''
  });

  const [journalLines, setJournalLines] = useState<JournalLine[]>([
    {
      id: '1',
      accountCode: '5110',
      accountName: 'Office Rent',
      description: 'Rent Payment',
      debit: 120000,
      credit: 0,
      type: 'FIXED'
    },
    {
      id: '2',
      accountCode: '1110',
      accountName: 'Cash in Hand',
      description: 'Cash Payment',
      debit: 0,
      credit: 120000,
      type: 'FIXED'
    }
  ]);

  const [accounts, setAccounts] = useState<Account[]>([
    { code: '1000', name: 'ASSETS', type: 'ASSET', balance: 250000 },
    { code: '1100', name: 'Current Assets', type: 'ASSET', balance: 180000 },
    { code: '1110', name: 'Cash in Hand', type: 'ASSET', balance: 25000 },
    { code: '1120', name: 'Bank Account - HDFC', type: 'ASSET', balance: 150000 },
    { code: '5000', name: 'EXPENSES', type: 'EXPENSE', balance: 320000 },
    { code: '5110', name: 'Office Rent', type: 'EXPENSE', balance: 120000 }
  ]);

  const [newTag, setNewTag] = useState('');
  const [showAccountSelection, setShowAccountSelection] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  const totalDebit = journalLines.reduce((sum, line) => sum + line.debit, 0);
  const totalCredit = journalLines.reduce((sum, line) => sum + line.credit, 0);
  const difference = totalDebit - totalCredit;
  const isBalanced = Math.abs(difference) < 0.01;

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

  const selectAccount = (account: Account) => {
    setSelectedAccount(account);
    setShowAccountSelection(false);
  };

  const addTag = () => {
    if (newTag.trim() && !entryData.tags.includes(newTag.trim())) {
      setEntryData({
        ...entryData,
        tags: [...entryData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setEntryData({
      ...entryData,
      tags: entryData.tags.filter(t => t !== tag)
    });
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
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
                  <FileText className="h-8 w-8 text-blue-600" />
                  Create Manual Journal Entry
                </h1>
                <p className="text-gray-600 mt-2">Step {currentStep} of 3</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" size="sm">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <div className="flex space-x-8 text-sm">
              <span className={currentStep === 1 ? 'text-blue-600 font-medium' : 'text-gray-500'}>
                Entry Header
              </span>
              <span className={currentStep === 2 ? 'text-blue-600 font-medium' : 'text-gray-500'}>
                Journal Lines
              </span>
              <span className={currentStep === 3 ? 'text-blue-600 font-medium' : 'text-gray-500'}>
                Review & Submit
              </span>
            </div>
          </div>
        </div>

        {/* Step 1: Entry Header Information */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Entry Header Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="entryNumber">Entry Number</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      id="entryNumber"
                      value={entryData.entryNumber}
                      onChange={(e) => setEntryData({...entryData, entryNumber: e.target.value})}
                      placeholder="JE-2024-001"
                    />
                    <Button variant="outline" size="sm">Auto-generate</Button>
                    <Button variant="outline" size="sm">Manual Entry</Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      id="entryDate"
                      type="date"
                      value={entryData.entryDate}
                      onChange={(e) => setEntryData({...entryData, entryDate: e.target.value})}
                    />
                    <Button variant="outline" size="sm">Today</Button>
                    <Button variant="outline" size="sm">Yesterday</Button>
                    <Button variant="outline" size="sm">Custom</Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="entryType">Entry Type</Label>
                  <Select 
                    value={entryData.entryType} 
                    onValueChange={(value) => setEntryData({...entryData, entryType: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MANUAL">MANUAL</SelectItem>
                      <SelectItem value="AUTO">AUTO</SelectItem>
                      <SelectItem value="RECURRING">RECURRING</SelectItem>
                      <SelectItem value="SYSTEM">SYSTEM</SelectItem>
                      <SelectItem value="ADJUSTMENT">ADJUSTMENT</SelectItem>
                      <SelectItem value="CLOSING">CLOSING</SelectItem>
                      <SelectItem value="REVERSAL">REVERSAL</SelectItem>
                      <SelectItem value="TEMPLATE">TEMPLATE</SelectItem>
                      <SelectItem value="BUSINESS">BUSINESS</SelectItem>
                      <SelectItem value="FINANCIAL">FINANCIAL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="reference">Reference</Label>
                  <Input
                    id="reference"
                    value={entryData.reference}
                    onChange={(e) => setEntryData({...entryData, reference: e.target.value})}
                    placeholder="Optional reference number..."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={entryData.description}
                  onChange={(e) => setEntryData({...entryData, description: e.target.value})}
                  placeholder="Office rent payment for January 2024..."
                  className="mt-1"
                />
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-medium mb-4">Department & Approval</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select 
                      value={entryData.department} 
                      onValueChange={(value) => setEntryData({...entryData, department: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="HR">HR</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="costCenter">Cost Center</Label>
                    <Select 
                      value={entryData.costCenter} 
                      onValueChange={(value) => setEntryData({...entryData, costCenter: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Head Office">Head Office</SelectItem>
                        <SelectItem value="Branch 1">Branch 1</SelectItem>
                        <SelectItem value="Branch 2">Branch 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="approvalRequired"
                      checked={entryData.approvalRequired}
                      onCheckedChange={(checked) => setEntryData({...entryData, approvalRequired: checked as boolean})}
                    />
                    <Label htmlFor="approvalRequired">Approval Required</Label>
                  </div>

                  <div>
                    <Label htmlFor="approver">Approver</Label>
                    <Select 
                      value={entryData.approver} 
                      onValueChange={(value) => setEntryData({...entryData, approver: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Director">Director</SelectItem>
                        <SelectItem value="CEO">CEO</SelectItem>
                        <SelectItem value="CFO">CFO</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-medium mb-4">Additional Information</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Tags</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {entryData.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {tag}
                          <X 
                            className="h-3 w-3 cursor-pointer" 
                            onClick={() => removeTag(tag)}
                          />
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Input
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="Add tag..."
                        className="flex-1"
                      />
                      <Button onClick={addTag} size="sm">Add Tag</Button>
                    </div>
                  </div>

                  <div>
                    <Label>Attachments</Label>
                    <div className="flex gap-2 mt-2">
                      <Button variant="outline" size="sm">
                        <Paperclip className="h-4 w-4 mr-2" />
                        Upload Files
                      </Button>
                      <Button variant="outline" size="sm">
                        Link Documents
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      value={entryData.notes}
                      onChange={(e) => setEntryData({...entryData, notes: e.target.value})}
                      placeholder="Internal notes for this entry..."
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Journal Lines Entry */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Journal Lines - Double Entry Bookkeeping
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Line</th>
                        <th className="text-left py-3 px-4 font-medium">Account</th>
                        <th className="text-left py-3 px-4 font-medium">Description</th>
                        <th className="text-left py-3 px-4 font-medium">Debit</th>
                        <th className="text-left py-3 px-4 font-medium">Credit</th>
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
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setShowAccountSelection(true)}
                              >
                                <Search className="h-4 w-4" />
                              </Button>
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

                <Button 
                  variant="outline" 
                  onClick={addJournalLine}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Line
                </Button>

                {/* Account Selection Modal */}
                {showAccountSelection && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-96 overflow-y-auto">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium">Account Selection</h3>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setShowAccountSelection(false)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="mb-4">
                        <Input placeholder="Search accounts..." className="mb-4" />
                        <div className="flex gap-2">
                          <Select>
                            <SelectTrigger className="w-48">
                              <SelectValue placeholder="Filter by Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Types</SelectItem>
                              <SelectItem value="ASSET">Assets</SelectItem>
                              <SelectItem value="LIABILITY">Liabilities</SelectItem>
                              <SelectItem value="EQUITY">Equity</SelectItem>
                              <SelectItem value="REVENUE">Revenue</SelectItem>
                              <SelectItem value="EXPENSE">Expenses</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button variant="outline" size="sm">Show Balances</Button>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2 px-4">Code</th>
                              <th className="text-left py-2 px-4">Account Name</th>
                              <th className="text-left py-2 px-4">Type</th>
                              <th className="text-left py-2 px-4">Balance</th>
                              <th className="text-left py-2 px-4">Select</th>
                            </tr>
                          </thead>
                          <tbody>
                            {accounts.map((account) => (
                              <tr key={account.code} className="border-b hover:bg-gray-50">
                                <td className="py-2 px-4">{account.code}</td>
                                <td className="py-2 px-4">{account.name}</td>
                                <td className="py-2 px-4">
                                  <Badge variant="outline">{account.type}</Badge>
                                </td>
                                <td className="py-2 px-4">{formatCurrency(account.balance)}</td>
                                <td className="py-2 px-4">
                                  <Button 
                                    size="sm"
                                    onClick={() => selectAccount(account)}
                                  >
                                    Select
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Balance Validation */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Balance Validation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(totalDebit)}
                        </div>
                        <div className="text-sm text-gray-600">Total Debit</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(totalCredit)}
                        </div>
                        <div className="text-sm text-gray-600">Total Credit</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${
                          isBalanced ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {formatCurrency(difference)}
                        </div>
                        <div className="text-sm text-gray-600">Difference</div>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-center">
                      {isBalanced ? (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="h-5 w-5 mr-2" />
                          <span className="font-medium">Entry is balanced</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-red-600">
                          <AlertTriangle className="h-5 w-5 mr-2" />
                          <span className="font-medium">Entry is not balanced</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Review & Submit */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Review & Submit Entry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Entry Summary */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Entry Summary</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Entry Number:</span>
                      <span>{entryData.entryNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Entry Date:</span>
                      <span>{entryData.entryDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Entry Type:</span>
                      <span>{entryData.entryType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Description:</span>
                      <span>{entryData.description}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Department:</span>
                      <span>{entryData.department}</span>
                    </div>
                  </div>
                </div>

                {/* Journal Lines Summary */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Journal Lines</h3>
                  <div className="space-y-2">
                    {journalLines.map((line, index) => (
                      <div key={line.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                        <div>
                          <span className="font-medium">Line {index + 1}:</span>
                          <span className="ml-2">{line.accountName} ({line.accountCode})</span>
                          <span className="ml-2">-</span>
                          <span className="ml-2">
                            {line.debit > 0 ? `DEBIT ${formatCurrency(line.debit)}` : 
                             line.credit > 0 ? `CREDIT ${formatCurrency(line.credit)}` : 
                             'ZERO'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex justify-between text-lg font-medium">
                      <span>Total Debit:</span>
                      <span>{formatCurrency(totalDebit)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-medium">
                      <span>Total Credit:</span>
                      <span>{formatCurrency(totalCredit)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-medium border-t pt-2">
                      <span>Difference:</span>
                      <span className={isBalanced ? 'text-green-600' : 'text-red-600'}>
                        {formatCurrency(difference)} {isBalanced ? '✅' : '❌'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Validation Checks */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Validation Checks</h3>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      {isBalanced ? (
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                      )}
                      <span>Entry is {isBalanced ? 'balanced' : 'not balanced'} (Debits = Credits)</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <span>All accounts are active and valid</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <span>Entry date is within current period</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <span>Required fields are completed</span>
                    </div>
                    <div className="flex items-center">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
                      <span>Approval required for amount &gt; ₹50,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button 
            variant="outline" 
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex gap-3">
            {currentStep === 3 ? (
              <>
                <Button variant="outline">
                  <Save className="h-4 w-4 mr-2" />
                  Save as Draft
                </Button>
                <Button variant="outline">
                  Save as Template
                </Button>
                <Button className="bg-green-600 hover:bg-green-700">
                  Submit for Approval
                </Button>
              </>
            ) : (
              <Button 
                onClick={nextStep}
                disabled={currentStep === 2 && !isBalanced}
              >
                Next: {currentStep === 1 ? 'Add Journal Lines' : 'Review & Submit'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
