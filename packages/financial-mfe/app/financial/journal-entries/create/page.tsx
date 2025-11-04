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
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <FileText className="h-8 w-8 text-blue-600" />
                Create Journal Entry
              </h1>
              <p className="text-gray-600 mt-2">Create a new journal entry with multiple accounting lines</p>
            </div>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  currentStep >= step 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Entry Details</span>
            <span>Journal Lines</span>
            <span>Review & Submit</span>
          </div>
        </div>

        {/* Content based on current step */}
        <Card>
          <CardContent className="p-6">
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <Label>Entry Number</Label>
                  <Input value={entryData.entryNumber} disabled />
                </div>
                <div>
                  <Label>Entry Date</Label>
                  <Input 
                    type="date" 
                    value={entryData.entryDate}
                    onChange={(e) => setEntryData({...entryData, entryDate: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea 
                    value={entryData.description}
                    onChange={(e) => setEntryData({...entryData, description: e.target.value})}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Journal Lines</h3>
                  <Button onClick={addJournalLine} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Line
                  </Button>
                </div>
                <div className="space-y-2">
                  {journalLines.map((line) => (
                    <div key={line.id} className="flex gap-2 items-center p-3 border rounded">
                      <Input 
                        placeholder="Account Code" 
                        value={line.accountCode}
                        onChange={(e) => updateJournalLine(line.id, 'accountCode', e.target.value)}
                      />
                      <Input 
                        placeholder="Debit" 
                        type="number"
                        value={line.debit}
                        onChange={(e) => updateJournalLine(line.id, 'debit', parseFloat(e.target.value) || 0)}
                      />
                      <Input 
                        placeholder="Credit" 
                        type="number"
                        value={line.credit}
                        onChange={(e) => updateJournalLine(line.id, 'credit', parseFloat(e.target.value) || 0)}
                      />
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => removeJournalLine(line.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-gray-50 rounded">
                  <div className="flex justify-between">
                    <span>Total Debit: {formatCurrency(totalDebit)}</span>
                    <span>Total Credit: {formatCurrency(totalCredit)}</span>
                    <span className={isBalanced ? 'text-green-600' : 'text-red-600'}>
                      Difference: {formatCurrency(difference)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Review Entry</h3>
                <div className="space-y-2">
                  <div><strong>Entry Number:</strong> {entryData.entryNumber}</div>
                  <div><strong>Date:</strong> {entryData.entryDate}</div>
                  <div><strong>Description:</strong> {entryData.description}</div>
                  <div><strong>Lines:</strong> {journalLines.length}</div>
                  <div className={isBalanced ? 'text-green-600' : 'text-red-600'}>
                    <strong>Balance:</strong> {isBalanced ? 'Balanced' : 'Not Balanced'}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              <Button 
                variant="outline" 
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              {currentStep < 3 ? (
                <Button 
                  onClick={nextStep}
                  disabled={currentStep === 2 && !isBalanced}
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Submit Entry
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}