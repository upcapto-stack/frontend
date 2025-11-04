'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Calculator, 
  Search, 
  Upload, 
  Download, 
  Save, 
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  FileText,
  User,
  Building,
  CreditCard
} from 'lucide-react';

interface TDSSection {
  section: string;
  description: string;
  rate: string;
  category: string;
  color: string;
}

interface TDSFormData {
  section: string;
  entryDate: string;
  dueDate: string;
  financialYear: string;
  quarter: string;
  vendorName: string;
  pan: string;
  address: string;
  contact: string;
  email: string;
  gstNumber: string;
  grossAmount: number;
  tdsRate: number;
  tdsAmount: number;
  netAmount: number;
  paymentDate: string;
  paymentMethod: string;
  natureOfWork: string;
  workOrderNo: string;
  invoiceNo: string;
  remarks: string;
  exemptionCertificate: boolean;
  lowerDeductionCertificate: boolean;
  challanRequired: boolean;
  returnFiling: string;
}

export default function TDSEntryForm() {
  const [selectedSection, setSelectedSection] = useState<string>('');
  const [formData, setFormData] = useState<TDSFormData>({
    section: '',
    entryDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    financialYear: '2024-25',
    quarter: 'Q3',
    vendorName: '',
    pan: '',
    address: '',
    contact: '',
    email: '',
    gstNumber: '',
    grossAmount: 0,
    tdsRate: 0,
    tdsAmount: 0,
    netAmount: 0,
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'Bank Transfer',
    natureOfWork: '',
    workOrderNo: '',
    invoiceNo: '',
    remarks: '',
    exemptionCertificate: false,
    lowerDeductionCertificate: false,
    challanRequired: true,
    returnFiling: 'Auto'
  });

  const tdsSections: TDSSection[] = [
    { section: '194A', description: 'Interest Other Than Securities', rate: '10%', category: 'Interest', color: 'bg-blue-100 text-blue-800' },
    { section: '194B', description: 'Winnings from Lottery', rate: '30%', category: 'Winnings', color: 'bg-red-100 text-red-800' },
    { section: '194C', description: 'Contractors & Sub-Contractors', rate: '1%/2%', category: 'Contractors', color: 'bg-green-100 text-green-800' },
    { section: '194D', description: 'Insurance Commission', rate: '10%', category: 'Commission', color: 'bg-purple-100 text-purple-800' },
    { section: '194E', description: 'NRI Interest', rate: '20%', category: 'Interest', color: 'bg-orange-100 text-orange-800' },
    { section: '194F', description: 'Commission on Sale', rate: '10%', category: 'Commission', color: 'bg-pink-100 text-pink-800' },
    { section: '194G', description: 'Commission on Sale', rate: '10%', category: 'Commission', color: 'bg-indigo-100 text-indigo-800' },
    { section: '194H', description: 'Commission on Sale', rate: '10%', category: 'Commission', color: 'bg-cyan-100 text-cyan-800' },
    { section: '194I', description: 'Rent', rate: '10%', category: 'Rent', color: 'bg-yellow-100 text-yellow-800' },
    { section: '194J', description: 'Professional Fees', rate: '10%', category: 'Professional', color: 'bg-teal-100 text-teal-800' },
    { section: '194K', description: 'Interest on Securities', rate: '10%', category: 'Interest', color: 'bg-lime-100 text-lime-800' },
    { section: '194L', description: 'Interest on Securities', rate: '10%', category: 'Interest', color: 'bg-emerald-100 text-emerald-800' },
    { section: '194LA', description: 'Rent on Land', rate: '10%', category: 'Rent', color: 'bg-amber-100 text-amber-800' },
    { section: '194LB', description: 'Interest on Securities', rate: '5%', category: 'Interest', color: 'bg-rose-100 text-rose-800' },
    { section: '194LC', description: 'Interest on Securities', rate: '5%', category: 'Interest', color: 'bg-violet-100 text-violet-800' },
    { section: '194LD', description: 'Interest on Securities', rate: '5%', category: 'Interest', color: 'bg-sky-100 text-sky-800' },
    { section: '194M', description: 'Payment to Resident Individual', rate: '5%', category: 'Payment', color: 'bg-fuchsia-100 text-fuchsia-800' },
    { section: '194N', description: 'Payment to Resident Individual', rate: '2%', category: 'Payment', color: 'bg-slate-100 text-slate-800' },
    { section: '194O', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-stone-100 text-stone-800' },
    { section: '194P', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-zinc-100 text-zinc-800' },
    { section: '194Q', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-neutral-100 text-neutral-800' },
    { section: '194R', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-gray-100 text-gray-800' },
    { section: '194S', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-red-50 text-red-700' },
    { section: '194T', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-orange-50 text-orange-700' },
    { section: '194U', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-yellow-50 text-yellow-700' },
    { section: '194V', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-green-50 text-green-700' },
    { section: '194W', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-blue-50 text-blue-700' },
    { section: '194X', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-indigo-50 text-indigo-700' },
    { section: '194Y', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-purple-50 text-purple-700' },
    { section: '194Z', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-pink-50 text-pink-700' },
    { section: '194ZA', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-rose-50 text-rose-700' },
    { section: '194ZB', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-violet-50 text-violet-700' },
    { section: '194ZC', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-cyan-50 text-cyan-700' },
    { section: '194ZD', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-teal-50 text-teal-700' },
    { section: '194ZE', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-lime-50 text-lime-700' },
    { section: '194ZF', description: 'Payment to Resident Individual', rate: '1%', category: 'Payment', color: 'bg-emerald-50 text-emerald-700' }
  ];

  const handleSectionSelect = (section: string) => {
    setSelectedSection(section);
    const sectionData = tdsSections.find(s => s.section === section);
    if (sectionData) {
      setFormData(prev => ({
        ...prev,
        section: section,
        tdsRate: parseFloat(sectionData.rate.replace('%', ''))
      }));
    }
  };

  const calculateTDS = () => {
    const grossAmount = formData.grossAmount;
    const tdsRate = formData.tdsRate;
    const tdsAmount = (grossAmount * tdsRate) / 100;
    const netAmount = grossAmount - tdsAmount;
    
    setFormData(prev => ({
      ...prev,
      tdsAmount: tdsAmount,
      netAmount: netAmount
    }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleInputChange = (field: keyof TDSFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (field === 'grossAmount' || field === 'tdsRate') {
      setTimeout(calculateTDS, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TDS Entry</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage TDS entries</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>TDS Entry</CardTitle>
          <CardDescription>Manage TDS entries</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400">TDS entry content goes here</p>
        </CardContent>
      </Card>
    </div>
  );
}