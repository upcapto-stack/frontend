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

const TDSEntryForm = () => {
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
        <div className="flex items-center space-x-4 mb-4">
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

const TDSEntryForm = () => {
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

  
  const handleArrowLeftclassNameh4w4mr2BacktoDashboard = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNameh4w4mr2BacktoDashboard}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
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

const TDSEntryForm = () => {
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

  
  const handleViewAllSections = () => {
    console.log('View All Sections clicked');
    // TODO: Implement View All Sections functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Buttonvariant="outline" onClick={handleViewAllSections}>View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleHelp = () => {
    console.log('Help clicked');
    // TODO: Implement Help functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Buttonvariant="outline" onClick={handleHelp}>Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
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

const TDSEntryForm = () => {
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

  
  const handleSearchclassNameh4w4 = () => {
    console.log('<Search className="h-4 w-4" /> clicked');
    // TODO: Implement <Search className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Buttonvariant="outline" size="sm" onClick={handleSearchclassNameh4w4}>
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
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

const TDSEntryForm = () => {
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

  
  const handleCheckCircleclassNameh4w4 = () => {
    console.log('<CheckCircle className="h-4 w-4" /> clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Buttonvariant="outline" size="sm" onClick={handleCheckCircleclassNameh4w4}>
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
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

const TDSEntryForm = () => {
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

  
  const handleUploadclassNameh4w4mr2UploadInvoice = () => {
    console.log('<Upload className="h-4 w-4 mr-2" />
                    Upload Invoice clicked');
    // TODO: Implement <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Buttonvariant="outline" size="sm" onClick={handleUploadclassNameh4w4mr2UploadInvoice}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleUploadclassNameh4w4mr2UploadWorkOrder = () => {
    console.log('<Upload className="h-4 w-4 mr-2" />
                    Upload Work Order clicked');
    // TODO: Implement <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Buttonvariant="outline" size="sm" onClick={handleUploadclassNameh4w4mr2UploadWorkOrder}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleUploadclassNameh4w4mr2Other = () => {
    console.log('<Upload className="h-4 w-4 mr-2" />
                    Other clicked');
    // TODO: Implement <Upload className="h-4 w-4 mr-2" />
                    Other functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Buttonvariant="outline" size="sm" onClick={handleUploadclassNameh4w4mr2Other}>
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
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

const TDSEntryForm = () => {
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

  
  const handleSaveclassNameh4w4mr2SaveDraft = () => {
    console.log('<Save className="h-4 w-4 mr-2" />
              Save Draft clicked');
    // TODO: Implement <Save className="h-4 w-4 mr-2" />
              Save Draft functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Buttonvariant="outline" onClick={handleSaveclassNameh4w4mr2SaveDraft}>
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleSaveclassNameh4w4mr2SaveContinue = () => {
    console.log('<Save className="h-4 w-4 mr-2" />
              Save & Continue clicked');
    // TODO: Implement <Save className="h-4 w-4 mr-2" />
              Save & Continue functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Buttonvariant="outline" onClick={handleSaveclassNameh4w4mr2SaveContinue}>
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleCheckCircleclassNameh4w4mr2Submit = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-2" />
              Submit clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-2" />
              Submit functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <ButtonclassName="bg-green-600 hover:bg-green-700" onClick={handleCheckCircleclassNameh4w4mr2Submit}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleArrowLeftclassNameh4w4mr2Cancel = () => {
    console.log('<ArrowLeft className="h-4 w-4 mr-2" />
              Cancel clicked');
    // TODO: Implement <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Buttonvariant="outline" onClick={handleArrowLeftclassNameh4w4mr2Cancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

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

const TDSEntryForm = () => {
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

  
  const handleFileTextclassNameh4w4mr2Preview = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
              Preview clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
              Preview functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form</h1>
            <p className="text-gray-600">Create new TDS entry for any of the 32 sections</p>
          </div>
        </div>
      </div>

      {!selectedSection ? (
        /* Section Selection */
        <Card>
          <CardHeader>
            <CardTitle>📋 Select TDS Section</CardTitle>
            <CardDescription>Choose from all 32 TDS sections (194A to 194ZF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-4">
              {tdsSections.map((section) => (
                <Card 
                  key={section.section} 
                  className={`cursor-pointer transition-all hover:shadow-md ${section.color}`}
                  onClick={() => handleSectionSelect(section.section)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold">{section.section}</div>
                    <div className="text-xs mb-2">{section.description}</div>
                    <div className="text-sm font-semibold">{section.rate}</div>
                    <div className="text-xs text-gray-600">{section.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button 
                onClick={() => setSelectedSection('194C')}
                className="bg-green-600 hover:bg-green-700"
              >
                Continue with Selected Section
              </Button>
              <Button variant="outline">View All Sections</Button>
              <Button variant="outline">Help</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* TDS Entry Form */
        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="section">TDS Section</Label>
                  <Input 
                    id="section"
                    value={`${selectedSection} - ${tdsSections.find(s => s.section === selectedSection)?.description}`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="rate">Rate</Label>
                  <Input 
                    id="rate"
                    value={`${formData.tdsRate}%`}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="entryDate">Entry Date</Label>
                  <Input 
                    id="entryDate"
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => handleInputChange('entryDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input 
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="financialYear">Financial Year</Label>
                  <select 
                    id="financialYear"
                    value={formData.financialYear}
                    onChange={(e) => handleInputChange('financialYear', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <select 
                    id="quarter"
                    value={formData.quarter}
                    onChange={(e) => handleInputChange('quarter', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Vendor Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      value={formData.vendorName}
                      onChange={(e) => handleInputChange('vendorName', e.target.value)}
                      placeholder="Enter vendor name"
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      value={formData.pan}
                      onChange={(e) => handleInputChange('pan', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="uppercase"
                    />
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter complete address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="contact">Contact</Label>
                  <Input 
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => handleInputChange('contact', e.target.value)}
                    placeholder="+91-9876543210"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="gstNumber">GST Number (Optional)</Label>
                  <Input 
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="27ABCDE1234F1Z5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="grossAmount">Gross Amount</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="grossAmount"
                      type="number"
                      value={formData.grossAmount}
                      onChange={(e) => handleInputChange('grossAmount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                    <Button variant="outline" size="sm" onClick={calculateTDS}>
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="tdsRate">TDS Rate</Label>
                  <Input 
                    id="tdsRate"
                    type="number"
                    value={formData.tdsRate}
                    onChange={(e) => handleInputChange('tdsRate', parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tdsAmount">TDS Amount</Label>
                  <Input 
                    id="tdsAmount"
                    value={formatCurrency(formData.tdsAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="netAmount">Net Amount</Label>
                  <Input 
                    id="netAmount"
                    value={formatCurrency(formData.netAmount)}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paymentDate">Payment Date</Label>
                  <Input 
                    id="paymentDate"
                    type="date"
                    value={formData.paymentDate}
                    onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <select 
                    id="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>📄 Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="natureOfWork">Nature of Work</Label>
                  <select 
                    id="natureOfWork"
                    value={formData.natureOfWork}
                    onChange={(e) => handleInputChange('natureOfWork', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Nature of Work</option>
                    <option value="Construction Services">Construction Services</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Consulting Services">Consulting Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="workOrderNo">Work Order No (Optional)</Label>
                  <Input 
                    id="workOrderNo"
                    value={formData.workOrderNo}
                    onChange={(e) => handleInputChange('workOrderNo', e.target.value)}
                    placeholder="WO-2024-001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceNo">Invoice No (Optional)</Label>
                  <Input 
                    id="invoiceNo"
                    value={formData.invoiceNo}
                    onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                    placeholder="INV-2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input 
                    id="remarks"
                    value={formData.remarks}
                    onChange={(e) => handleInputChange('remarks', e.target.value)}
                    placeholder="Additional remarks"
                  />
                </div>
              </div>
              <div>
                <Label>Attachments</Label>
                <div className="flex space-x-2 mt-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Work Order
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Options */}
          <Card>
            <CardHeader>
              <CardTitle>⚙️ Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="exemptionCertificate"
                    checked={formData.exemptionCertificate}
                    onChange={(e) => handleInputChange('exemptionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="exemptionCertificate">Exemption Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="lowerDeductionCertificate"
                    checked={formData.lowerDeductionCertificate}
                    onChange={(e) => handleInputChange('lowerDeductionCertificate', e.target.checked)}
                  />
                  <Label htmlFor="lowerDeductionCertificate">Lower Deduction Certificate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="challanRequired"
                    checked={formData.challanRequired}
                    onChange={(e) => handleInputChange('challanRequired', e.target.checked)}
                  />
                  <Label htmlFor="challanRequired">Challan Required</Label>
                </div>
                <div>
                  <Label htmlFor="returnFiling">Return Filing</Label>
                  <select 
                    id="returnFiling"
                    value={formData.returnFiling}
                    onChange={(e) => handleInputChange('returnFiling', e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save & Continue
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit
            </Button>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Buttonvariant="outline" onClick={handleFileTextclassNameh4w4mr2Preview}>
              <FileText className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;

          </div>
        </div>
      )}
    </div>
  );
};

export default TDSEntryForm;
